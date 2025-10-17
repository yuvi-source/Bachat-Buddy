'use client';

import React, { useMemo } from 'react';
import Sidebar from '@/components/Sidebar';
import { useData } from '@/lib/context/DataContext';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  PiggyBank,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { format, startOfMonth, endOfMonth, subMonths } from 'date-fns';

export default function DashboardPage() {
  const { transactions, budgets, savings } = useData();

  // Calculate current month data
  const currentMonthStart = startOfMonth(new Date());
  const currentMonthEnd = endOfMonth(new Date());

  const currentMonthTransactions = useMemo(() => {
    return transactions.filter((txn: any) => {
      const txnDate = new Date(txn.date);
      return txnDate >= currentMonthStart && txnDate <= currentMonthEnd;
    });
  }, [transactions, currentMonthStart, currentMonthEnd]);

  const currentMonthExpenses = currentMonthTransactions.filter((txn: any) => txn.type === 'expense');
  const currentMonthIncome = currentMonthTransactions.filter((txn: any) => txn.type === 'income');

  // Previous month data for trend calculation
  const previousMonthStart = startOfMonth(subMonths(new Date(), 1));
  const previousMonthEnd = endOfMonth(subMonths(new Date(), 1));
  const previousMonthIncome = transactions.filter((txn: any) => {
    const txnDate = new Date(txn.date);
    return txnDate >= previousMonthStart && txnDate <= previousMonthEnd && txn.type === 'income';
  });

  // Calculate totals
  const totalExpenses = currentMonthExpenses.reduce((sum: number, exp: any) => sum + parseFloat(exp.amount), 0);
  const totalIncome = currentMonthIncome.reduce((sum: number, inc: any) => sum + parseFloat(inc.amount), 0);
  const totalBalance = totalIncome - totalExpenses;
  const totalSavings = savings.reduce((sum: number, sav: any) => sum + parseFloat(sav.currentAmount || 0), 0);

  //  Income Trend Calculation
  const previousTotalIncome = previousMonthIncome.reduce((sum: number, inc: any) => sum + parseFloat(inc.amount), 0);
  const incomeTrendPercent = previousTotalIncome > 0 
    ? ((totalIncome - previousTotalIncome) / previousTotalIncome) * 100 
    : 0;

  // Expenses by category
  const expensesByCategory = useMemo(() => {
    const categoryMap: any = {};
    currentMonthExpenses.forEach((exp: any) => {
      if (!categoryMap[exp.category]) {
        categoryMap[exp.category] = 0;
      }
      categoryMap[exp.category] += parseFloat(exp.amount);
    });
    return Object.keys(categoryMap).map(category => ({
      name: category,
      value: categoryMap[category]
    }));
  }, [currentMonthExpenses]);

  // Last 6 months trend
  const monthlyTrend = useMemo(() => {
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const monthDate = subMonths(new Date(), i);
      const monthStart = startOfMonth(monthDate);
      const monthEnd = endOfMonth(monthDate);
      
      const monthExpenses = transactions.filter((txn: any) => {
        const txnDate = new Date(txn.date);
        return txnDate >= monthStart && txnDate <= monthEnd && txn.type === 'expense';
      }).reduce((sum: number, txn: any) => sum + parseFloat(txn.amount), 0);
      
      const monthIncome = transactions.filter((txn: any) => {
        const txnDate = new Date(txn.date);
        return txnDate >= monthStart && txnDate <= monthEnd && txn.type === 'income';
      }).reduce((sum: number, txn: any) => sum + parseFloat(txn.amount), 0);
      
      months.push({
        month: format(monthDate, 'MMM'),
        expenses: monthExpenses,
        income: monthIncome
      });
    }
    return months;
  }, [transactions]);

  // Budget progress
  const budgetProgress = useMemo(() => {
    return budgets.map((budget: any) => {
      const categoryExpenses = currentMonthExpenses
        .filter((exp: any) => exp.category === budget.category)
        .reduce((sum: number, exp: any) => sum + parseFloat(exp.amount), 0);
      
      const percentage = (categoryExpenses / budget.amount) * 100;
      
      return {
        ...budget,
        spent: categoryExpenses,
        percentage: Math.min(percentage, 100),
        remaining: Math.max(budget.amount - categoryExpenses, 0)
      };
    });
  }, [budgets, currentMonthExpenses]);

  // Recent transactions (limited to 5)
  const recentTransactions = useMemo(() => {
    return [...transactions]
      .sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);
  }, [transactions]);

  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <div className="flex-1 md:ml-64">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8 animate-slide-in-up">
            <h1 className="text-4xl font-bold gradient-text">Dashboard</h1>
            <p className="text-gray-400 mt-2">Overview of your financial status</p>
          </div>

          {/* Empty State - Show when no transactions */}
          {transactions.length === 0 && (
            <div className="glass rounded-2xl p-12 text-center mb-8 animate-slide-in-up border border-purple-500/30">
              <div className="max-w-md mx-auto">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
                  <Wallet className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-3">Welcome to BachatBuddy! 🎉</h2>
                <p className="text-gray-400 mb-6">
                  Your financial journey starts here. Get started by adding your first transaction, setting up budgets, or creating savings goals.
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <a
                    href="/transactions"
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg shadow-purple-500/50 hover:shadow-xl hover:scale-105"
                  >
                    Add Transaction
                  </a>
                  <a
                    href="/budgets"
                    className="glass px-6 py-3 rounded-lg border border-purple-500/30 hover:border-purple-500/60 text-purple-300 hover:text-purple-200 transition-all font-semibold hover:scale-105"
                  >
                    Set Budget
                  </a>
                  <a
                    href="/savings"
                    className="glass px-6 py-3 rounded-lg border border-pink-500/30 hover:border-pink-500/60 text-pink-300 hover:text-pink-200 transition-all font-semibold hover:scale-105"
                  >
                    Create Savings Goal
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Total Income */}
            <div className="glass rounded-2xl p-6 border border-green-500/20 hover:border-green-500/40 transition-all animate-slide-in-up stagger-1">
              <div className="flex items-start justify-between">
                <div className="bg-gradient-to-br from-green-600 to-emerald-600 p-3 rounded-lg animate-pulse-glow">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-green-300 text-sm font-medium">Total Income</p>
                <h2 className="text-3xl font-bold gradient-text mt-1">₹{totalIncome.toLocaleString('en-IN')}</h2>
                <p className={`text-sm mt-2 flex items-center ${incomeTrendPercent >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {incomeTrendPercent >= 0 ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
                  {Math.abs(incomeTrendPercent).toFixed(1)}% vs last month
                </p>
              </div>
            </div>

            {/* Total Expenses */}
            <div className="glass rounded-2xl p-6 border border-red-500/20 hover:border-red-500/40 transition-all animate-slide-in-up stagger-2">
              <div className="flex items-start justify-between">
                <div className="bg-gradient-to-br from-red-600 to-rose-600 p-3 rounded-lg animate-pulse-glow">
                  <TrendingDown className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-red-300 text-sm font-medium">Total Expenses</p>
                <h2 className="text-3xl font-bold text-red-400 mt-1">₹{totalExpenses.toLocaleString('en-IN')}</h2>
                <p className="text-sm text-red-400 mt-2 flex items-center">
                  <ArrowDownRight className="w-4 h-4 mr-1" />
                  This month
                </p>
              </div>
            </div>

            {/* Balance */}
            <div className={`glass rounded-2xl p-6 border-2 animate-slide-in-up stagger-3 ${totalBalance >= 0 ? 'border-blue-500/30 hover:border-blue-500/50' : 'border-orange-500/30 hover:border-orange-500/50'} transition-all`}>
              <div className="flex items-start justify-between">
                <div className={`p-3 rounded-lg animate-pulse-glow ${totalBalance >= 0 ? 'bg-gradient-to-br from-blue-600 to-indigo-600' : 'bg-gradient-to-br from-orange-600 to-amber-600'}`}>
                  <Wallet className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="mt-4">
                <p className={`${totalBalance >= 0 ? 'text-blue-300' : 'text-orange-300'} text-sm font-medium`}>Balance</p>
                <h2 className={`text-3xl font-bold mt-1 ${totalBalance >= 0 ? 'gradient-text-blue' : 'text-orange-400'}`}>₹{totalBalance.toLocaleString('en-IN')}</h2>
                <p className={`text-sm mt-2 flex items-center ${totalBalance >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {totalBalance >= 0 ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
                  {totalBalance >= 0 ? 'Surplus' : 'Deficit'}
                </p>
              </div>
            </div>

            {/* Total Savings */}
            <div className="glass rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all animate-slide-in-up stagger-4">
              <div className="flex items-start justify-between">
                <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-3 rounded-lg animate-pulse-glow">
                  <PiggyBank className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-purple-300 text-sm font-medium">Total Savings</p>
                <h2 className="text-3xl font-bold gradient-text mt-1">₹{totalSavings.toLocaleString('en-IN')}</h2>
                <p className="text-sm text-green-400 mt-2 flex items-center">
                  <ArrowUpRight className="w-4 h-4 mr-1" />
                  All goals
                </p>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Expense Distribution */}
            <div className="glass rounded-2xl p-6 border border-purple-500/20 animate-scale-in stagger-5">
              <h3 className="text-lg font-semibold text-white mb-4">Expense Distribution</h3>
              {expensesByCategory.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={expensesByCategory}
                      cx="50%"
                      cy="50%"
                      labelLine={true}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={90}
                      fill="#8884d8"
                      dataKey="value"
                      stroke="#1e293b"
                      strokeWidth={2}
                    >
                      {expensesByCategory.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value: any) => `₹${value.toLocaleString('en-IN')}`}
                      contentStyle={{ 
                        backgroundColor: 'rgba(30, 41, 59, 0.95)', 
                        border: '2px solid #a855f7', 
                        borderRadius: '12px',
                        padding: '12px 16px',
                        boxShadow: '0 10px 40px rgba(168, 85, 247, 0.4)',
                        backdropFilter: 'blur(10px)'
                      }}
                      labelStyle={{ 
                        color: '#fff', 
                        fontWeight: 'bold',
                        fontSize: '14px',
                        marginBottom: '4px'
                      }}
                      itemStyle={{
                        color: '#e5e7eb',
                        fontSize: '13px'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-[300px] text-gray-400">
                  No expense data available
                </div>
              )}
            </div>

            {/* Monthly Trend */}
            <div className="glass rounded-2xl p-6 border border-purple-500/20 lg:col-span-2 animate-scale-in stagger-6">
              <h3 className="text-lg font-semibold text-white mb-4">Income vs Expenses (Last 6 Months)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" />
                  <XAxis dataKey="month" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip 
                    formatter={(value: any) => `₹${value.toLocaleString('en-IN')}`}
                    contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #6366f1', borderRadius: '8px' }}
                    labelStyle={{ color: '#e5e7eb' }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2} />
                  <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Budget Progress and Recent Transactions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Budget Progress */}
            <div className="glass rounded-2xl p-6 border border-purple-500/20 animate-fade-in">
              <h3 className="text-lg font-semibold text-white mb-4">Budget Progress</h3>
              {budgetProgress.length > 0 ? (
                <div className="space-y-4">
                  {budgetProgress.map((budget: any) => (
                    <div key={budget.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-white">{budget.category}</span>
                        <span className="text-sm text-gray-400">
                          ₹{budget.spent.toLocaleString('en-IN')} / ₹{budget.amount.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <div className="w-full glass-light rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-2 rounded-full transition-all duration-500 ${
                            budget.percentage > 90
                              ? 'bg-gradient-to-r from-red-600 to-red-500'
                              : budget.percentage > 75
                              ? 'bg-gradient-to-r from-yellow-600 to-yellow-500'
                              : 'bg-gradient-to-r from-green-600 to-emerald-600'
                          }`}
                          style={{ width: `${budget.percentage}%` }}
                        ></div>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-400">{budget.percentage.toFixed(0)}%</span>
                        <span className="text-gray-400">₹{budget.remaining.toLocaleString('en-IN')} remaining</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-400">
                  No budgets set. Create a budget to track spending.
                </div>
              )}
            </div>

            {/* Recent Transactions - Enhanced */}
            <div className="glass rounded-2xl p-6 border border-purple-500/20 animate-fade-in">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Recent Transactions</h3>
                <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded border border-purple-500/30">
                  {transactions.length} Total
                </span>
              </div>
              <p className="text-xs text-gray-400 mb-4">Your latest financial activities</p>
              {recentTransactions.length > 0 ? (
                <div className="space-y-3">
                  {recentTransactions.map((transaction: any) => (
                    <div key={transaction.id} className="flex items-center justify-between p-3 glass-light rounded-lg hover:bg-purple-500/10 transition-all group">
                      <div className="flex items-center space-x-3">
                        <div
                          className={`p-2 rounded-lg ${
                            transaction.type === 'income' ? 'bg-green-500/20 border border-green-500/30' : 'bg-red-500/20 border border-red-500/30'
                          }`}
                        >
                          {transaction.type === 'income' ? (
                            <TrendingUp className="w-5 h-5 text-green-400" />
                          ) : (
                            <TrendingDown className="w-5 h-5 text-red-400" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-white text-sm group-hover:text-purple-300 transition-colors">
                            {transaction.description || transaction.source || 'Transaction'}
                          </p>
                          <p className="text-xs text-gray-400">
                            {transaction.category} • {format(new Date(transaction.date), 'MMM dd, yyyy')}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`font-semibold ${
                          transaction.type === 'income' ? 'text-green-400' : 'text-red-400'
                        }`}
                      >
                        {transaction.type === 'income' ? '+' : '-'}₹
                        {parseFloat(transaction.amount).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-400">
                  No transactions yet. Start adding your income and expenses.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
