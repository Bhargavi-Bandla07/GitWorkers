'use client'

import { createContext, useContext, useState, useRef, type ReactNode } from 'react'

export interface Notification {
  id: string
  title: string
  message: string
  time: string
  read: boolean
}

export interface Claim {
  id: string
  date: string
  eventType: string
  status: 'Approved' | 'Pending' | 'Rejected'
  amount: number
}

interface AppContextType {
  currentPlan: 'basic' | 'premium'
  setCurrentPlan: (plan: 'basic' | 'premium') => void
  earningsProtected: number
  setEarningsProtected: (amount: number) => void
  riskScore: 'Low' | 'Medium' | 'High'
  setRiskScore: (score: 'Low' | 'Medium' | 'High') => void
  notifications: Notification[]
  addNotification: (notification: Omit<Notification, 'id' | 'read'>) => void
  markNotificationRead: (id: string) => void
  claims: Claim[]
  addClaim: (claim: Omit<Claim, 'id'>) => void
  showDisruptionModal: boolean
  setShowDisruptionModal: (show: boolean) => void
  disruptionData: { type: string; amount: number } | null
  triggerDisruption: (type: string, amount: number) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const idCounter = useRef(0)
  const generateId = () => `${Date.now()}-${++idCounter.current}`
  
  const [currentPlan, setCurrentPlan] = useState<'basic' | 'premium'>('basic')
  const [earningsProtected, setEarningsProtected] = useState(12500)
  const [riskScore, setRiskScore] = useState<'Low' | 'Medium' | 'High'>('Low')
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 'notif-welcome',
      title: 'Welcome to GigShield',
      message: 'Your coverage is now active',
      time: '2 hours ago',
      read: false,
    },
    {
      id: 'notif-risk-analysis',
      title: 'AI Risk Analysis Complete',
      message: 'Your risk profile has been updated',
      time: '1 day ago',
      read: true,
    },
  ])
  const [claims, setClaims] = useState<Claim[]>([
    { id: 'claim-001', date: '2024-03-15', eventType: 'Rain', status: 'Approved', amount: 300 },
    { id: 'claim-002', date: '2024-03-10', eventType: 'Heat Wave', status: 'Approved', amount: 250 },
    { id: 'claim-003', date: '2024-03-05', eventType: 'Pollution', status: 'Approved', amount: 200 },
  ])
  const [showDisruptionModal, setShowDisruptionModal] = useState(false)
  const [disruptionData, setDisruptionData] = useState<{ type: string; amount: number } | null>(null)

  const addNotification = (notification: Omit<Notification, 'id' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: generateId(),
      read: false,
    }
    setNotifications((prev) => [newNotification, ...prev])
  }

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }

  const addClaim = (claim: Omit<Claim, 'id'>) => {
    const newClaim: Claim = {
      ...claim,
      id: generateId(),
    }
    setClaims((prev) => [newClaim, ...prev])
  }

  const triggerDisruption = (type: string, amount: number) => {
    setDisruptionData({ type, amount })
    setShowDisruptionModal(true)
    setEarningsProtected((prev) => prev + amount)
    
    // Add notifications with unique IDs
    setNotifications((prev) => [
      {
        id: generateId(),
        title: `${type} Detected`,
        message: `Claim automatically triggered`,
        time: 'Just now',
        read: false,
      },
      {
        id: generateId(),
        title: 'Payment Credited',
        message: `₹${amount} credited successfully`,
        time: 'Just now',
        read: false,
      },
      ...prev,
    ])
    
    // Add claim with unique ID
    setClaims((prev) => [
      {
        id: generateId(),
        date: new Date().toISOString().split('T')[0],
        eventType: type,
        status: 'Approved',
        amount,
      },
      ...prev,
    ])
  }

  return (
    <AppContext.Provider
      value={{
        currentPlan,
        setCurrentPlan,
        earningsProtected,
        setEarningsProtected,
        riskScore,
        setRiskScore,
        notifications,
        addNotification,
        markNotificationRead,
        claims,
        addClaim,
        showDisruptionModal,
        setShowDisruptionModal,
        disruptionData,
        triggerDisruption,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
