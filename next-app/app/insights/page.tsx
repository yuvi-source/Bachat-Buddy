'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/context/AuthContext';
import { useInsights } from '@/lib/context/InsightsContext';
import { useData } from '@/lib/context/DataContext';
import Sidebar from '@/components/Sidebar';
import {
  Sparkles, TrendingUp, TrendingDown, Calendar, Target, DollarSign, Heart,
  AlertCircle, PartyPopper, Award, BookOpen, X, Plus, Check, Zap,
  TrendingDown as TrendingDownIcon, Gift, Bell, Star, Wallet, ChevronRight,
  Info, Clock, IndianRupee, PiggyBank
} from 'lucide-react';
import { format, differenceInDays } from 'date-fns';

export default function InsightsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { savings, addSaving } = useData();
  const {
    recurringExpenses,
    upcomingFestivals,
    customEvents,
    addCustomEvent,
    updateEventProgress,
    deleteCustomEvent,
    safeToSpend,
    incomeTrends,
    milestones,
    celebrateMilestone,
    dismissedMilestones,
    compassionateMessages,
    dismissMessage,
    learningModules,
    completedModules,
    markModuleComplete
  } = useInsights();

  const [showEventModal, setShowEventModal] = useState(false);
  const [eventName, setEventName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventAmount, setEventAmount] = useState('');
  const [selectedModule, setSelectedModule] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [joinedChallenges, setJoinedChallenges] = useState<string[]>([]);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Load joined challenges from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined' && user) {
      const stored = localStorage.getItem(`joined_challenges_${user.id}`);
      if (stored) {
        setJoinedChallenges(JSON.parse(stored));
      }
    }
  }, [user]);

  // Redirect if not logged in (AFTER all hooks)
  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  if (!user) {
    return null;
  }

  // Handler for joining festival challenge
  const handleJoinChallenge = (festivalName: string, festivalDate: Date, estimatedSpending: number) => {
    // Check if already joined
    if (joinedChallenges.includes(festivalName)) {
      setSuccessMessage('You have already joined this challenge!');
      setTimeout(() => setSuccessMessage(null), 3000);
      return;
    }

    // Add as savings goal
    addSaving({
      name: `${festivalName} Fund`,
      targetAmount: estimatedSpending,
      currentAmount: 0,
      targetDate: festivalDate.toISOString(),
      description: `Savings challenge for ${festivalName}`
    });

    // Mark as joined
    const updated = [...joinedChallenges, festivalName];
    setJoinedChallenges(updated);
    
    // Save to localStorage
    if (typeof window !== 'undefined' && user) {
      localStorage.setItem(`joined_challenges_${user.id}`, JSON.stringify(updated));
    }

    // Show success message
    setSuccessMessage(`🎉 Challenge joined! "${festivalName} Fund" added to your savings goals.`);
    setTimeout(() => setSuccessMessage(null), 4000);
  };

  if (!user) {
    router.push('/login');
    return null;
  }

  const handleAddEvent = () => {
    if (eventName && eventDate && eventAmount) {
      addCustomEvent(eventName, new Date(eventDate), parseFloat(eventAmount));
      setEventName('');
      setEventDate('');
      setEventAmount('');
      setShowEventModal(false);
    }
  };

  const handleCelebrate = (milestoneId: string) => {
    setShowConfetti(true);
    celebrateMilestone(milestoneId);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const visibleMilestones = milestones.filter(m => !dismissedMilestones.includes(m.id));
  const achievedMilestones = visibleMilestones.filter(m => m.achieved);
  const inProgressMilestones = visibleMilestones.filter(m => !m.achieved && m.progress > 0);

  // Get the first income trend (or use default values)
  const incomeTrend = incomeTrends[0] || {
    trend: 'stable' as const,
    currentAverage: 0,
    previousAverage: 0,
    percentageChange: 0,
    recommendation: 'Keep tracking your income to see trends.'
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Sidebar />
      
      <div className="flex-1 lg:ml-64">
        <div className="p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-2">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-xl shadow-lg">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white">Goals & Dreams</h1>
                <p className="text-gray-400 mt-1">Plan your future & achieve your financial dreams</p>
              </div>
            </div>
          </div>

          {/* Confetti Effect */}
          {showConfetti && (
            <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
              <div className="text-9xl animate-bounce">🎉</div>
            </div>
          )}

          {/* Success Notification */}
          {successMessage && (
            <div className="fixed top-4 right-4 z-50 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-4 rounded-lg shadow-2xl border border-green-400 animate-slide-in-right max-w-md">
              <div className="flex items-center space-x-3">
                <Check className="w-6 h-6 flex-shrink-0" />
                <p className="font-semibold">{successMessage}</p>
              </div>
            </div>
          )}

          {/* Section 1: Upcoming Expense Alerts */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Bell className="w-6 h-6 text-orange-400" />
              <h2 className="text-2xl font-bold text-white">Upcoming Expense Alerts</h2>
            </div>
            
            {recurringExpenses.length === 0 ? (
              <div className="bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-xl p-6 text-center">
                <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-400">No recurring expenses detected yet. Keep tracking to see predictions!</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {recurringExpenses.map((expense, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-orange-500/20 to-red-500/20 backdrop-blur-xl border border-orange-500/30 rounded-xl p-6 hover:border-orange-500/50 transition-all"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white mb-1">{expense.name}</h3>
                        <p className="text-gray-300 text-sm">Due in {expense.daysUntilDue} days</p>
                      </div>
                      <div className="bg-orange-500/30 px-3 py-1 rounded-lg">
                        <p className="text-sm font-medium text-orange-300">
                          {Math.round(expense.confidence * 100)}% confident
                        </p>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <p className="text-gray-300 mb-2">Expected Amount:</p>
                      <p className="text-3xl font-bold text-white">₹{expense.amount.toLocaleString('en-IN')}</p>
                    </div>
                    
                    <div className="bg-white/5 rounded-lg p-4 mb-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Zap className="w-5 h-5 text-yellow-400" />
                        <p className="text-white font-medium">Smart Saving Plan</p>
                      </div>
                      <p className="text-gray-300 text-sm">
                        Save ₹{expense.suggestedDailySaving.toLocaleString('en-IN')}/day for {expense.daysUntilDue} days
                      </p>
                    </div>
                    
                    <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all shadow-lg">
                      Start Saving Plan
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Section 2: Festival & Seasonal Insights */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Gift className="w-6 h-6 text-pink-400" />
              <h2 className="text-2xl font-bold text-white">Festival & Seasonal Insights</h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4">
              {upcomingFestivals.map((festival, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-pink-500/20 to-purple-500/20 backdrop-blur-xl border border-pink-500/30 rounded-xl p-6 hover:border-pink-500/50 transition-all"
                >
                  <div className="text-center mb-4">
                    <div className="text-4xl mb-2">
                      {festival.category === 'religious' ? '🪔' : 
                       festival.category === 'cultural' ? '🎊' :
                       festival.category === 'academic' ? '📚' : '🌧️'}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1">{festival.name}</h3>
                    <p className="text-gray-300 text-sm">in {festival.daysUntil} days</p>
                  </div>
                  
                  <div className="bg-white/5 rounded-lg p-3 mb-4">
                    <p className="text-gray-400 text-sm mb-1">Predicted Spending:</p>
                    <p className="text-2xl font-bold text-white">₹{festival.estimatedSpending.toLocaleString('en-IN')}</p>
                  </div>
                  
                  <div className="bg-white/5 rounded-lg p-3 mb-4">
                    <p className="text-gray-400 text-sm mb-1">Weekly Savings:</p>
                    <p className="text-lg font-bold text-green-400">₹{festival.suggestedWeeklySaving.toLocaleString('en-IN')}/week</p>
                  </div>
                  
                  <button 
                    onClick={() => handleJoinChallenge(festival.name, festival.date, festival.estimatedSpending)}
                    disabled={joinedChallenges.includes(festival.name)}
                    className={`w-full py-2 rounded-lg font-semibold transition-all ${
                      joinedChallenges.includes(festival.name)
                        ? 'bg-green-500/20 border-2 border-green-500 text-green-300 cursor-not-allowed'
                        : 'bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:from-pink-600 hover:to-purple-600'
                    }`}
                  >
                    {joinedChallenges.includes(festival.name) ? '✓ Challenge Joined' : 'Join Challenge'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Event-Based Weekly Saving Goals */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Target className="w-6 h-6 text-blue-400" />
                <h2 className="text-2xl font-bold text-white">All Your Goals & Dreams</h2>
              </div>
              <button
                onClick={() => setShowEventModal(true)}
                className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-600 transition-all shadow-lg"
              >
                <Plus className="w-5 h-5" />
                <span>Add Event</span>
              </button>
            </div>
            
            {savings.length === 0 && customEvents.length === 0 ? (
              <div className="bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-xl p-8 text-center">
                <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">No Goals Yet</h3>
                <p className="text-gray-400 mb-4">Create goals for birthdays, trips, weddings, or any special occasion!</p>
                <button
                  onClick={() => setShowEventModal(true)}
                  className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-600 transition-all"
                >
                  <Plus className="w-5 h-5" />
                  <span>Create Your First Goal</span>
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Savings Goals from /savings page */}
                {savings.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-blue-300 mb-3 flex items-center">
                      <PiggyBank className="w-5 h-5 mr-2" />
                      Your Savings Goals
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      {savings.map((saving: any) => {
                        const current = typeof saving.currentAmount === 'string' ? parseFloat(saving.currentAmount) : saving.currentAmount;
                        const target = typeof saving.targetAmount === 'string' ? parseFloat(saving.targetAmount) : saving.targetAmount;
                        const progress = (current / target) * 100;
                        const daysLeft = saving.targetDate ? differenceInDays(new Date(saving.targetDate), new Date()) : 0;
                        
                        return (
                          <div
                            key={saving.id}
                            className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl border border-purple-500/30 rounded-xl p-6"
                          >
                            <div className="flex items-start justify-between mb-4">
                              <div>
                                <h3 className="text-xl font-bold text-white mb-1">{saving.name}</h3>
                                {saving.targetDate && (
                                  <>
                                    <p className="text-gray-300 text-sm">{format(new Date(saving.targetDate), 'MMM dd, yyyy')}</p>
                                    <p className="text-purple-300 text-sm mt-1">{daysLeft > 0 ? `${daysLeft} days left` : 'Target date passed'}</p>
                                  </>
                                )}
                              </div>
                              <div className="bg-purple-500/20 p-2 rounded-lg">
                                <PiggyBank className="w-6 h-6 text-purple-300" />
                              </div>
                            </div>
                            
                            <div className="space-y-3">
                              <div className="flex justify-between items-baseline">
                                <span className="text-2xl font-bold text-white">₹{current.toLocaleString('en-IN')}</span>
                                <span className="text-gray-400 text-sm">of ₹{target.toLocaleString('en-IN')}</span>
                              </div>
                              
                              <div className="w-full bg-slate-700/50 rounded-full h-3">
                                <div
                                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
                                  style={{ width: `${Math.min(progress, 100)}%` }}
                                ></div>
                              </div>
                              
                              <div className="flex justify-between text-sm">
                                <span className="text-purple-300">{progress.toFixed(1)}% complete</span>
                                <span className="text-gray-400">₹{(target - current).toLocaleString('en-IN')} remaining</span>
                              </div>
                              
                              {saving.description && (
                                <p className="text-gray-400 text-sm mt-2 italic">{saving.description}</p>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Custom Events */}
                {customEvents.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-blue-300 mb-3 flex items-center">
                      <Calendar className="w-5 h-5 mr-2" />
                      Custom Events
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                {customEvents.map((event) => {
                  const progress = (event.savedAmount / event.targetAmount) * 100;
                  const daysLeft = differenceInDays(new Date(event.date), new Date());
                  
                  return (
                    <div
                      key={event.id}
                      className="bg-gradient-to-br from-blue-500/20 to-indigo-500/20 backdrop-blur-xl border border-blue-500/30 rounded-xl p-6"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-white mb-1">{event.name}</h3>
                          <p className="text-gray-300 text-sm">{format(new Date(event.date), 'MMM dd, yyyy')}</p>
                          <p className="text-blue-300 text-sm mt-1">{daysLeft} days left</p>
                        </div>
                        <button
                          onClick={() => deleteCustomEvent(event.id)}
                          className="text-gray-400 hover:text-red-400 transition-colors"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                      
                      <div className="mb-4">
                        <div className="flex justify-between mb-2">
                          <span className="text-gray-300 text-sm">Progress</span>
                          <span className="text-white font-medium">{progress.toFixed(0)}%</span>
                        </div>
                        <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full transition-all duration-500"
                            style={{ width: `${Math.min(progress, 100)}%` }}
                          />
                        </div>
                        <div className="flex justify-between mt-2">
                          <span className="text-gray-400 text-sm">₹{event.savedAmount.toLocaleString('en-IN')}</span>
                          <span className="text-gray-400 text-sm">₹{event.targetAmount.toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 rounded-lg p-3 mb-3">
                        <p className="text-gray-400 text-sm mb-1">Weekly Goal:</p>
                        <p className="text-lg font-bold text-white">₹{event.weeklyGoal.toLocaleString('en-IN')}/week</p>
                      </div>
                      
                      {progress >= 50 && progress < 100 && (
                        <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-3 mb-3">
                          <p className="text-green-300 text-sm">
                            🎉 You're halfway there! Keep going — ₹{(event.targetAmount - event.savedAmount).toLocaleString('en-IN')} more to go!
                          </p>
                        </div>
                      )}
                      
                      {progress >= 100 && (
                        <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-lg p-3 mb-3">
                          <p className="text-green-300 font-semibold text-center">
                            🏆 Goal Achieved! Congratulations!
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Section 4: Safe-to-Spend Tracker */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Wallet className="w-6 h-6 text-green-400" />
              <h2 className="text-2xl font-bold text-white">Safe-to-Spend Tracker</h2>
            </div>
            
            <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-xl border border-green-500/30 rounded-xl p-8">
              <div className="text-center mb-6">
                <p className="text-gray-300 mb-2">You can safely spend today:</p>
                <p className="text-6xl font-bold text-white mb-4">
                  ₹{Math.max(0, safeToSpend.amount).toLocaleString('en-IN')}
                </p>
                <div className="inline-flex items-center space-x-2 bg-green-500/20 border border-green-500/30 rounded-full px-4 py-2">
                  <Info className="w-4 h-4 text-green-300" />
                  <p className="text-green-300 text-sm">
                    And still stay on track with your goals
                  </p>
                </div>
              </div>
              
              <div className="mb-6">
                <p className="text-gray-300 mb-3 font-medium">Breakdown:</p>
                <div className="space-y-3">
                  <div className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                    <span className="text-gray-300">Total Income</span>
                    <span className="text-white font-semibold">₹{safeToSpend.breakdown.income.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                    <span className="text-gray-300">Essentials</span>
                    <span className="text-orange-400 font-semibold">-₹{safeToSpend.breakdown.essentials.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                    <span className="text-gray-300">Savings Goals</span>
                    <span className="text-blue-400 font-semibold">-₹{safeToSpend.breakdown.savings.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex items-center justify-between bg-green-500/20 border border-green-500/30 rounded-lg p-3">
                    <span className="text-white font-semibold">Available to Spend</span>
                    <span className="text-green-300 font-bold">₹{Math.max(0, safeToSpend.amount).toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
              
              <div className="h-4 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full flex">
                  <div
                    className="bg-orange-500"
                    style={{ width: `${(safeToSpend.breakdown.essentials / safeToSpend.breakdown.income) * 100}%` }}
                  />
                  <div
                    className="bg-blue-500"
                    style={{ width: `${(safeToSpend.breakdown.savings / safeToSpend.breakdown.income) * 100}%` }}
                  />
                  <div
                    className="bg-green-500"
                    style={{ width: `${(safeToSpend.amount / safeToSpend.breakdown.income) * 100}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between mt-2 text-xs">
                <span className="text-orange-300">Essentials</span>
                <span className="text-blue-300">Savings</span>
                <span className="text-green-300">Available</span>
              </div>
            </div>
          </div>

          {/* Section 5: Income Dips Forecast */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingDownIcon className="w-6 h-6 text-yellow-400" />
              <h2 className="text-2xl font-bold text-white">Income Trends & Forecast</h2>
            </div>
            
            <div className={`backdrop-blur-xl border rounded-xl p-8 ${
              incomeTrend.trend === 'increasing' ? 'bg-green-500/20 border-green-500/30' :
              incomeTrend.trend === 'decreasing' ? 'bg-red-500/20 border-red-500/30' :
              'bg-blue-500/20 border-blue-500/30'
            }`}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-gray-300 mb-2">Current Weekly Average:</p>
                  <p className="text-4xl font-bold text-white">
                    ₹{incomeTrend.currentAverage.toLocaleString('en-IN')}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-gray-300 mb-2">Previous Average:</p>
                  <p className="text-2xl font-semibold text-gray-400">
                    ₹{incomeTrend.previousAverage.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 mb-6">
                {incomeTrend.trend === 'increasing' ? (
                  <TrendingUp className="w-8 h-8 text-green-400" />
                ) : incomeTrend.trend === 'decreasing' ? (
                  <TrendingDown className="w-8 h-8 text-red-400" />
                ) : (
                  <DollarSign className="w-8 h-8 text-blue-400" />
                )}
                <div>
                  <p className={`text-2xl font-bold ${
                    incomeTrend.trend === 'increasing' ? 'text-green-400' :
                    incomeTrend.trend === 'decreasing' ? 'text-red-400' :
                    'text-blue-400'
                  }`}>
                    {incomeTrend.percentageChange > 0 ? '+' : ''}
                    {incomeTrend.percentageChange.toFixed(1)}%
                  </p>
                  <p className="text-gray-300 text-sm">
                    {incomeTrend.trend === 'increasing' ? 'Income Growing!' :
                     incomeTrend.trend === 'decreasing' ? 'Income Declining' :
                     'Income Stable'}
                  </p>
                </div>
              </div>
              
              <div className="bg-white/5 rounded-lg p-4 mb-4">
                <div className="flex items-start space-x-3">
                  <Info className="w-5 h-5 text-blue-300 flex-shrink-0 mt-0.5" />
                  <p className="text-white">{incomeTrend.recommendation}</p>
                </div>
              </div>
              
              {incomeTrend.trend === 'decreasing' && (
                <div className="grid grid-cols-3 gap-3">
                  <button className="bg-white/10 hover:bg-white/20 text-white py-2 rounded-lg font-medium transition-all border border-white/20">
                    Pause Saving
                  </button>
                  <button className="bg-white/10 hover:bg-white/20 text-white py-2 rounded-lg font-medium transition-all border border-white/20">
                    Lower Target
                  </button>
                  <button className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-600 transition-all">
                    No Change
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Section 6: Milestones & Achievements */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Award className="w-6 h-6 text-yellow-400" />
              <h2 className="text-2xl font-bold text-white">Your Achievements</h2>
            </div>
            
            {achievedMilestones.length === 0 && inProgressMilestones.length === 0 ? (
              <div className="bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-xl p-6 text-center">
                <Award className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-400">Start saving to unlock milestones and badges!</p>
              </div>
            ) : (
              <>
                {/* Achieved Milestones */}
                {achievedMilestones.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-white mb-3">🎉 Unlocked Badges</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      {achievedMilestones.map((milestone) => (
                        <div
                          key={milestone.id}
                          className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur-xl border border-yellow-500/30 rounded-xl p-6 text-center relative overflow-hidden"
                        >
                          <div className="absolute top-0 right-0 bg-yellow-500 text-white px-3 py-1 rounded-bl-xl text-xs font-semibold">
                            Achieved!
                          </div>
                          <div className="text-5xl mb-3">{milestone.icon}</div>
                          <h4 className="text-xl font-bold text-white mb-2">{milestone.title}</h4>
                          <p className="text-gray-300 text-sm mb-4">{milestone.description}</p>
                          <button
                            onClick={() => handleCelebrate(milestone.id)}
                            className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-yellow-600 hover:to-orange-600 transition-all shadow-lg"
                          >
                            <PartyPopper className="w-5 h-5 inline mr-2" />
                            Celebrate!
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* In Progress Milestones */}
                {inProgressMilestones.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">📈 In Progress</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      {inProgressMilestones.map((milestone) => (
                        <div
                          key={milestone.id}
                          className="bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-xl p-6"
                        >
                          <div className="flex items-start space-x-4">
                            <div className="text-4xl">{milestone.icon}</div>
                            <div className="flex-1">
                              <h4 className="text-lg font-bold text-white mb-1">{milestone.title}</h4>
                              <p className="text-gray-400 text-sm mb-3">{milestone.description}</p>
                              
                              <div className="mb-2">
                                <div className="flex justify-between mb-1">
                                  <span className="text-gray-400 text-xs">Progress</span>
                                  <span className="text-white text-xs font-medium">{milestone.progress.toFixed(0)}%</span>
                                </div>
                                <div className="w-full bg-white/10 rounded-full h-2">
                                  <div
                                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full transition-all duration-500"
                                    style={{ width: `${milestone.progress}%` }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Section 7: Compassionate Messages */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="w-6 h-6 text-pink-400" />
              <h2 className="text-2xl font-bold text-white">Words of Encouragement</h2>
            </div>
            
            <div className="space-y-3">
              {compassionateMessages.slice(0, 3).map((message, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-r from-pink-500/10 to-purple-500/10 backdrop-blur-xl border border-pink-500/20 rounded-xl p-4 flex items-start space-x-4"
                >
                  <Heart className="w-6 h-6 text-pink-400 flex-shrink-0 mt-1" />
                  <p className="text-white flex-1">{message}</p>
                  <button
                    onClick={() => dismissMessage()}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Section 8: Learning Modules */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="w-6 h-6 text-indigo-400" />
              <h2 className="text-2xl font-bold text-white">Learning Center</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              {learningModules.map((module) => {
                const isCompleted = completedModules.includes(module.id);
                
                return (
                  <div
                    key={module.id}
                    className={`backdrop-blur-xl border rounded-xl p-6 cursor-pointer transition-all ${
                      isCompleted 
                        ? 'bg-green-500/10 border-green-500/30' 
                        : 'bg-slate-800/50 border-white/10 hover:border-indigo-500/50'
                    }`}
                    onClick={() => setSelectedModule(selectedModule === module.id ? null : module.id)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="text-3xl">{module.icon}</div>
                        <div>
                          <h3 className="text-lg font-bold text-white">{module.title}</h3>
                          <div className="flex items-center space-x-2 mt-1">
                            <Clock className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-400 text-sm">{module.duration}</span>
                          </div>
                        </div>
                      </div>
                      {isCompleted && (
                        <div className="bg-green-500 rounded-full p-1">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                    
                    <p className="text-gray-300 text-sm mb-3">{module.description}</p>
                    
                    {selectedModule === module.id && (
                      <div className="mt-4 pt-4 border-t border-white/10">
                        <div className="prose prose-invert max-w-none">
                          <p className="text-gray-300 whitespace-pre-line text-sm leading-relaxed">
                            {module.content}
                          </p>
                        </div>
                        
                        {!isCompleted && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              markModuleComplete(module.id);
                            }}
                            className="mt-4 w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-3 rounded-lg font-semibold hover:from-indigo-600 hover:to-purple-600 transition-all"
                          >
                            Mark as Complete
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Event Modal */}
      {showEventModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-white/20 rounded-2xl p-8 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Create Custom Event</h2>
              <button
                onClick={() => setShowEventModal(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2 font-medium">Event Name</label>
                <input
                  type="text"
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                  placeholder="e.g., Birthday Party, Dream Vacation"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2 font-medium">Target Date</label>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2 font-medium">Target Amount (₹)</label>
                <input
                  type="number"
                  value={eventAmount}
                  onChange={(e) => setEventAmount(e.target.value)}
                  placeholder="e.g., 25000"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
                />
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowEventModal(false)}
                className="flex-1 px-6 py-3 bg-white/10 text-white rounded-lg font-semibold hover:bg-white/20 transition-all border border-white/20"
              >
                Cancel
              </button>
              <button
                onClick={handleAddEvent}
                disabled={!eventName || !eventDate || !eventAmount}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Event
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
