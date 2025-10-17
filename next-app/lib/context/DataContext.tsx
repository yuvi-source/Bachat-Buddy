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

  const loadUserData = () => {
    if (!user) return

    try {
      const txnData = localStorage.getItem(`transactions_${user.id}`)
      if (txnData) {
        setTransactions(JSON.parse(txnData))
      } else {
        // Generate sample data for new users
        generateSampleData()
      }

      const budgetData = localStorage.getItem(`budgets_${user.id}`)
      if (budgetData) {
        setBudgets(JSON.parse(budgetData))
      } else {
        generateSampleBudgets()
      }

      const savingsData = localStorage.getItem(`savings_${user.id}`)
      if (savingsData) {
        setSavings(JSON.parse(savingsData))
      } else {
        generateSampleSavings()
      }
    } catch (error) {
      console.error('Error loading data:', error)
    }
  }

  const generateSampleData = () => {
    const today = new Date()
    const sampleTransactions: Transaction[] = [
      {
        id: '1',
        type: 'income',
        description: 'Monthly Salary',
        amount: 50000,
        category: 'Salary',
        date: new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split('T')[0],
        userId: user?.id
      },
      {
        id: '2',
        type: 'expense',
        description: 'Grocery Shopping',
        amount: 3500,
        category: 'Groceries',
        date: new Date(today.getFullYear(), today.getMonth(), 5).toISOString().split('T')[0],
        userId: user?.id
      },
      {
        id: '3',
        type: 'expense',
        description: 'Electricity Bill',
        amount: 1200,
        category: 'Utilities',
        date: new Date(today.getFullYear(), today.getMonth(), 10).toISOString().split('T')[0],
        userId: user?.id
      },
      {
        id: '4',
        type: 'expense',
        description: 'Internet Bill',
        amount: 800,
        category: 'Utilities',
        date: new Date(today.getFullYear(), today.getMonth(), 8).toISOString().split('T')[0],
        userId: user?.id
      },
      {
        id: '5',
        type: 'income',
        description: 'Freelance Project',
        amount: 15000,
        category: 'Freelance',
        date: new Date(today.getFullYear(), today.getMonth(), 15).toISOString().split('T')[0],
        userId: user?.id
      }
    ]
    
    setTransactions(sampleTransactions)
    if (user) {
      localStorage.setItem(`transactions_${user.id}`, JSON.stringify(sampleTransactions))
    }
  }

  const generateSampleBudgets = () => {
    const sampleBudgets: Budget[] = [
      {
        id: '1',
        category: 'Groceries',
        amount: 8000,
        period: 'monthly',
        spent: 3500,
        userId: user?.id
      },
      {
        id: '2',
        category: 'Utilities',
        amount: 3000,
        period: 'monthly',
        spent: 2000,
        userId: user?.id
      },
      {
        id: '3',
        category: 'Entertainment',
        amount: 5000,
        period: 'monthly',
        spent: 0,
        userId: user?.id
      }
    ]
    
    setBudgets(sampleBudgets)
    if (user) {
      localStorage.setItem(`budgets_${user.id}`, JSON.stringify(sampleBudgets))
    }
  }

  const generateSampleSavings = () => {
    const sampleSavings: Saving[] = [
      {
        id: '1',
        name: 'Emergency Fund',
        targetAmount: 100000,
        currentAmount: 25000,
        targetDate: new Date(new Date().getFullYear() + 1, 11, 31).toISOString().split('T')[0],
        description: 'Build emergency fund',
        userId: user?.id
      },
      {
        id: '2',
        name: 'Vacation',
        targetAmount: 50000,
        currentAmount: 10000,
        targetDate: new Date(new Date().getFullYear(), 11, 31).toISOString().split('T')[0],
        description: 'Family vacation to Goa',
        userId: user?.id
      }
    ]
    
    setSavings(sampleSavings)
    if (user) {
      localStorage.setItem(`savings_${user.id}`, JSON.stringify(sampleSavings))
    }
  }

  const addTransaction = async (transaction: Omit<Transaction, 'id' | 'userId'>) => {
    if (!user) return

    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
      userId: user.id
    }

    const updated = [newTransaction, ...transactions]
    setTransactions(updated)
    localStorage.setItem(`transactions_${user.id}`, JSON.stringify(updated))
  }

  const updateTransaction = async (id: string, updates: Partial<Transaction>) => {
    const updated = transactions.map(t => t.id === id ? { ...t, ...updates } : t)
    setTransactions(updated)
    if (user) localStorage.setItem(`transactions_${user.id}`, JSON.stringify(updated))
  }

  const deleteTransaction = async (id: string) => {
    const updated = transactions.filter(t => t.id !== id)
    setTransactions(updated)
    if (user) localStorage.setItem(`transactions_${user.id}`, JSON.stringify(updated))
  }

  const addBudget = async (budget: Omit<Budget, 'id' | 'userId'>) => {
    if (!user) return

    const newBudget: Budget = {
      ...budget,
      id: Date.now().toString(),
      userId: user.id,
      spent: 0
    }

    const updated = [...budgets, newBudget]
    setBudgets(updated)
    localStorage.setItem(`budgets_${user.id}`, JSON.stringify(updated))
  }

  const updateBudget = async (id: string, updates: Partial<Budget>) => {
    const updated = budgets.map(b => b.id === id ? { ...b, ...updates } : b)
    setBudgets(updated)
    if (user) localStorage.setItem(`budgets_${user.id}`, JSON.stringify(updated))
  }

  const deleteBudget = async (id: string) => {
    const updated = budgets.filter(b => b.id !== id)
    setBudgets(updated)
    if (user) localStorage.setItem(`budgets_${user.id}`, JSON.stringify(updated))
  }

  const addSaving = async (saving: Omit<Saving, 'id' | 'userId'>) => {
    if (!user) return

    const newSaving: Saving = {
      ...saving,
      id: Date.now().toString(),
      userId: user.id,
      currentAmount: 0
    }

    const updated = [...savings, newSaving]
    setSavings(updated)
    localStorage.setItem(`savings_${user.id}`, JSON.stringify(updated))
  }

  const updateSaving = async (id: string, updates: Partial<Saving>) => {
    const updated = savings.map(s => s.id === id ? { ...s, ...updates } : s)
    setSavings(updated)
    if (user) localStorage.setItem(`savings_${user.id}`, JSON.stringify(updated))
  }

  const deleteSaving = async (id: string) => {
    const updated = savings.filter(s => s.id !== id)
    setSavings(updated)
    if (user) localStorage.setItem(`savings_${user.id}`, JSON.stringify(updated))
  }

  const addToSaving = async (id: string, amount: number) => {
    const updated = savings.map(s => {
      if (s.id === id) {
        const currentAmount = Number(s.currentAmount) || 0
        return { ...s, currentAmount: currentAmount + amount }
      }
      return s
    })
    setSavings(updated)
    if (user) localStorage.setItem(`savings_${user.id}`, JSON.stringify(updated))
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
