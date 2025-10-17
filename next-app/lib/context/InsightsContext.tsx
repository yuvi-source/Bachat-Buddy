'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useData } from './DataContext'
import { useAuth } from './AuthContext'
import {
  detectRecurringExpenses,
  getUpcomingFestivals,
  calculateSafeToSpend,
  analyzeIncomeTrends,
  generateMilestones,
  generateCompassionateMessages,
  calculateEventSavingGoal,
  getLearningModules,
  RecurringExpense,
  Festival,
  IncomeTrend,
  Milestone,
  LearningModule
} from '../utils/ai-helpers'

export interface CustomEvent {
  id: string
  name: string
  date: Date
  targetAmount: number
  savedAmount: number
  weeklyGoal: number
  createdDate: Date
}

interface InsightsContextType {
  recurringExpenses: RecurringExpense[]
  upcomingFestivals: Festival[]
  customEvents: CustomEvent[]
  addCustomEvent: (name: string, date: Date, targetAmount: number) => void
  updateEventProgress: (eventId: string, amount: number) => void
  deleteCustomEvent: (eventId: string) => void
  safeToSpend: {
    amount: number
    breakdown: {
      income: number
      essentials: number
      savings: number
      events: number
    }
  }
  incomeTrends: IncomeTrend[]
  milestones: Milestone[]
  dismissMilestone: (milestoneId: string) => void
  celebrateMilestone: (milestoneId: string) => void
  dismissedMilestones: string[]
  compassionateMessage: string
  compassionateMessages: string[]
  dismissMessage: () => void
  learningModules: LearningModule[]
  completeModule: (moduleId: string) => void
  completedModules: string[]
  markModuleComplete: (moduleId: string) => void
}

const InsightsContext = createContext<InsightsContextType | undefined>(undefined)

export const useInsights = () => {
  const context = useContext(InsightsContext)
  if (!context) {
    throw new Error('useInsights must be used within an InsightsProvider')
  }
  return context
}

