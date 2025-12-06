/**
 * AI Helpers - Core agentic AI logic for FinanceTracker
 * Provides intelligent financial insights and predictions
 */

import { differenceInDays, differenceInWeeks, format, addDays, startOfWeek, endOfWeek, subWeeks } from 'date-fns';

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description: string;
  date: string;
}

export interface RecurringExpense {
  name: string;
  amount: number;
  dueDate: Date;
  category: string;
  confidence: number; // 0-1, how sure we are it's recurring
  suggestedDailySaving: number;
  daysUntilDue: number;
}

export interface Festival {
  name: string;
  date: Date;
  daysUntil: number;
  estimatedSpending: number;
  suggestedWeeklySaving: number;
  weeksUntil: number;
  category: 'religious' | 'cultural' | 'seasonal' | 'academic';
}

export interface IncomeTrend {
  currentAverage: number;
  previousAverage: number;
  percentageChange: number;
  trend: 'increasing' | 'decreasing' | 'stable';
  recommendation: string;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  icon: string;
  achieved: boolean;
  achievedDate?: Date;
  progress: number; // 0-100
}

/**
 * Detect recurring expenses using AI pattern matching
 */
export function detectRecurringExpenses(transactions: Transaction[]): RecurringExpense[] {
  const recurring: RecurringExpense[] = [];
  const today = new Date();
  
  // Group expenses by similar amounts and categories
  const expenseGroups = new Map<string, Transaction[]>();
  
  transactions
    .filter(t => t.type === 'expense')
    .forEach(transaction => {
      const key = `${transaction.category}-${Math.round(transaction.amount / 100) * 100}`;
      if (!expenseGroups.has(key)) {
        expenseGroups.set(key, []);
      }
      expenseGroups.get(key)!.push(transaction);
    });
  
  // Analyze patterns
  expenseGroups.forEach((group, key) => {
    if (group.length >= 2) { // At least 2 occurrences
      const [category] = key.split('-');
      const amounts = group.map(t => t.amount);
      const avgAmount = amounts.reduce((a, b) => a + b, 0) / amounts.length;
      
      // Get the latest occurrence
      const sorted = group.sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      const latest = sorted[0];
      const latestDate = new Date(latest.date);
      
      // Predict next due date (assume monthly for now)
      const nextDue = new Date(latestDate);
      nextDue.setMonth(nextDue.getMonth() + 1);
      
      const daysUntilDue = differenceInDays(nextDue, today);
      
      // Only alert if due within next 10 days
      if (daysUntilDue > 0 && daysUntilDue <= 10) {
        recurring.push({
          name: latest.description || category,
          amount: avgAmount,
          dueDate: nextDue,
          category,
          confidence: Math.min(group.length / 3, 1), // More occurrences = higher confidence
          suggestedDailySaving: Math.ceil(avgAmount / daysUntilDue),
          daysUntilDue
        });
      }
    }
  });
  
  return recurring.sort((a, b) => a.daysUntilDue - b.daysUntilDue);
}

/**
 * Get upcoming Indian festivals with spending predictions
 */
