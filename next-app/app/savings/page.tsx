'use client';

import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { useData } from '@/lib/context/DataContext';
import { useInsights } from '@/lib/context/InsightsContext';
import { Plus, Edit2, Trash2, DollarSign, Target, TrendingUp, Calendar, Star } from 'lucide-react';
import { format, differenceInDays } from 'date-fns';

export default function SavingsPage() {
  const { savings, addSaving, updateSaving, deleteSaving, addToSaving } = useData();
  const { customEvents, updateEventProgress, deleteCustomEvent } = useInsights();
  const [showModal, setShowModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingSaving, setEditingSaving] = useState<any>(null);
  const [selectedSaving, setSelectedSaving] = useState<any>(null);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [addAmount, setAddAmount] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    targetAmount: '',
    currentAmount: '0',
    targetDate: '',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingSaving) {
      updateSaving(editingSaving.id, formData);
    } else {
      addSaving(formData);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      targetAmount: '',
      currentAmount: '0',
      targetDate: '',
      description: ''
    });
    setEditingSaving(null);
    setShowModal(false);
  };

  const handleEdit = (saving: any) => {
    setEditingSaving(saving);
    setFormData({
      name: saving.name,
      targetAmount: saving.targetAmount,
      currentAmount: saving.currentAmount || 0,
      targetDate: saving.targetDate,
      description: saving.description || ''
    });
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this savings goal?')) {
      deleteSaving(id);
    }
  };

  const handleAddMoney = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSaving && addAmount && parseFloat(addAmount) > 0) {
      addToSaving(selectedSaving.id, parseFloat(addAmount));
      setAddAmount('');
      setSelectedSaving(null);
      setShowAddModal(false);
    } else if (selectedEvent && addAmount && parseFloat(addAmount) > 0) {
      updateEventProgress(selectedEvent.id, parseFloat(addAmount));
      setAddAmount('');
      setSelectedEvent(null);
      setShowAddModal(false);
    }
  };

  const closeAddMoneyModal = () => {
    setShowAddModal(false);
    setSelectedSaving(null);
    setSelectedEvent(null);
    setAddAmount('');
  };

  const openAddMoneyModal = (saving: any) => {
    setSelectedSaving(saving);
    setSelectedEvent(null);
    setShowAddModal(true);
  };

  const openAddEventMoneyModal = (event: any) => {
    setSelectedEvent(event);
    setSelectedSaving(null);
    setShowAddModal(true);
  };

  const handleDeleteEvent = (id: string) => {
    if (window.confirm('Are you sure you want to delete this custom event?')) {
      deleteCustomEvent(id);
    }
  };

  const totalSavings = savings.reduce((sum: number, s: any) => sum + parseFloat(s.currentAmount || 0), 0);
  const totalTargets = savings.reduce((sum: number, s: any) => sum + parseFloat(s.targetAmount), 0);

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <div className="flex-1 md:ml-64">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8 animate-slide-in-up">
            <div>
              <h1 className="text-4xl font-bold gradient-text">Savings Goals</h1>
              <p className="text-gray-400 mt-2">Track your savings goals and progress</p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition-all shadow-lg hover:shadow-purple-500/50 flex items-center space-x-2 group"
            >
              <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
              <span>New Goal</span>
            </button>
          </div>

          {/* Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="glass rounded-2xl p-6 border border-purple-500/20 animate-slide-in-up stagger-1 hover:border-purple-500/40 transition-all">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-4 rounded-lg animate-pulse-glow">
                  <DollarSign className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className="text-purple-300 text-sm font-medium">Total Saved</p>
                  <h3 className="text-3xl font-bold gradient-text">₹{totalSavings.toLocaleString('en-IN')}</h3>
                </div>
              </div>
            </div>
            <div className="glass rounded-2xl p-6 border border-blue-500/20 animate-slide-in-up stagger-2 hover:border-blue-500/40 transition-all">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-4 rounded-lg animate-pulse-glow">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className="text-blue-300 text-sm font-medium">Total Target</p>
                  <h3 className="text-3xl font-bold gradient-text-blue">₹{totalTargets.toLocaleString('en-IN')}</h3>
                </div>
              </div>
            </div>
          </div>

          {/* Savings Goals Grid */}
          {savings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {savings.map((saving: any, index: number) => {
                const progress = (parseFloat(saving.currentAmount || 0) / parseFloat(saving.targetAmount)) * 100;
                const isCompleted = progress >= 100;
                
                return (
                  <div
                    key={saving.id}
                    className={`glass rounded-2xl p-6 border-2 animate-scale-in ${
                      isCompleted ? 'border-green-500/50' : 'border-purple-500/20'
                    } hover:border-purple-500/40 transition-all`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg text-white mb-1">{saving.name}</h3>
                        {saving.description && (
                          <p className="text-sm text-gray-400">{saving.description}</p>
                        )}
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(saving)}
                          className="p-2 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-all hover:scale-110"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(saving.id)}
                          className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-all hover:scale-110"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-400">Progress</span>
                        <span className="font-semibold gradient-text">{progress.toFixed(1)}%</span>
                      </div>
                      <div className="w-full glass-light rounded-full h-3 overflow-hidden">
                        <div
                          className={`h-3 rounded-full transition-all duration-500 ${
                            isCompleted ? 'bg-gradient-to-r from-green-500 to-emerald-500' : 'bg-gradient-to-r from-purple-600 to-pink-600'
                          }`}
                          style={{ width: `${Math.min(progress, 100)}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex justify-between mb-4">
                      <div>
                        <p className="text-xs text-gray-400">Current</p>
                        <p className="text-lg font-bold gradient-text">
                          ₹{parseFloat(saving.currentAmount || 0).toLocaleString('en-IN')}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-400">Target</p>
                        <p className="text-lg font-bold text-white">
                          ₹{parseFloat(saving.targetAmount).toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>

                    {saving.targetDate && (
                      <p className="text-xs text-gray-400 mb-3">
                        Target Date: {format(new Date(saving.targetDate), 'MMM dd, yyyy')}
                      </p>
                    )}

                    {!isCompleted && (
                      <button
                        onClick={() => openAddMoneyModal(saving)}
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2.5 rounded-lg font-semibold hover:scale-105 transition-all shadow-lg hover:shadow-purple-500/50 flex items-center justify-center space-x-2 group"
                      >
                        <TrendingUp className="w-4 h-4 group-hover:translate-y-[-2px] transition-transform" />
                        <span>Add Money</span>
                      </button>
                    )}

                    {isCompleted && (
                      <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/50 text-green-300 rounded-lg p-3 text-sm font-semibold text-center animate-pulse-glow">
                        🎉 Goal Completed!
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16 glass rounded-2xl border border-purple-500/20 animate-fade-in">
              <p className="text-gray-400 mb-4">No savings goals yet</p>
              <button
                onClick={() => setShowModal(true)}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition-all shadow-lg hover:shadow-purple-500/50 inline-flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Create Your First Goal</span>
              </button>
            </div>
          )}

          {/* Custom Events Section */}
          {customEvents.length > 0 && (
            <div className="mt-12">
              <div className="flex items-center gap-3 mb-6 animate-slide-in-up">
                <Star className="w-6 h-6 text-yellow-400" />
                <h2 className="text-3xl font-bold gradient-text">Custom Events</h2>
              </div>
              <p className="text-gray-400 mb-6">Special events you're saving for from Insights</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {customEvents.map((event: any, index: number) => {
                  const progress = (event.savedAmount / event.targetAmount) * 100;
                  const isCompleted = progress >= 100;
                  const daysRemaining = differenceInDays(new Date(event.date), new Date());
                  const isUpcoming = daysRemaining <= 30 && daysRemaining >= 0;
                  
                  return (
                    <div
                      key={event.id}
                      className={`glass rounded-2xl p-6 border-2 animate-scale-in ${
                        isCompleted ? 'border-green-500/50' : isUpcoming ? 'border-yellow-500/50' : 'border-pink-500/20'
                      } hover:border-pink-500/40 transition-all`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Calendar className="w-4 h-4 text-pink-400" />
                            <h3 className="font-bold text-lg text-white">{event.name}</h3>
                          </div>
                          <p className="text-xs text-gray-400">
                            {daysRemaining > 0 ? `${daysRemaining} days remaining` : daysRemaining === 0 ? 'Today!' : 'Past due'}
                          </p>
                        </div>
                        <button
                          onClick={() => handleDeleteEvent(event.id)}
                          className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-all hover:scale-110"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {isUpcoming && (
                        <div className="bg-yellow-500/10 border border-yellow-500/30 text-yellow-300 rounded-lg p-2 text-xs font-semibold mb-3 flex items-center gap-2">
                          <Calendar className="w-3 h-3" />
                          Coming soon!
                        </div>
                      )}

                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-gray-400">Progress</span>
                          <span className="font-semibold gradient-text">{progress.toFixed(1)}%</span>
                        </div>
                        <div className="w-full glass-light rounded-full h-3 overflow-hidden">
                          <div
                            className={`h-3 rounded-full transition-all duration-500 ${
                              isCompleted ? 'bg-gradient-to-r from-green-500 to-emerald-500' : 'bg-gradient-to-r from-pink-600 to-orange-600'
                            }`}
                            style={{ width: `${Math.min(progress, 100)}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex justify-between mb-4">
                        <div>
                          <p className="text-xs text-gray-400">Saved</p>
                          <p className="text-lg font-bold gradient-text">
                            ₹{event.savedAmount.toLocaleString('en-IN')}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-400">Target</p>
                          <p className="text-lg font-bold text-white">
                            ₹{event.targetAmount.toLocaleString('en-IN')}
                          </p>
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-pink-500/10 to-orange-500/10 border border-pink-500/30 rounded-lg p-3 mb-3">
                        <p className="text-xs text-gray-400 mb-1">Weekly Goal</p>
                        <p className="text-sm font-bold text-pink-300">
                          ₹{event.weeklyGoal.toLocaleString('en-IN')}/week
                        </p>
                      </div>

                      <p className="text-xs text-gray-400 mb-3">
                        Event Date: {format(new Date(event.date), 'MMM dd, yyyy')}
                      </p>

                      {!isCompleted && (
                        <button
                          onClick={() => openAddEventMoneyModal(event)}
                          className="w-full bg-gradient-to-r from-pink-600 to-orange-600 text-white py-2.5 rounded-lg font-semibold hover:scale-105 transition-all shadow-lg hover:shadow-pink-500/50 flex items-center justify-center space-x-2 group"
                        >
                          <TrendingUp className="w-4 h-4 group-hover:translate-y-[-2px] transition-transform" />
                          <span>Add Money</span>
                        </button>
                      )}

                      {isCompleted && (
                        <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/50 text-green-300 rounded-lg p-3 text-sm font-semibold text-center animate-pulse-glow">
                          🎉 Event Fully Funded!
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in" onClick={resetForm}>
          <div className="glass border border-purple-500/20 rounded-2xl max-w-md w-full p-8 shadow-2xl shadow-purple-500/20 animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">
                {editingSaving ? 'Edit Goal' : 'New Savings Goal'}
              </h2>
              <button onClick={resetForm} className="text-gray-400 hover:text-white text-3xl font-light transition-colors">&times;</button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Goal Name *</label>
                <input
                  type="text"
                  placeholder="e.g., Emergency Fund"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 glass-light border border-purple-500/30 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400 transition-all"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Target Amount (₹) *</label>
                  <input
                    type="number"
                    placeholder="0.00"
                    step="0.01"
                    value={formData.targetAmount}
                    onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
                    className="w-full px-4 py-2.5 glass-light border border-purple-500/30 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Current Amount (₹)</label>
                  <input
                    type="number"
                    placeholder="0.00"
                    step="0.01"
                    value={formData.currentAmount}
                    onChange={(e) => setFormData({ ...formData, currentAmount: e.target.value })}
                    className="w-full px-4 py-2.5 glass-light border border-purple-500/30 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Target Date</label>
                <input
                  type="date"
                  value={formData.targetDate}
                  onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                  className="w-full px-4 py-2.5 glass-light border border-purple-500/30 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Description</label>
                <textarea
                  placeholder="Optional description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2.5 glass-light border border-purple-500/30 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400 resize-none transition-all"
                />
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
                  {editingSaving ? 'Update Goal' : 'Create Goal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Money Modal */}
      {showAddModal && (selectedSaving || selectedEvent) && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in" onClick={closeAddMoneyModal}>
          <div className="glass border border-purple-500/20 rounded-2xl max-w-md w-full p-8 shadow-2xl shadow-purple-500/20 animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Add Money</h2>
              <button onClick={closeAddMoneyModal} className="text-gray-400 hover:text-white text-3xl font-light transition-colors">&times;</button>
            </div>
            
            <div className="glass-light rounded-lg p-4 mb-4 border border-purple-500/30">
              <p className="text-gray-400 text-sm">Adding to:</p>
              <p className="text-white font-semibold text-lg">
                {selectedSaving ? selectedSaving.name : selectedEvent?.name}
              </p>
              {selectedSaving && (
                <p className="text-purple-300 text-sm mt-1">
                  Current: ₹{parseFloat(selectedSaving.currentAmount || 0).toLocaleString('en-IN')} / 
                  ₹{parseFloat(selectedSaving.targetAmount).toLocaleString('en-IN')}
                </p>
              )}
              {selectedEvent && (
                <>
                  <p className="text-pink-300 text-sm mt-1">
                    Saved: ₹{selectedEvent.savedAmount.toLocaleString('en-IN')} / 
                    ₹{selectedEvent.targetAmount.toLocaleString('en-IN')}
                  </p>
                  <p className="text-yellow-300 text-xs mt-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {format(new Date(selectedEvent.date), 'MMM dd, yyyy')}
                  </p>
                </>
              )}
            </div>
            
            <form onSubmit={handleAddMoney} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Amount (₹) *</label>
                <input
                  type="number"
                  placeholder="0.00"
                  step="0.01"
                  min="0.01"
                  value={addAmount}
                  onChange={(e) => setAddAmount(e.target.value)}
                  className="w-full px-4 py-2.5 glass-light border border-purple-500/30 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400 transition-all"
                  required
                  autoFocus
                />
              </div>

              <div className="flex items-center space-x-3 pt-4">
                <button
                  type="button"
                  onClick={closeAddMoneyModal}
                  className="flex-1 px-6 py-3 glass-light border border-purple-500/30 text-gray-300 rounded-lg font-semibold hover:bg-purple-500/10 hover:border-purple-500/50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition-all shadow-lg hover:shadow-purple-500/50"
                >
                  Add Money
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
