'use client';

import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Sparkles, TrendingUp, Target, AlertCircle, Heart, Lightbulb } from 'lucide-react';
import { useData } from '@/lib/context/DataContext';
import { useAuth } from '@/lib/context/AuthContext';
import { format } from 'date-fns';

interface Message {
  id: string;
  type: 'user' | 'coach';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

export default function AICoach() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();
  const { transactions, savings, budgets } = useData();

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Welcome message on first open
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage: Message = {
        id: Date.now().toString(),
        type: 'coach',
        content: `Hi ${user?.name || 'there'}! 👋 I'm your AI Financial Coach. I'm here to help you make smart money decisions and achieve your financial goals.\n\nHow can I help you today?`,
        timestamp: new Date(),
        suggestions: [
          'How much can I safely spend?',
          'Help me save for a goal',
          'Review my spending habits',
          'Create a budget plan'
        ]
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen, user]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const generateAIResponse = (userMessage: string): Message => {
    const lowerMsg = userMessage.toLowerCase();
    
    // Filter transactions
    const income = transactions.filter(t => t.type === 'income');
    const expenses = transactions.filter(t => t.type === 'expense');
    
    // Calculate financial metrics
    const totalIncome = income.reduce((sum, i) => sum + Number(i.amount), 0);
    const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
    const totalSavings = savings.reduce((sum, s) => sum + Number(s.currentAmount), 0);
    const activeSavingsGoals = savings.filter(s => Number(s.currentAmount) < Number(s.targetAmount));
    const savingsTargetTotal = activeSavingsGoals.reduce((sum, s) => sum + (Number(s.targetAmount) - Number(s.currentAmount)), 0);
    
    // Calculate safe to spend
    const essentialCategories = ['Rent', 'Groceries', 'Utilities', 'Healthcare', 'Transportation'];
    const essentialExpenses = expenses
      .filter(e => essentialCategories.includes(e.category))
      .reduce((sum, e) => sum + Number(e.amount), 0);
    
    const safeToSpend = totalIncome - essentialExpenses - savingsTargetTotal;
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

    // Smart responses based on keywords
    if (lowerMsg.includes('safe') && lowerMsg.includes('spend')) {
      return {
        id: Date.now().toString(),
        type: 'coach',
        content: `💰 **Your Safe-to-Spend Analysis**\n\nBased on your current finances:\n\n• **Monthly Income**: ₹${totalIncome.toLocaleString('en-IN')}\n• **Essential Expenses**: ₹${essentialExpenses.toLocaleString('en-IN')}\n• **Active Savings Goals**: ₹${savingsTargetTotal.toLocaleString('en-IN')}\n\n✅ **You can safely spend**: ₹${Math.max(0, safeToSpend).toLocaleString('en-IN')}\n\nThis amount won't compromise your essential needs or savings goals. ${safeToSpend > 0 ? 'Enjoy responsibly! 🎉' : 'Consider adjusting your goals if this feels too tight. 💙'}`,
        timestamp: new Date(),
        suggestions: ['How can I increase my income?', 'Show my spending breakdown', 'Adjust my savings goals']
      };
    }

    if (lowerMsg.includes('save') || lowerMsg.includes('goal')) {
      const activeSavings = savings.filter(s => Number(s.currentAmount) < Number(s.targetAmount));
      const goalsList = activeSavings.map((s, i) => {
        const progress = Number(s.targetAmount) > 0 ? ((Number(s.currentAmount) / Number(s.targetAmount)) * 100).toFixed(1) : '0';
        const remaining = Number(s.targetAmount) - Number(s.currentAmount);
        return `${i + 1}. **${s.name}**: ${progress}% complete (₹${remaining.toLocaleString('en-IN')} to go)`;
      }).join('\n');

      return {
        id: Date.now().toString(),
        type: 'coach',
        content: `🎯 **Your Savings Goals**\n\n${activeSavings.length > 0 ? goalsList : 'You don\'t have any active savings goals yet.'}\n\n${activeSavings.length > 0 ? `💡 **Tip**: Breaking goals into weekly targets makes them easier to achieve. Would you like me to create a savings plan for any goal?` : '💡 **Ready to start?** Click "Goals & Dreams" in the sidebar to create your first savings goal!'}`,
        timestamp: new Date(),
        suggestions: activeSavings.length > 0 ? ['Create a weekly savings plan', 'Show festival challenges', 'Tips to save faster'] : ['Create my first goal', 'Show savings tips']
      };
    }

    if (lowerMsg.includes('spending') || lowerMsg.includes('expense') || lowerMsg.includes('review')) {
      const categoryTotals = expenses.reduce((acc, e) => {
        acc[e.category] = (acc[e.category] || 0) + Number(e.amount);
        return acc;
      }, {} as Record<string, number>);

      const topCategories = Object.entries(categoryTotals)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5)
        .map(([cat, amt], i) => {
          const percent = totalExpenses > 0 ? ((amt / totalExpenses) * 100).toFixed(1) : '0';
          return `${i + 1}. **${cat}**: ₹${amt.toLocaleString('en-IN')} (${percent}%)`;
        })
        .join('\n');

      return {
        id: Date.now().toString(),
        type: 'coach',
        content: `📊 **Your Spending Breakdown**\n\n**Total Expenses**: ₹${totalExpenses.toLocaleString('en-IN')}\n**Savings Rate**: ${savingsRate.toFixed(1)}%\n\n**Top Spending Categories**:\n${topCategories || 'No expenses tracked yet.'}\n\n${savingsRate < 20 ? '💡 **Tip**: Try to save at least 20% of your income. Small cuts in top categories can make a big difference!' : '✅ Great job! You\'re saving a healthy portion of your income.'}`,
        timestamp: new Date(),
        suggestions: ['Where can I cut expenses?', 'Show budget recommendations', 'Compare to last month']
      };
    }