export function getUpcomingFestivals(): Festival[] {
  const today = new Date();
  const currentYear = today.getFullYear();
  
  // Indian festivals for 2025 (approximate dates)
  const festivals: Omit<Festival, 'daysUntil' | 'weeksUntil' | 'suggestedWeeklySaving'>[] = [
    { name: 'Diwali', date: new Date(currentYear, 10, 1), estimatedSpending: 5000, category: 'religious' },
    { name: 'Dussehra', date: new Date(currentYear, 9, 2), estimatedSpending: 3000, category: 'religious' },
    { name: 'Holi', date: new Date(currentYear + 1, 2, 14), estimatedSpending: 2000, category: 'religious' },
    { name: 'Eid-ul-Fitr', date: new Date(currentYear, 3, 10), estimatedSpending: 4000, category: 'religious' },
    { name: 'Eid-ul-Adha', date: new Date(currentYear, 5, 17), estimatedSpending: 6000, category: 'religious' },
    { name: 'Christmas', date: new Date(currentYear, 11, 25), estimatedSpending: 3500, category: 'religious' },
    { name: 'Raksha Bandhan', date: new Date(currentYear, 7, 19), estimatedSpending: 1500, category: 'cultural' },
    { name: 'Pongal', date: new Date(currentYear + 1, 0, 14), estimatedSpending: 2500, category: 'cultural' },
    { name: 'Onam', date: new Date(currentYear, 8, 15), estimatedSpending: 3000, category: 'cultural' },
    { name: 'School Reopening (June)', date: new Date(currentYear, 5, 1), estimatedSpending: 8000, category: 'academic' },
    { name: 'Monsoon Prep', date: new Date(currentYear, 5, 15), estimatedSpending: 2000, category: 'seasonal' },
  ];
  
  // Filter upcoming festivals (within next 90 days)
  return festivals
    .map(festival => {
      const daysUntil = differenceInDays(festival.date, today);
      const weeksUntil = Math.max(1, differenceInWeeks(festival.date, today));
      
      return {
        ...festival,
        daysUntil,
        weeksUntil,
        suggestedWeeklySaving: Math.ceil(festival.estimatedSpending / weeksUntil)
      };
    })
    .filter(f => f.daysUntil > 0 && f.daysUntil <= 90)
    .sort((a, b) => a.daysUntil - b.daysUntil)
    .slice(0, 5); // Top 5 upcoming
}

/**
 * Calculate safe-to-spend amount
 */
export function calculateSafeToSpend(
  totalIncome: number,
  essentials: number,
  activeGoals: number,
  emergencyFundTarget: number = 0
): {
  safeToSpend: number;
  breakdown: {
    income: number;
    essentials: number;
    savings: number;
    emergency: number;
    available: number;
  };
} {
  const emergency = emergencyFundTarget;
  const available = totalIncome - essentials - activeGoals - emergency;
  
  return {
    safeToSpend: Math.max(0, available),
    breakdown: {
      income: totalIncome,
      essentials,
      savings: activeGoals,
      emergency,
      available: Math.max(0, available)
    }
  };
}

/**
 * Analyze income trends and detect dips
 */
export function analyzeIncomeTrends(transactions: Transaction[]): IncomeTrend {
  const today = new Date();
  
  // Get income for last 2 weeks
  const twoWeeksAgo = subWeeks(today, 2);
  const fourWeeksAgo = subWeeks(today, 4);
  
  const recentIncome = transactions
    .filter(t => t.type === 'income' && new Date(t.date) >= twoWeeksAgo)
    .reduce((sum, t) => sum + t.amount, 0);
  
  const previousIncome = transactions
    .filter(t => t.type === 'income' && new Date(t.date) >= fourWeeksAgo && new Date(t.date) < twoWeeksAgo)
    .reduce((sum, t) => sum + t.amount, 0);
  
  const currentAverage = recentIncome / 2;
  const previousAverage = previousIncome / 2;
  const percentageChange = previousAverage > 0 
    ? ((currentAverage - previousAverage) / previousAverage) * 100 
    : 0;
  
  let trend: 'increasing' | 'decreasing' | 'stable' = 'stable';
  let recommendation = 'Your income is stable. Keep up the good work!';
  
  if (percentageChange > 10) {
    trend = 'increasing';
    recommendation = 'Great news! Your income is growing. Consider increasing your savings goals.';
  } else if (percentageChange < -20) {
    trend = 'decreasing';
    recommendation = 'Your income has dipped. Would you like to adjust your savings targets to reduce pressure?';
  } else if (percentageChange < -10) {
    trend = 'decreasing';
    recommendation = 'Income is slightly lower than usual. Consider pausing non-essential savings for now.';
  }
  
  return {
    currentAverage,
    previousAverage,
    percentageChange,
    trend,
    recommendation
  };
}

