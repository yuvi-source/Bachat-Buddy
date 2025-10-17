'use client';

import React, { useState, useMemo } from 'react';
import Sidebar from '@/components/Sidebar';
import { useData } from '@/lib/context/DataContext';
import { Plus, Edit2, Trash2, TrendingUp } from 'lucide-react';
import { startOfMonth, endOfMonth } from 'date-fns';

const BUDGET_CATEGORIES = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Bills & Utilities',
  'Healthcare',
  'Education',
  'Travel',
  'Other'
];

export default function BudgetPage() {
  const { budgets, addBudget, updateBudget, deleteBudget, transactions } = useData();
  const expenses = transactions.filter((t: any) => t.type === 'expense');
  
  const [showModal, setShowModal] = useState(false);
  const [editingBudget, setEditingBudget] = useState<any>(null);
  const [formData, setFormData] = useState({
    category: 'Food & Dining',
    amount: '',
    period: 'monthly'
  });

  const currentMonthStart = startOfMonth(new Date());
  const currentMonthEnd = endOfMonth(new Date());

  const budgetProgress = useMemo(() => {
    return budgets.map((budget: any) => {
      const categoryExpenses = expenses
        .filter((exp: any) => {
          const expDate = new Date(exp.date);
          return exp.category === budget.category &&
                 expDate >= currentMonthStart &&
                 expDate <= currentMonthEnd;
        })
        .reduce((sum: number, exp: any) => sum + parseFloat(exp.amount), 0);
      
      const percentage = (categoryExpenses / budget.amount) * 100;
      
      return {
        ...budget,
        spent: categoryExpenses,
        percentage: Math.min(percentage, 100),
        remaining: Math.max(budget.amount - categoryExpenses, 0),
        status: percentage > 100 ? 'over' : percentage > 90 ? 'danger' : percentage > 75 ? 'warning' : 'good'
      };
    });
  }, [budgets, expenses, currentMonthStart, currentMonthEnd]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingBudget) {
      updateBudget(editingBudget.id, formData);
    } else {
      addBudget(formData);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      category: 'Food & Dining',
      amount: '',
      period: 'monthly'
    });
    setEditingBudget(null);
    setShowModal(false);
  };

  const handleEdit = (budget: any) => {
    setEditingBudget(budget);
    setFormData({
      category: budget.category,
      amount: budget.amount,
      period: budget.period
    });
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this budget?')) {
      deleteBudget(id);
    }
  };

  const totalBudget = budgets.reduce((sum: number, b: any) => sum + parseFloat(b.amount), 0);
  const totalSpent = budgetProgress.reduce((sum: number, b: any) => sum + b.spent, 0);

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <div className="flex-1 md:ml-64">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8 animate-slide-in-up">
            <div>
              <h1 className="text-4xl font-bold gradient-text">Budget</h1>
              <p className="text-gray-400 mt-2">Set and track your spending limits</p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition-all shadow-lg hover:shadow-purple-500/50 flex items-center space-x-2 group"
            >
              <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
              <span>Create Budget</span>
            </button>
          </div>

          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="glass rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all animate-slide-in-up stagger-1">
              <p className="text-gray-400 text-sm font-medium mb-2">Total Budget</p>
              <h3 className="text-3xl font-bold gradient-text">₹{totalBudget.toLocaleString('en-IN')}</h3>
            </div>
            <div className="glass rounded-2xl p-6 border border-red-500/20 hover:border-red-500/40 transition-all animate-slide-in-up stagger-2">
              <p className="text-gray-400 text-sm font-medium mb-2">Total Spent</p>
              <h3 className="text-3xl font-bold text-red-400">₹{totalSpent.toLocaleString('en-IN')}</h3>
            </div>
            <div className="glass rounded-2xl p-6 border border-green-500/20 hover:border-green-500/40 transition-all animate-slide-in-up stagger-3">
              <p className="text-gray-400 text-sm font-medium mb-2">Remaining</p>
              <h3 className="text-3xl font-bold text-green-400">₹{Math.max(totalBudget - totalSpent, 0).toLocaleString('en-IN')}</h3>
            </div>
          </div>

          {/* Budget Grid */}
          {budgetProgress.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {budgetProgress.map((budget: any, index: number) => (
                <div
                  key={budget.id}
                  className={`glass rounded-2xl p-6 border-2 animate-scale-in ${
                    budget.status === 'over' ? 'border-red-500/50' :
                    budget.status === 'danger' ? 'border-orange-500/50' :
                    budget.status === 'warning' ? 'border-yellow-500/50' :
                    'border-green-500/30'
                  } hover:border-opacity-75 transition-all`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-lg text-white">{budget.category}</h3>
                      <p className="text-sm text-gray-400 capitalize">{budget.period}</p>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(budget)}
                        className="p-2 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-all hover:scale-110"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(budget.id)}
                        className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-all hover:scale-110"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-between mb-3">
                    <div>
                      <p className="text-xs text-gray-400">Spent</p>
                      <p className="text-lg font-bold text-red-400">₹{budget.spent.toLocaleString('en-IN')}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400">Budget</p>
                      <p className="text-lg font-bold text-white">₹{budget.amount.toLocaleString('en-IN')}</p>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="w-full glass-light rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-3 rounded-full transition-all duration-500 ${
                          budget.status === 'over' ? 'bg-gradient-to-r from-red-600 to-red-500' :
                          budget.status === 'danger' ? 'bg-gradient-to-r from-orange-600 to-orange-500' :
                          budget.status === 'warning' ? 'bg-gradient-to-r from-yellow-600 to-yellow-500' :
                          'bg-gradient-to-r from-green-600 to-emerald-600'
                        }`}
                        style={{ width: `${budget.percentage}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between mt-2 text-sm">
                      <span className="font-semibold gradient-text">{budget.percentage.toFixed(0)}%</span>
                      <span className="text-gray-400">₹{budget.remaining.toLocaleString('en-IN')} left</span>
                    </div>
                  </div>

                  {budget.status === 'over' && (
                    <div className="flex items-center space-x-2 bg-red-500/20 border border-red-500/50 rounded-lg p-3 text-sm text-red-300">
                      <TrendingUp className="w-4 h-4" />
                      <span>Exceeded by ₹{(budget.spent - budget.amount).toLocaleString('en-IN')}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 glass rounded-2xl border border-purple-500/20 animate-fade-in">
              <p className="text-gray-400 mb-4">No budgets created yet</p>
              <button
                onClick={() => setShowModal(true)}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition-all shadow-lg hover:shadow-purple-500/50 inline-flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Create Your First Budget</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in" onClick={resetForm}>
          <div className="glass border border-purple-500/20 rounded-2xl max-w-md w-full p-8 shadow-2xl shadow-purple-500/20 animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">
                {editingBudget ? 'Edit Budget' : 'Create New Budget'}
              </h2>
              <button onClick={resetForm} className="text-gray-400 hover:text-white text-3xl font-light transition-colors">&times;</button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Category *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2.5 glass-light border border-purple-500/30 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white transition-all"
                  required
                >
                  {BUDGET_CATEGORIES.map(cat => (
                    <option key={cat} value={cat} className="bg-gray-800 text-gray-200">{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Budget Amount (₹) *</label>
                <input
                  type="number"
                  placeholder="0.00"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="w-full px-4 py-2.5 glass-light border border-purple-500/30 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400 transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Period *</label>
                <select
                  value={formData.period}
                  onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                  className="w-full px-4 py-2.5 glass-light border border-purple-500/30 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white transition-all"
                  required
                >
                  <option value="monthly" className="bg-gray-800 text-gray-200">Monthly</option>
                  <option value="yearly" className="bg-gray-800 text-gray-200">Yearly</option>
                </select>
              </div>

              <div className="flex items-center space-x-3 pt-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 px-6 py-3 glass-light border border-purple-500/30 text-gray-300 rounded-lg font-semibold hover:bg-purple-500/10 hover:border-purple-500/50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition-all shadow-lg hover:shadow-purple-500/50"
                >
                  {editingBudget ? 'Update Budget' : 'Create Budget'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