    if (lowerMsg.includes('budget')) {
      const budgetSummary = budgets.map((b, i) => {
        const spent = expenses
          .filter(e => e.category === b.category)
          .reduce((sum, e) => sum + Number(e.amount), 0);
        const budgetAmount = Number(b.amount);
        const percent = budgetAmount > 0 ? ((spent / budgetAmount) * 100).toFixed(0) : '0';
        const status = spent > budgetAmount ? '🔴' : spent > budgetAmount * 0.8 ? '🟡' : '🟢';
        return `${i + 1}. ${status} **${b.category}**: ₹${spent.toLocaleString('en-IN')} / ₹${budgetAmount.toLocaleString('en-IN')} (${percent}%)`;
      }).join('\n');

      return {
        id: Date.now().toString(),
        type: 'coach',
        content: `📋 **Budget Overview**\n\n${budgets.length > 0 ? budgetSummary : 'You haven\'t set any budgets yet.'}\n\n${budgets.length > 0 ? '💡 **Legend**:\n🟢 On track | 🟡 Warning (>80%) | 🔴 Over budget' : '💡 **Get started**: Set budgets for your top spending categories to stay in control!'}`,
        timestamp: new Date(),
        suggestions: budgets.length > 0 ? ['Adjust my budgets', 'Tips to stay within budget'] : ['Create a budget', 'Show 50-30-20 rule']
      };
    }

    if (lowerMsg.includes('income') || lowerMsg.includes('earn')) {
      return {
        id: Date.now().toString(),
        type: 'coach',
        content: `💼 **Income Insights**\n\n**Total Income This Period**: ₹${totalIncome.toLocaleString('en-IN')}\n\n💡 **Ways to Increase Income**:\n\n1. **Freelancing** - Use platforms like Upwork, Fiverr for side gigs\n2. **Skill Development** - Learn high-demand skills (coding, design, writing)\n3. **Passive Income** - Start a blog, YouTube channel, or online course\n4. **Part-time Consulting** - Share your expertise\n5. **Sell Unused Items** - Declutter and earn\n\n🎯 Even ₹5,000 extra per month = ₹60,000/year in savings!`,
        timestamp: new Date(),
        suggestions: ['Show my savings potential', 'Create a side hustle plan', 'Investment tips']
      };
    }

    if (lowerMsg.includes('stress') || lowerMsg.includes('worried') || lowerMsg.includes('anxious') || lowerMsg.includes('problem')) {
      return {
        id: Date.now().toString(),
        type: 'coach',
        content: `💙 **I'm here for you**\n\nMoney stress is real, and you're not alone in feeling this way. Here's what I want you to know:\n\n✨ **You're already doing great** by tracking your finances. Awareness is the first step.\n\n🌱 **Small steps count** - You don't need to fix everything today. One decision at a time.\n\n🛡️ **Build your safety net** - Even ₹100/week adds up to ₹5,200/year. Start small.\n\n💚 **Be kind to yourself** - Financial freedom is a journey, not a destination.\n\nWould you like help creating a realistic plan that feels manageable?`,
        timestamp: new Date(),
        suggestions: ['Yes, create a plan', 'Show emergency fund tips', 'Debt reduction strategies']
      };
    }

    if (lowerMsg.includes('emergency') || lowerMsg.includes('fund')) {
      const emergencyFundTarget = totalExpenses * 6; // 6 months of expenses
      const currentEmergencyFund = savings.find(s => s.name.toLowerCase().includes('emergency'));
      const progress = currentEmergencyFund ? ((Number(currentEmergencyFund.currentAmount) / emergencyFundTarget) * 100).toFixed(1) : '0';

      return {
        id: Date.now().toString(),
        type: 'coach',
        content: `🛡️ **Emergency Fund Guide**\n\n**Target**: 6 months of expenses = ₹${emergencyFundTarget.toLocaleString('en-IN')}\n**Current**: ${currentEmergencyFund ? `₹${currentEmergencyFund.currentAmount.toLocaleString('en-IN')} (${progress}%)` : '₹0 (0%)'}\n\n💡 **How to Build It**:\n\n1. Start with ₹1,000 as your first goal\n2. Save ₹500/week = ₹2,000/month\n3. Keep it in a savings account (instant access)\n4. Don't touch it unless it's a real emergency\n\n🎯 **What counts as emergency**:\n✅ Medical expenses\n✅ Job loss\n✅ Urgent home/vehicle repairs\n❌ Shopping sales, vacations (those are planned expenses)\n\n${!currentEmergencyFund ? '\n📝 **Action**: Create an "Emergency Fund" goal in Goals & Dreams!' : ''}`,
        timestamp: new Date(),
        suggestions: ['Create emergency fund goal', 'Where to keep emergency money?', 'How much is enough?']
      };
    }