/**
 * Generate milestone badges based on user activity
 */
export function generateMilestones(
  transactions: Transaction[],
  totalSavings: number,
  daysActive: number
): Milestone[] {
  const milestones: Milestone[] = [];
  
  // Consistent saving streak
  const last7Days = transactions.filter(t => {
    const daysAgo = differenceInDays(new Date(), new Date(t.date));
    return daysAgo <= 7 && t.category === 'Savings';
  });
  
  milestones.push({
    id: 'saving-streak-1',
    title: '1st Week of Consistent Saving!',
    description: 'You saved money every day this week',
    icon: '🔥',
    achieved: last7Days.length >= 5,
    achievedDate: last7Days.length >= 5 ? new Date() : undefined,
    progress: Math.min(100, (last7Days.length / 7) * 100)
  });
  
  // Emergency fund
  const emergencyFundTarget = 50000; // Example target
  milestones.push({
    id: 'emergency-fund-50',
    title: 'Emergency Fund 50% Complete!',
    description: `You're halfway to ₹${emergencyFundTarget.toLocaleString('en-IN')}`,
    icon: '🛡️',
    achieved: totalSavings >= emergencyFundTarget * 0.5,
    achievedDate: totalSavings >= emergencyFundTarget * 0.5 ? new Date() : undefined,
    progress: Math.min(100, (totalSavings / emergencyFundTarget) * 100)
  });
  
  // First month completed
  milestones.push({
    id: 'first-month',
    title: 'First Month Completed!',
    description: '30 days of tracking your finances',
    icon: '🎉',
    achieved: daysActive >= 30,
    achievedDate: daysActive >= 30 ? new Date() : undefined,
    progress: Math.min(100, (daysActive / 30) * 100)
  });
  
  // Total savings milestones
  const savingsMilestones = [
    { amount: 1000, title: 'First ₹1,000 Saved!', icon: '💰' },
    { amount: 5000, title: '₹5,000 Milestone!', icon: '💎' },
    { amount: 10000, title: '₹10,000 Achievement!', icon: '🏆' },
    { amount: 50000, title: '₹50,000 Saved!', icon: '🌟' },
  ];
  
  savingsMilestones.forEach(milestone => {
    milestones.push({
      id: `savings-${milestone.amount}`,
      title: milestone.title,
      description: `You've saved ${milestone.amount.toLocaleString('en-IN')} rupees!`,
      icon: milestone.icon,
      achieved: totalSavings >= milestone.amount,
      achievedDate: totalSavings >= milestone.amount ? new Date() : undefined,
      progress: Math.min(100, (totalSavings / milestone.amount) * 100)
    });
  });
  
  return milestones;
}

/**
 * Generate compassionate AI messages
 */
export function generateCompassionateMessages(
  totalSavings: number,
  weeklyProgress: number,
  trend: 'increasing' | 'decreasing' | 'stable'
): string[] {
  const messages: string[] = [];
  
  if (totalSavings > 0) {
    messages.push(`Hey, you've already saved ₹${totalSavings.toLocaleString('en-IN')} — that's amazing progress! 🎉`);
  }
  
  if (trend === 'decreasing') {
    messages.push("It's okay to slow down for a week; every rupee still counts. 💙");
    messages.push("Remember, small steps forward are still progress. You're doing great! 🌱");
  }
  
  if (weeklyProgress > 0) {
    messages.push(`This week you saved ₹${weeklyProgress.toLocaleString('en-IN')} — proud of you! ⭐`);
  }
  
  if (trend === 'increasing') {
    messages.push("You're on fire this week! Your dedication is inspiring. 🔥");
  }
  
  messages.push("Financial freedom is a journey, not a race. You're exactly where you need to be. 🌈");
  messages.push("Every decision to save is an investment in your future self. Thank you for caring. 💚");
  
  return messages;
}