export const InsightsProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth()
  const { transactions, budgets, savings } = useData()
  
  const [recurringExpenses, setRecurringExpenses] = useState<RecurringExpense[]>([])
  const [upcomingFestivals, setUpcomingFestivals] = useState<Festival[]>([])
  const [customEvents, setCustomEvents] = useState<CustomEvent[]>([])
  const [safeToSpend, setSafeToSpend] = useState({ amount: 0, breakdown: { income: 0, essentials: 0, savings: 0, events: 0 } })
  const [incomeTrends, setIncomeTrends] = useState<IncomeTrend[]>([])
  const [milestones, setMilestones] = useState<Milestone[]>([])
  const [compassionateMessage, setCompassionateMessage] = useState('')
  const [compassionateMessages, setCompassionateMessages] = useState<string[]>([])
  const [learningModules, setLearningModules] = useState<LearningModule[]>([])
  const [dismissedMilestones, setDismissedMilestones] = useState<string[]>([])
  const [completedModules, setCompletedModules] = useState<string[]>([])

  useEffect(() => {
    if (user) {
      loadCustomEvents()
      loadUserSettings()
    }
  }, [user])

  useEffect(() => {
    if (transactions.length > 0) {
      updateInsights()
    }
  }, [transactions, budgets, savings, customEvents])

  const loadCustomEvents = () => {
    if (!user) return
    const stored = localStorage.getItem(`customEvents_${user.id}`)
    if (stored) {
      const events = JSON.parse(stored).map((e: any) => ({
        ...e,
        date: new Date(e.date),
        createdDate: new Date(e.createdDate)
      }))
      setCustomEvents(events)
    }
  }

  const loadUserSettings = () => {
    if (!user) return
    const dismissed = localStorage.getItem(`dismissedMilestones_${user.id}`)
    if (dismissed) setDismissedMilestones(JSON.parse(dismissed))
    
    const completed = localStorage.getItem(`completedModules_${user.id}`)
    if (completed) setCompletedModules(JSON.parse(completed))
  }

  const updateInsights = () => {
    // Convert transactions to proper number format for AI helpers
    const numericTransactions = transactions.map(t => ({
      ...t,
      amount: Number(t.amount)
    }))
    
    setRecurringExpenses(detectRecurringExpenses(numericTransactions as any))
    setUpcomingFestivals(getUpcomingFestivals())
    
    // Calculate safe to spend with DIRECT calculation
    // Step 1: Calculate total income
    const totalIncome = numericTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)
    
    // Step 2: Calculate total expenses (all expenses are "essentials")
    const totalExpenses = numericTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)
    
    // Step 3: Calculate remaining savings goals (target - current)
    const remainingSavingsGoals = savings.reduce((sum, s) => {
      const remaining = Number(s.targetAmount) - Number(s.currentAmount)
      return sum + Math.max(0, remaining)
    }, 0)
    
    // Step 4: Calculate remaining custom events
    const eventsTotal = customEvents.reduce((sum, e) => {
      const remaining = e.targetAmount - e.savedAmount
      return sum + Math.max(0, remaining)
    }, 0)
    
    // Step 5: Calculate available to spend
    // Formula: Income - Expenses - Goals - Events
    const availableToSpend = totalIncome - totalExpenses - remainingSavingsGoals - eventsTotal
    
    // Debug logging (remove after testing)
    console.log('Safe-to-Spend Calculation:', {
      totalIncome,
      totalExpenses,
      remainingSavingsGoals,
      eventsTotal,
      availableToSpend: Math.max(0, availableToSpend)
    })
    
    setSafeToSpend({
      amount: Math.max(0, availableToSpend),
      breakdown: {
        income: totalIncome,
        essentials: totalExpenses,
        savings: remainingSavingsGoals,
        events: eventsTotal
      }
    })
    
    const trends: any = analyzeIncomeTrends(numericTransactions as any)
    setIncomeTrends(Array.isArray(trends) ? trends : [trends])
    
    // Calculate milestones with correct parameters: transactions, totalSavings (number), daysActive (number)
    const totalSavingsAmount = savings.reduce((sum, s) => sum + Number(s.currentAmount), 0)
    // Estimate account age based on oldest transaction or default to 1 day
    const oldestTransaction = numericTransactions.length > 0 
      ? Math.min(...numericTransactions.map(t => new Date(t.date).getTime()))
      : new Date().getTime()
    const daysActive = Math.max(1, Math.floor((new Date().getTime() - oldestTransaction) / (1000 * 60 * 60 * 24)))
    
    const allMilestones = generateMilestones(numericTransactions as any, totalSavingsAmount, daysActive)
    setMilestones(allMilestones.filter(m => !dismissedMilestones.includes(m.id)))
    
    const messages: any = generateCompassionateMessages(numericTransactions as any, budgets as any, savings as any)
    setCompassionateMessage(messages[0] || '')
    setCompassionateMessages(Array.isArray(messages) ? messages : [messages].filter(Boolean))
    
    const allModules = getLearningModules()
    setLearningModules(allModules.map(m => ({
      ...m,
      completed: completedModules.includes(m.id)
    })))
  }

  const addCustomEvent = (name: string, date: Date, targetAmount: number) => {
    if (!user) return

    const goalResult: any = calculateEventSavingGoal(targetAmount, date)
    const newEvent: CustomEvent = {
      id: Date.now().toString(),
      name,
      date,
      targetAmount,
      savedAmount: 0,
      weeklyGoal: goalResult.weeklyAmount || 0,
      createdDate: new Date()
    }

    const updated = [...customEvents, newEvent]
    setCustomEvents(updated)
    localStorage.setItem(`customEvents_${user.id}`, JSON.stringify(updated))
  }

  const updateEventProgress = (eventId: string, amount: number) => {
    if (!user) return

    const updated = customEvents.map(e => 
      e.id === eventId ? { ...e, savedAmount: e.savedAmount + amount } : e
    )
    setCustomEvents(updated)
    localStorage.setItem(`customEvents_${user.id}`, JSON.stringify(updated))
  }

  const deleteCustomEvent = (eventId: string) => {
    if (!user) return

    const updated = customEvents.filter(e => e.id !== eventId)
    setCustomEvents(updated)
    localStorage.setItem(`customEvents_${user.id}`, JSON.stringify(updated))
  }

  const dismissMilestone = (milestoneId: string) => {
    if (!user) return

    const updated = [...dismissedMilestones, milestoneId]
    setDismissedMilestones(updated)
    localStorage.setItem(`dismissedMilestones_${user.id}`, JSON.stringify(updated))
    setMilestones(milestones.filter(m => m.id !== milestoneId))
  }

  const celebrateMilestone = (milestoneId: string) => {
    // Just dismiss it after celebration
    dismissMilestone(milestoneId)
  }

  const dismissMessage = () => {
    setCompassionateMessage('')
  }

  const completeModule = (moduleId: string) => {
    if (!user) return

    const updated = [...completedModules, moduleId]
    setCompletedModules(updated)
    localStorage.setItem(`completedModules_${user.id}`, JSON.stringify(updated))
    
    setLearningModules(learningModules.map(m => 
      m.id === moduleId ? { ...m, completed: true } : m
    ))
  }

  const markModuleComplete = (moduleId: string) => {
    completeModule(moduleId)
  }

  return (
    <InsightsContext.Provider
      value={{
        recurringExpenses,
        upcomingFestivals,
        customEvents,
        addCustomEvent,
        updateEventProgress,
        deleteCustomEvent,
        safeToSpend,
        incomeTrends,
        milestones,
        dismissMilestone,
        celebrateMilestone,
        dismissedMilestones,
        compassionateMessage,
        compassionateMessages,
        dismissMessage,
        learningModules,
        completeModule,
        completedModules,
        markModuleComplete
      }}
    >
      {children}
    </InsightsContext.Provider>
  )
}
