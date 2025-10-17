'use client';

import React, { useMemo } from 'react';
import Sidebar from '@/components/Sidebar';
import { useData } from '@/lib/context/DataContext';
import { TrendingUp, TrendingDown, DollarSign, Calendar } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { format, startOfMonth, endOfMonth, subMonths } from 'date-fns';

export default function ReportsPage() {
  const { transactions, budgets, savings } = useData();

  // Last 6 months data
  const monthlyData = useMemo(() => {
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const monthDate = subMonths(new Date(), i);
      const monthStart = startOfMonth(monthDate);
      const monthEnd = endOfMonth(monthDate);
      
      const monthExpenses = transactions
        .filter((txn: any) => {
          const txnDate = new Date(txn.date);
          return txnDate >= monthStart && txnDate <= monthEnd && txn.type === 'expense';
        })
        .reduce((sum: number, txn: any) => sum + parseFloat(txn.amount), 0);
      
      const monthIncome = transactions
        .filter((txn: any) => {
          const txnDate = new Date(txn.date);
          return txnDate >= monthStart && txnDate <= monthEnd && txn.type === 'income';
        })
        .reduce((sum: number, txn: any) => sum + parseFloat(txn.amount), 0);
      
      months.push({
        month: format(monthDate, 'MMM'),
        income: monthIncome,
        expenses: monthExpenses,
        savings: monthIncome - monthExpenses
      });
    }
    return months;
  }, [transactions]);

  // Category-wise expenses
  const categoryData = useMemo(() => {
    const categoryMap: any = {};
    transactions
      .filter((txn: any) => txn.type === 'expense')
      .forEach((txn: any) => {
        if (!categoryMap[txn.category]) {
          categoryMap[txn.category] = 0;
        }
        categoryMap[txn.category] += parseFloat(txn.amount);
      });
    
    return Object.keys(categoryMap).map(category => ({
      name: category,
      value: categoryMap[category]
    }));
  }, [transactions]);

  // Summary stats - CURRENT MONTH
  const currentMonthStart = startOfMonth(new Date());
  const currentMonthEnd = endOfMonth(new Date());
  
  const currentMonthTransactions = transactions.filter((txn: any) => {
    const txnDate = new Date(txn.date);
    return txnDate >= currentMonthStart && txnDate <= currentMonthEnd;
  });
  
  const totalIncome = currentMonthTransactions.filter((t: any) => t.type === 'income').reduce((sum: number, t: any) => sum + parseFloat(t.amount), 0);
  const totalExpenses = currentMonthTransactions.filter((t: any) => t.type === 'expense').reduce((sum: number, t: any) => sum + parseFloat(t.amount), 0);
  const totalSavings = savings.reduce((sum: number, s: any) => sum + parseFloat(s.currentAmount || 0), 0);
  const netSavings = totalIncome - totalExpenses;
  
  // All-time totals
  const allTimeIncome = transactions.filter((t: any) => t.type === 'income').reduce((sum: number, t: any) => sum + parseFloat(t.amount), 0);
  const allTimeExpenses = transactions.filter((t: any) => t.type === 'expense').reduce((sum: number, t: any) => sum + parseFloat(t.amount), 0);
  const allTimeNetSavings = allTimeIncome - allTimeExpenses;

  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <div className="flex-1 md:ml-64">
        <div className="p-8">
          <div className="mb-8 animate-slide-in-up">
            <h1 className="text-4xl font-bold gradient-text">Financial Reports</h1>
            <p className="text-gray-400 mt-2">Analyze your financial patterns and trends</p>
          </div>

          {/* Current Month Summary Cards */}
          <div className="mb-6 animate-slide-in-up stagger-1">
            <h2 className="text-xl font-semibold text-purple-300 mb-4 flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              Current Month ({format(new Date(), 'MMMM yyyy')})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="glass rounded-2xl p-6 border border-green-500/20 hover:border-green-500/40 transition-all">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="bg-gradient-to-br from-green-600 to-emerald-600 p-2 rounded-lg animate-pulse-glow">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-green-300 font-medium text-sm">Income (This Month)</span>
                </div>
                <h3 className="text-2xl font-bold gradient-text">₹{totalIncome.toLocaleString('en-IN')}</h3>
              </div>

              <div className="glass rounded-2xl p-6 border border-red-500/20 hover:border-red-500/40 transition-all">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="bg-gradient-to-br from-red-600 to-rose-600 p-2 rounded-lg animate-pulse-glow">
                    <TrendingDown className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-red-300 font-medium text-sm">Expenses (This Month)</span>
                </div>
                <h3 className="text-2xl font-bold text-red-400">₹{totalExpenses.toLocaleString('en-IN')}</h3>
              </div>

              <div className="glass rounded-2xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2 rounded-lg animate-pulse-glow">
                    <DollarSign className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-blue-300 font-medium text-sm">Net Savings (This Month)</span>
                </div>
                <h3 className={`text-2xl font-bold ${netSavings >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  ₹{netSavings.toLocaleString('en-IN')}
                </h3>
              </div>

              <div className="glass rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-2 rounded-lg animate-pulse-glow">
                    <Calendar className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-purple-300 font-medium text-sm">Savings Goals</span>
                </div>
                <h3 className="text-2xl font-bold gradient-text">₹{totalSavings.toLocaleString('en-IN')}</h3>
              </div>
            </div>
          </div>

          {/* All-Time Summary Cards */}
          <div className="mb-8 animate-slide-in-up stagger-2">
            <h2 className="text-xl font-semibold text-blue-300 mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              All-Time Summary
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass rounded-2xl p-6 border border-green-500/30 hover:border-green-500/50 transition-all">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="bg-gradient-to-br from-green-600 to-emerald-600 p-2 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-green-300 font-medium text-sm">Total Income (All Time)</span>
                </div>
                <h3 className="text-3xl font-bold gradient-text">₹{allTimeIncome.toLocaleString('en-IN')}</h3>
              </div>

              <div className="glass rounded-2xl p-6 border border-red-500/30 hover:border-red-500/50 transition-all">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="bg-gradient-to-br from-red-600 to-rose-600 p-2 rounded-lg">
                    <TrendingDown className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-red-300 font-medium text-sm">Total Expenses (All Time)</span>
                </div>
                <h3 className="text-3xl font-bold text-red-400">₹{allTimeExpenses.toLocaleString('en-IN')}</h3>
              </div>

              <div className="glass rounded-2xl p-6 border border-blue-500/30 hover:border-blue-500/50 transition-all">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2 rounded-lg">
                    <DollarSign className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-blue-300 font-medium text-sm">Net Savings (All Time)</span>
                </div>
                <h3 className={`text-3xl font-bold ${allTimeNetSavings >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  ₹{allTimeNetSavings.toLocaleString('en-IN')}
                </h3>
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Income vs Expenses Trend */}
            <div className="glass rounded-2xl p-6 border border-purple-500/20 animate-scale-in stagger-3">
              <h3 className="text-lg font-semibold text-white mb-4">Income vs Expenses (Last 6 Months)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" />
                  <XAxis dataKey="month" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip 
                    formatter={(value: any) => `₹${value.toLocaleString('en-IN')}`}
                    contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #6366f1', borderRadius: '8px' }}
                    labelStyle={{ color: '#e5e7eb' }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2} name="Income" />
                  <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} name="Expenses" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Category-wise Expenses */}
            <div className="glass rounded-2xl p-6 border border-purple-500/20 animate-scale-in stagger-4">
              <h3 className="text-lg font-semibold text-white mb-4">Expense Distribution by Category</h3>
              {categoryData.length > 0 ? (
                <ResponsiveContainer width="100%" height={350}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={true}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      stroke="#1e293b"
                      strokeWidth={2}
                    >
                      {categoryData.map((entry, index) => (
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
                <div className="flex items-center justify-center h-[350px] text-gray-400">
                  No expense data available
                </div>
              )}
            </div>
          </div>

          {/* Monthly Savings Bar Chart */}
          <div className="glass rounded-2xl p-6 border border-purple-500/20 animate-scale-in stagger-5">
            <h3 className="text-lg font-semibold text-white mb-4">Monthly Savings Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  formatter={(value: any) => `₹${value.toLocaleString('en-IN')}`}
                  contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #6366f1', borderRadius: '8px' }}
                  labelStyle={{ color: '#e5e7eb' }}
                />
                <Legend />
                <Bar dataKey="savings" fill="#8b5cf6" name="Savings" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
