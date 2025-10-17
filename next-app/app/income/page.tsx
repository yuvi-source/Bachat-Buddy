'use client';

import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { useData } from '@/lib/context/DataContext';
import { Plus, Edit2, Trash2, Search, Filter } from 'lucide-react';
import { format } from 'date-fns';

const INCOME_CATEGORIES = [
  'Salary',
  'Freelance',
  'Business',
  'Investment',
  'Rental',
  'Gift',
  'Other'
];

export default function IncomePage() {
  const { transactions, addTransaction, updateTransaction, deleteTransaction } = useData();
  const income = transactions.filter((t: any) => t.type === 'income');
  
  const [showModal, setShowModal] = useState(false);
  const [editingIncome, setEditingIncome] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [formData, setFormData] = useState({
    source: '',
    amount: '',
    category: 'Salary',
    date: format(new Date(), 'yyyy-MM-dd'),
    notes: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('📝 Submitting income form:', formData)
    
    const transactionData = {
      description: formData.source,
      amount: formData.amount,
      category: formData.category,
      date: formData.date,
      notes: formData.notes,
      type: 'income' as const
    };
    
    try {
      if (editingIncome) {
        console.log('✏️ Updating income...')
        await updateTransaction(editingIncome.id, transactionData);
      } else {
        console.log('➕ Adding income...')
        await addTransaction(transactionData);
      }
      
      console.log('✅ Income operation complete')
      resetForm();
    } catch (error) {
      console.error('❌ Error in handleSubmit:', error)
    }
  };

  const resetForm = () => {
    setFormData({
      source: '',
      amount: '',
      category: 'Salary',
      date: format(new Date(), 'yyyy-MM-dd'),
      notes: ''
    });
    setEditingIncome(null);
    setShowModal(false);
  };

  const handleEdit = (incomeItem: any) => {
    setEditingIncome(incomeItem);
    setFormData({
      source: incomeItem.description || incomeItem.source,
      amount: incomeItem.amount,
      category: incomeItem.category,
      date: incomeItem.date,
      notes: incomeItem.notes || ''
    });
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this income?')) {
      deleteTransaction(id);
    }
  };

  // Filter income
  const filteredIncome = income
    .filter((inc: any) => {
      const source = inc.description || inc.source || '';
      const matchesSearch = source.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          inc.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === 'all' || inc.category === filterCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Calculate total
  const totalIncome = filteredIncome.reduce((sum: number, inc: any) => sum + parseFloat(inc.amount), 0);

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <div className="flex-1 md:ml-64">
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8 animate-slide-in-up">
            <div>
              <h1 className="text-4xl font-bold gradient-text">Income</h1>
              <p className="text-gray-400 mt-2">Track all your income sources</p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition-all shadow-lg hover:shadow-green-500/50 flex items-center space-x-2 group"
            >
              <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
              <span>Add Income</span>
            </button>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4 mb-6 animate-slide-in-up stagger-1">
            {/* Search Box */}
            <div className="relative flex-1 min-w-[200px]">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search income..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 glass-light border border-green-500/30 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white placeholder-gray-400 transition-all"
              />
            </div>
            
            {/* Filter */}
            <div className="flex items-center space-x-2 glass-light border border-green-500/30 rounded-lg px-4 py-2.5">
              <Filter className="w-5 h-5 text-green-400" />
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="border-none focus:ring-0 bg-transparent text-gray-200 cursor-pointer"
                title="Filter by category"
              >
                <option value="all" className="bg-gray-800 text-gray-200">All Categories</option>
                {INCOME_CATEGORIES.map(cat => (
                  <option key={cat} value={cat} className="bg-gray-800 text-gray-200">{cat}</option>
                ))}
              </select>
            </div>

            {/* Total Badge */}
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-2.5 rounded-lg font-semibold shadow-lg animate-pulse-glow">
              Total: ₹{totalIncome.toLocaleString('en-IN')}
            </div>
          </div>

          {/* Income Table */}
          <div className="glass rounded-2xl border border-green-500/20 overflow-hidden animate-scale-in stagger-2">
            {filteredIncome.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="glass-light border-b border-green-500/20">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-green-300 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-green-300 uppercase tracking-wider">Source</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-green-300 uppercase tracking-wider">Category</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-green-300 uppercase tracking-wider">Amount</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-green-300 uppercase tracking-wider">Notes</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-green-300 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-green-500/10">
                    {filteredIncome.map((incomeItem: any) => (
                      <tr key={incomeItem.id} className="hover:bg-green-900/20 transition-all duration-200 group">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                          {format(new Date(incomeItem.date), 'MMM dd, yyyy')}
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-white group-hover:text-green-300 transition-colors">
                          {incomeItem.description || incomeItem.source}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border border-green-500/30">
                            {incomeItem.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold gradient-text">
                          ₹{parseFloat(incomeItem.amount).toLocaleString('en-IN')}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-400">
                          {incomeItem.notes || '-'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleEdit(incomeItem)}
                              className="p-2 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-all hover:scale-110"
                              title="Edit"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(incomeItem.id)}
                              className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-all hover:scale-110"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-16 animate-fade-in">
                <p className="text-gray-400 mb-4">No income recorded yet</p>
                <button
                  onClick={() => setShowModal(true)}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition-all shadow-lg hover:shadow-green-500/50 inline-flex items-center space-x-2"
                >
                  <Plus className="w-5 h-5" />
                  <span>Add Your First Income</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in" onClick={resetForm}>
          <div className="glass border border-green-500/20 rounded-2xl max-w-lg w-full p-8 shadow-2xl shadow-green-500/20 animate-scale-in" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">
                {editingIncome ? 'Edit Income' : 'Add New Income'}
              </h2>
              <button
                onClick={resetForm}
                className="text-gray-400 hover:text-white text-3xl font-light leading-none transition-colors"
              >
                &times;
              </button>
            </div>
            
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Source */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Source *
                </label>
                <input
                  type="text"
                  placeholder="e.g., Monthly Salary"
                  value={formData.source}
                  onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                  className="w-full px-4 py-2.5 glass-light border border-green-500/30 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white placeholder-gray-400 transition-all"
                  required
                />
              </div>

              {/* Amount and Date */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Amount (₹) *
                  </label>
                  <input
                    type="number"
                    placeholder="0.00"
                    step="0.01"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="w-full px-4 py-2.5 glass-light border border-green-500/30 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white placeholder-gray-400 transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Date *
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-2.5 glass-light border border-green-500/30 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white transition-all"
                    required
                  />
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2.5 glass-light border border-green-500/30 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white transition-all"
                  title="Income category"
                  required
                >
                  {INCOME_CATEGORIES.map(cat => (
                    <option key={cat} value={cat} className="bg-gray-800 text-gray-200">{cat}</option>
                  ))}
                </select>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Notes
                </label>
                <textarea
                  placeholder="Additional notes (optional)"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2.5 glass-light border border-green-500/30 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white placeholder-gray-400 resize-none transition-all"
                />
              </div>

              {/* Buttons */}
              <div className="flex items-center space-x-3 pt-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 px-6 py-3 glass-light border border-green-500/30 text-gray-300 rounded-lg font-semibold hover:bg-green-500/10 hover:border-green-500/50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition-all shadow-lg hover:shadow-green-500/50"
                >
                  {editingIncome ? 'Update Income' : 'Add Income'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