    if (lowerMsg.includes('festival') || lowerMsg.includes('celebration')) {
      return {
        id: Date.now().toString(),
        type: 'coach',
        content: `🎉 **Festival Savings Challenges**\n\nI can help you save for upcoming festivals stress-free!\n\n💡 **How it works**:\n1. Go to **Goals & Dreams** in the sidebar\n2. Scroll to **Festival & Seasonal Insights**\n3. Click **"Join Challenge"** on any festival\n4. I'll create a savings goal automatically\n5. Save a little each week until the festival\n\n🎯 **Benefits**:\n✅ No last-minute money stress\n✅ Celebrate without guilt\n✅ Plan ahead for gifts & expenses\n\nCurrent festivals: Diwali, Holi, Christmas, Eid, and more!`,
        timestamp: new Date(),
        suggestions: ['Show me festivals', 'Go to Goals & Dreams', 'Weekly saving tips']
      };
    }

    // Default helpful response
    return {
      id: Date.now().toString(),
      type: 'coach',
      content: `I'm here to help! 😊\n\nI can assist you with:\n\n💰 **Money Management**\n• Safe-to-spend calculations\n• Budget planning\n• Expense analysis\n\n🎯 **Goals & Savings**\n• Creating savings plans\n• Festival preparation\n• Emergency fund building\n\n📊 **Financial Health**\n• Income insights\n• Spending reviews\n• Personalized tips\n\n💙 **Emotional Support**\n• Managing money stress\n• Building confidence\n• Staying motivated\n\nWhat would you like to explore?`,
      timestamp: new Date(),
      suggestions: ['How much can I safely spend?', 'Review my spending', 'Help me save money', 'I\'m feeling stressed']
    };
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI thinking delay
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputText);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000); // 1-2 seconds delay
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputText(suggestion);
    // Auto-send after a tiny delay
    setTimeout(() => {
      handleSendMessage();
    }, 100);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-full shadow-2xl hover:shadow-purple-500/50 hover:scale-110 transition-all duration-300 group"
          aria-label="Open AI Coach"
        >
          <div className="relative">
            <MessageCircle className="w-7 h-7" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse" />
          </div>
          <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-xl">
            Chat with AI Coach 💬
            <div className="absolute top-full right-4 -mt-1 border-4 border-transparent border-t-gray-900" />
          </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 h-[600px] bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-purple-500/30">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-purple-600" />
              </div>
              <div>
                <h3 className="text-white font-bold">AI Financial Coach</h3>
                <p className="text-purple-100 text-xs">Always here to help 💙</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-950/50">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                  {message.type === 'coach' && (
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                        <Sparkles className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-xs text-gray-400">AI Coach</span>
                    </div>
                  )}
                  <div
                    className={`rounded-2xl p-4 ${
                      message.type === 'user'
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                        : 'bg-gray-800/80 backdrop-blur-sm text-gray-100 border border-purple-500/20'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line leading-relaxed">{message.content}</p>
                    {message.type === 'coach' && (
                      <p className="text-xs mt-2 opacity-50">{format(message.timestamp, 'h:mm a')}</p>
                    )}
                  </div>

                  {/* Suggestions */}
                  {message.type === 'coach' && message.suggestions && (
                    <div className="mt-3 space-y-2">
                      {message.suggestions.map((suggestion, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSuggestionClick(suggestion)}
                          className="w-full text-left px-3 py-2 bg-gray-800/50 hover:bg-purple-600/30 border border-purple-500/30 hover:border-purple-500/60 rounded-lg text-xs text-gray-300 hover:text-white transition-all duration-200"
                        >
                          💡 {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-800/80 backdrop-blur-sm rounded-2xl p-4 border border-purple-500/20">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-gray-900/80 backdrop-blur-sm border-t border-purple-500/30">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                className="flex-1 bg-gray-800/80 text-white placeholder-gray-400 border border-purple-500/30 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputText.trim()}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-3 rounded-xl hover:shadow-lg hover:shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 disabled:hover:shadow-none"
                aria-label="Send message"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              💙 I'm here to support you on your financial journey
            </p>
          </div>
        </div>
      )}
    </>
  );
}
