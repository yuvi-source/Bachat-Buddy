'use client'

import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react'
import { useAuth } from './AuthContext'

interface Transaction {
  id: string
  type: 'income' | 'expense'
  description: string
  amount: string | number
  category: string
  date: string
  notes?: string
  userId?: string
}

interface Budget {
  id: string
  category: string
  amount: string | number
  period: string
  spent?: number
  userId?: string
}

interface Saving {
  id: string
  name: string
  targetAmount: string | number
  currentAmount: string | number
  targetDate: string
  description?: string
  userId?: string
}

interface DataContextType {
  transactions: Transaction[]
  budgets: Budget[]
  savings: Saving[]
  addTransaction: (transaction: Omit<Transaction, 'id' | 'userId'>) => Promise<void>
  updateTransaction: (id: string, updates: Partial<Transaction>) => Promise<void>
  deleteTransaction: (id: string) => Promise<void>
  addBudget: (budget: Omit<Budget, 'id' | 'userId'>) => Promise<void>
  updateBudget: (id: string, updates: Partial<Budget>) => Promise<void>
  deleteBudget: (id: string) => Promise<void>
  addSaving: (saving: Omit<Saving, 'id' | 'userId'>) => Promise<void>
  updateSaving: (id: string, updates: Partial<Saving>) => Promise<void>
  deleteSaving: (id: string) => Promise<void>
  addToSaving: (id: string, amount: number) => Promise<void>
}

const DataContext = createContext<DataContextType | undefined>(undefined)

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth()
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [budgets, setBudgets] = useState<Budget[]>([])
  const [savings, setSavings] = useState<Saving[]>([])

  useEffect(() => {
    if (user) {
      loadUserData()
    } else {
      setTransactions([])
      setBudgets([])
      setSavings([])
    }
  }, [user])

  const loadUserData = async () => {
    if (!user) return

    try {
      const [txnRes, budgetRes, savingRes] = await Promise.all([
        fetch('/api/transactions'),
        fetch('/api/budgets'),
        fetch('/api/savings')
      ]);

      if (txnRes.ok) {
        const data = await txnRes.json();
        setTransactions(data);
      }
      
      if (budgetRes.ok) {
        const data = await budgetRes.json();
        setBudgets(data);
      }

      if (savingRes.ok) {
        const data = await savingRes.json();
        setSavings(data);
      }

    } catch (error) {
      console.error('Error loading data:', error)
    }
  }

  const addTransaction = async (transaction: Omit<Transaction, 'id' | 'userId'>) => {
    if (!user) return

    try {
      const res = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transaction),
      });

      if (res.ok) {
        const newTransaction = await res.json();
        setTransactions(prev => [newTransaction, ...prev]);
      }
    } catch (error) {
      console.error('Error adding transaction:', error);
    }
  }

  const updateTransaction = async (id: string, updates: Partial<Transaction>) => {
    try {
      const res = await fetch(`/api/transactions/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });

      if (res.ok) {
        const updatedTransaction = await res.json();
        setTransactions(prev => prev.map(t => t.id === id ? updatedTransaction : t));
      }
    } catch (error) {
      console.error('Error updating transaction:', error);
    }
  }

  const deleteTransaction = async (id: string) => {
    try {
      const res = await fetch(`/api/transactions/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        setTransactions(prev => prev.filter(t => t.id !== id));
      }
    } catch (error) {
      console.error('Error deleting transaction:', error);
    }
  }

  const addBudget = async (budget: Omit<Budget, 'id' | 'userId'>) => {
    if (!user) return

    try {
      const res = await fetch('/api/budgets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(budget),
      });

      if (res.ok) {
        const newBudget = await res.json();
        setBudgets(prev => [...prev, newBudget]);
      }
    } catch (error) {
      console.error('Error adding budget:', error);
    }
  }

  const updateBudget = async (id: string, updates: Partial<Budget>) => {
    try {
      const res = await fetch(`/api/budgets/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });

      if (res.ok) {
        const updatedBudget = await res.json();
        setBudgets(prev => prev.map(b => b.id === id ? updatedBudget : b));
      }
    } catch (error) {
      console.error('Error updating budget:', error);
    }
  }

  const deleteBudget = async (id: string) => {
    try {
      const res = await fetch(`/api/budgets/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        setBudgets(prev => prev.filter(b => b.id !== id));
      }
    } catch (error) {
      console.error('Error deleting budget:', error);
    }
  }

  const addSaving = async (saving: Omit<Saving, 'id' | 'userId'>) => {
    if (!user) return

    try {
      const res = await fetch('/api/savings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(saving),
      });

      if (res.ok) {
        const newSaving = await res.json();
        setSavings(prev => [...prev, newSaving]);
      }
    } catch (error) {
      console.error('Error adding saving:', error);
    }
  }

  const updateSaving = async (id: string, updates: Partial<Saving>) => {
    try {
      const res = await fetch(`/api/savings/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });

      if (res.ok) {
        const updatedSaving = await res.json();
        setSavings(prev => prev.map(s => s.id === id ? updatedSaving : s));
      }
    } catch (error) {
      console.error('Error updating saving:', error);
    }
  }

  const deleteSaving = async (id: string) => {
    try {
      const res = await fetch(`/api/savings/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        setSavings(prev => prev.filter(s => s.id !== id));
      }
    } catch (error) {
      console.error('Error deleting saving:', error);
    }
  }

  const addToSaving = async (id: string, amount: number) => {
    const saving = savings.find(s => s.id === id);
    if (!saving) return;

    const currentAmount = Number(saving.currentAmount) || 0;
    const newAmount = currentAmount + amount;

    await updateSaving(id, { currentAmount: newAmount });
  }

  return (
    <DataContext.Provider
      value={{
        transactions,
        budgets,
        savings,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        addBudget,
        updateBudget,
        deleteBudget,
        addSaving,
        updateSaving,
        deleteSaving,
        addToSaving
      }}
    >
      {children}
    </DataContext.Provider>
  )
}
