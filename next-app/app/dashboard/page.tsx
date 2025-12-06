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

  const COLORS = ['#00D09C', '#5367FF', '#FFB600', '#FF4D4D', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 md:ml-64">
        <div className="p-8 max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-groww-dark">Dashboard</h1>
            <p className="text-gray-500 mt-1">Overview of your financial status</p>
          </div>

          {/* Empty State - Show when no transactions */}
          {transactions.length === 0 && (
            <div className="bg-white rounded-xl p-12 text-center mb-8 border border-gray-200 shadow-sm">
              <div className="max-w-md mx-auto">
                <div className="w-16 h-16 bg-groww-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Wallet className="w-8 h-8 text-groww-green" />
                </div>
                <h2 className="text-xl font-bold text-groww-dark mb-3">Welcome to Bachat Buddy! 🎉</h2>
                <p className="text-gray-500 mb-6">
                  Your financial journey starts here. Get started by adding your first transaction, setting up budgets, or creating savings goals.
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <a
                    href="/transactions"
                    className="bg-groww-green text-white px-6 py-2.5 rounded-lg font-medium hover:bg-groww-green/90 transition-all"
                  >
                    Add Transaction
                  </a>
                  <a
                    href="/budgets"
                    className="bg-white px-6 py-2.5 rounded-lg border border-gray-200 text-groww-dark hover:bg-gray-50 transition-all font-medium"
                  >
                    Set Budget
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Total Income */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-start justify-between">
                <div className="bg-green-50 p-2.5 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-gray-500 text-sm font-medium">Total Income</p>
                <h2 className="text-2xl font-bold text-groww-dark mt-1">₹{totalIncome.toLocaleString('en-IN')}</h2>
                <p className={`text-xs mt-2 flex items-center font-medium ${incomeTrendPercent >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                  {incomeTrendPercent >= 0 ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                  {Math.abs(incomeTrendPercent).toFixed(1)}% vs last month
                </p>
              </div>
            </div>

            {/* Total Expenses */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-start justify-between">
                <div className="bg-red-50 p-2.5 rounded-lg">
                  <TrendingDown className="w-5 h-5 text-red-500" />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-gray-500 text-sm font-medium">Total Expenses</p>
                <h2 className="text-2xl font-bold text-groww-dark mt-1">₹{totalExpenses.toLocaleString('en-IN')}</h2>
                <p className="text-xs text-gray-500 mt-2 flex items-center">
                  <span className="font-medium">Monthly Overview</span>
                </p>
              </div>
            </div>

            {/* Total Balance */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-start justify-between">
                <div className="bg-blue-50 p-2.5 rounded-lg">
                  <Wallet className="w-5 h-5 text-blue-600" />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-gray-500 text-sm font-medium">Total Balance</p>
                <h2 className="text-2xl font-bold text-groww-dark mt-1">₹{totalBalance.toLocaleString('en-IN')}</h2>
                <p className="text-xs text-gray-500 mt-2">Available funds</p>
              </div>
            </div>

            {/* Total Savings */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-start justify-between">
                <div className="bg-purple-50 p-2.5 rounded-lg">
                  <PiggyBank className="w-5 h-5 text-purple-600" />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-gray-500 text-sm font-medium">Total Savings</p>
                <h2 className="text-2xl font-bold text-groww-dark mt-1">₹{totalSavings.toLocaleString('en-IN')}</h2>
                <p className="text-xs text-gray-500 mt-2">Across all goals</p>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Income vs Expenses Chart */}
            <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-lg font-bold text-groww-dark mb-6">Income vs Expenses</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                    <XAxis 
                      dataKey="month" 
                      stroke="#9ca3af" 
                      tick={{ fill: '#6b7280', fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis 
                      stroke="#9ca3af" 
                      tick={{ fill: '#6b7280', fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(value) => `₹${value/1000}k`}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#fff', 
                        borderRadius: '8px', 
                        border: '1px solid #e5e7eb',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="income" 
                      stroke="#00D09C" 
                      strokeWidth={3}
                      dot={{ r: 4, fill: '#00D09C', strokeWidth: 2, stroke: '#fff' }}
                      activeDot={{ r: 6 }}
                      name="Income"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="expenses" 
                      stroke="#FF4D4D" 
                      strokeWidth={3}
                      dot={{ r: 4, fill: '#FF4D4D', strokeWidth: 2, stroke: '#fff' }}
                      activeDot={{ r: 6 }}
                      name="Expenses"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Expense Breakdown */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-lg font-bold text-groww-dark mb-6">Expense Breakdown</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={expensesByCategory}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {expensesByCategory.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#fff', 
                        borderRadius: '8px', 
                        border: '1px solid #e5e7eb',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 space-y-3">
                {expensesByCategory.slice(0, 4).map((entry: any, index: number) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span className="text-gray-600">{entry.name}</span>
                    </div>
                    <span className="font-medium text-groww-dark">₹{entry.value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Transactions & Budget Progress */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Transactions */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-groww-dark">Recent Transactions</h3>
                <a href="/transactions" className="text-sm text-groww-green font-medium hover:underline">View All</a>
              </div>
              <div className="space-y-4">
                {recentTransactions.map((txn: any) => (
                  <div key={txn.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-100">
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg ${txn.type === 'income' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'}`}>
                        {txn.type === 'income' ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />}
                      </div>
                      <div>
                        <p className="font-medium text-groww-dark">{txn.description}</p>
                        <p className="text-xs text-gray-500">{format(new Date(txn.date), 'MMM dd, yyyy')}</p>
                      </div>
                    </div>
                    <span className={`font-bold ${txn.type === 'income' ? 'text-green-600' : 'text-groww-dark'}`}>
                      {txn.type === 'income' ? '+' : '-'}₹{parseFloat(txn.amount).toLocaleString()}
                    </span>
                  </div>
                ))}
                {recentTransactions.length === 0 && (
                  <p className="text-center text-gray-500 py-4">No recent transactions</p>
                )}
              </div>
            </div>

            {/* Budget Progress */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-groww-dark">Budget Status</h3>
                <a href="/budgets" className="text-sm text-groww-green font-medium hover:underline">Manage</a>
              </div>
              <div className="space-y-6">
                {budgetProgress.map((budget: any) => (
                  <div key={budget.id}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium text-groww-dark">{budget.category}</span>
                      <span className="text-gray-500">
                        ₹{budget.spent.toLocaleString()} / ₹{budget.amount.toLocaleString()}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          budget.percentage > 90 ? 'bg-red-500' : 
                          budget.percentage > 75 ? 'bg-yellow-500' : 'bg-groww-green'
                        }`}
                        style={{ width: `${budget.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
                {budgetProgress.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-gray-500 mb-4">No budgets set yet</p>
                    <a href="/budgets" className="text-groww-green font-medium hover:underline">Create a Budget</a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