/**
 * Calculate weekly saving goal for an event
 */
export function calculateEventSavingGoal(
  totalAmount: number,
  eventDate: Date
): {
  weeklyAmount: number;
  weeksRemaining: number;
  dailyAmount: number;
  daysRemaining: number;
} {
  const today = new Date();
  const daysRemaining = Math.max(1, differenceInDays(eventDate, today));
  const weeksRemaining = Math.max(1, Math.ceil(daysRemaining / 7));
  
  return {
    weeklyAmount: Math.ceil(totalAmount / weeksRemaining),
    weeksRemaining,
    dailyAmount: Math.ceil(totalAmount / daysRemaining),
    daysRemaining
  };
}

/**
 * AI-powered learning modules
 */
export interface LearningModule {
  id: string;
  title: string;
  description: string;
  content: string;
  duration: string;
  category: 'basics' | 'intermediate' | 'advanced';
  icon: string;
}

export function getLearningModules(): LearningModule[] {
  return [
    {
      id: 'recurring-deposits',
      title: 'What are Recurring Deposits?',
      description: 'Learn how RDs can help you save regularly with guaranteed returns',
      content: `A Recurring Deposit (RD) is like a savings account where you deposit a fixed amount every month. At the end of the term, you get your money back with interest!

🎯 Key Benefits:
• Fixed monthly amount (as low as ₹100)
• Guaranteed returns (6-7% interest)
• No risk, backed by banks
• Builds saving discipline

💡 Perfect for: Emergency funds, vacation planning, festival expenses

Example: Save ₹1,000/month for 1 year = ₹12,400 (with 7% interest)`,
      duration: '2 min read',
      category: 'basics',
      icon: '🏦'
    },
    {
      id: 'upi-autopay',
      title: 'UPI AutoPay: Set & Forget',
      description: 'Automate your savings and never miss a goal',
      content: `UPI AutoPay lets you set up automatic recurring payments — perfect for consistent saving!

🎯 How it works:
• Link your bank account
• Set amount & frequency (daily/weekly/monthly)
• Money auto-transfers to savings
• You can pause/cancel anytime

💡 Pro Tip: Set up AutoPay right after salary day, so you "pay yourself first" before spending!

Safety: You control the amount and can stop it instantly via your UPI app.`,
      duration: '2 min read',
      category: 'basics',
      icon: '⚡'
    },
    {
      id: 'emergency-fund',
      title: 'Building Your Emergency Fund',
      description: 'Why 6 months of expenses can save your life',
      content: `An emergency fund is money set aside for unexpected events: medical emergencies, job loss, urgent home repairs.

🎯 How much do you need?
• Minimum: 3 months of expenses
• Ideal: 6 months of expenses
• Calculate: Monthly rent + food + bills × 6

💡 Where to keep it?
• Savings account (instant access)
• Liquid funds (1-day withdrawal)
• NOT fixed deposits (penalties on early withdrawal)

Start small: Even ₹500/month adds up to ₹6,000 in a year!`,
      duration: '2 min read',
      category: 'intermediate',
      icon: '🛡️'
    },
    {
      id: '50-30-20-rule',
      title: 'The 50-30-20 Budgeting Rule',
      description: 'Simple formula for financial balance',
      content: `Split your monthly income into 3 buckets:

50% Needs (Essentials)
• Rent, groceries, utilities, EMIs
• Must-have expenses

30% Wants (Lifestyle)
• Entertainment, dining out, hobbies
• Things that make life enjoyable

20% Savings (Future)
• Emergency fund, investments, goals
• Your future self will thank you!

Example: ₹50,000 income
• ₹25,000 needs
• ₹15,000 wants
• ₹10,000 savings

Adjust based on your situation — the rule is a guide, not law!`,
      duration: '2 min read',
      category: 'basics',
      icon: '📊'
    }
  ];
}
