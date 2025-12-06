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
        suggestions: ['Create a new savings goal', 'How to save faster?', 'Analyze my savings rate']
      };
    }

    if (lowerMsg.includes('budget') || lowerMsg.includes('plan')) {
      const activeBudgets = budgets.map(b => `• **${b.category}**: ₹${b.amount.toLocaleString('en-IN')}`).join('\n');
      return {
        id: Date.now().toString(),
        type: 'coach',
        content: `📊 **Budget Overview**\n\nHere are your current monthly budgets:\n\n${activeBudgets || 'You haven\'t set any budgets yet.'}\n\n💡 **Recommendation**: Based on your income of ₹${totalIncome.toLocaleString('en-IN')}, I recommend following the 50/30/20 rule:\n• Needs (50%): ₹${(totalIncome * 0.5).toLocaleString('en-IN')}\n• Wants (30%): ₹${(totalIncome * 0.3).toLocaleString('en-IN')}\n• Savings (20%): ₹${(totalIncome * 0.2).toLocaleString('en-IN')}`,
        timestamp: new Date(),
        suggestions: ['Set up a new budget', 'Explain 50/30/20 rule', 'Analyze my spending vs budget']
      };
    }

    // Default response
    return {
      id: Date.now().toString(),
      type: 'coach',
      content: `I understand you're asking about "${userMessage}". \n\nTo give you the best advice, could you be a bit more specific? I can help with:\n\n• Analyzing your spending patterns\n• Checking your budget status\n• Tracking savings progress\n• Financial planning advice`,
      timestamp: new Date(),
      suggestions: ['Show my financial summary', 'Am I overspending?', 'Tips to save money']
    };
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI processing time
    setTimeout(() => {
      const aiResponse = generateAIResponse(userMessage.content);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputText(suggestion);
    // Optional: automatically send the suggestion
    // handleSendMessage();
  };

  return (
    <>
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 bg-groww-green text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 group"
          aria-label="Open AI Coach"
        >
          <div className="relative">
            <MessageCircle className="w-7 h-7" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full animate-pulse" />
          </div>
          <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-groww-dark text-white text-sm rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-xl">
            Chat with AI Coach 💬
            <div className="absolute top-full right-4 -mt-1 border-4 border-transparent border-t-groww-dark" />
          </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200">
          {/* Header */}
          <div className="bg-groww-green p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-groww-green" />
              </div>
              <div>
                <h3 className="text-white font-bold">AI Financial Coach</h3>
                <p className="text-green-50 text-xs">Always here to help 💙</p>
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
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                  {message.type === 'coach' && (
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-6 h-6 bg-groww-green/10 rounded-full flex items-center justify-center">
                        <Sparkles className="w-3 h-3 text-groww-green" />
                      </div>
                      <span className="text-xs text-gray-500">AI Coach</span>
                    </div>
                  )}
                  <div
                    className={`rounded-2xl p-4 ${
                      message.type === 'user'
                        ? 'bg-groww-green text-white'
                        : 'bg-white text-groww-dark border border-gray-200 shadow-sm'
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
                          className="w-full text-left px-3 py-2 bg-white hover:bg-groww-green/5 border border-gray-200 hover:border-groww-green/30 rounded-lg text-xs text-gray-600 hover:text-groww-green transition-all duration-200"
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
                <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-groww-green rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-groww-green rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-groww-green rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                className="flex-1 bg-gray-50 text-groww-dark placeholder-gray-400 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-groww-green focus:ring-2 focus:ring-groww-green/20 transition-all"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputText.trim()}
                className="bg-groww-green text-white p-3 rounded-xl hover:bg-groww-green/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                aria-label="Send message"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-2 text-center">
              💙 I'm here to support you on your financial journey
            </p>
          </div>
        </div>
      )}
    </>
  );
}
