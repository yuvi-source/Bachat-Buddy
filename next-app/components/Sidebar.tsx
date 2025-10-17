'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from '@/lib/context/AuthContext'
import {
  LayoutDashboard,
  CreditCard,
  Wallet,
  TrendingUp,
  PiggyBank,
  BarChart3,
  User,
  LogOut,
  Menu,
  X,
  Sparkles,
  Brain
} from 'lucide-react'

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const menuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/insights', icon: Brain, label: 'Goals & Dreams', highlight: true },
    { path: '/expenses', icon: CreditCard, label: 'Expenses' },
    { path: '/income', icon: Wallet, label: 'Income' },
    { path: '/budget', icon: TrendingUp, label: 'Budget' },
    { path: '/savings', icon: PiggyBank, label: 'Savings' },
    { path: '/reports', icon: BarChart3, label: 'Reports' },
    { path: '/profile', icon: User, label: 'Profile' }
  ]

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 lg:hidden glass p-2 rounded-lg shadow-lg border border-purple-500/30 hover:border-purple-500/60 transition-all"
      >
        <Menu className="w-6 h-6 text-purple-300" />
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 glass border-r border-purple-500/20 flex flex-col z-40 transform transition-all duration-500 ease-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 animate-slide-in-left`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-purple-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 animate-scale-in">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center animate-pulse-glow">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold gradient-text">
                BachatBuddy
              </h1>
            </div>
            <button onClick={toggleSidebar} className="lg:hidden text-gray-400 hover:text-purple-400 transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item, index) => {
            const Icon = item.icon
            const isActive = pathname === item.path

            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 relative group animate-fade-in stagger-${index + 1} ${
                  isActive
                    ? item.highlight
                      ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white shadow-lg shadow-purple-500/50 animate-gradient-shift'
                      : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30'
                    : item.highlight
                    ? 'text-purple-300 hover:bg-purple-900/30 font-semibold hover:shadow-lg hover:shadow-purple-500/20'
                    : 'text-gray-300 hover:bg-gray-800/50 hover:text-purple-300'
                }`}
              >
                <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${isActive ? 'animate-float' : ''}`} />
                <span className="font-medium">{item.label}</span>
                {!isActive && (
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-purple-600/0 via-pink-600/0 to-purple-600/0 group-hover:from-purple-600/10 group-hover:via-pink-600/10 group-hover:to-purple-600/10 transition-all duration-300"></div>
                )}
              </Link>
            )
          })}
        </nav>

        {/* User Info & Logout */}
        <div className="p-4 border-t border-purple-500/20">
          <div className="flex items-center gap-3 px-4 py-3 mb-2 glass-light rounded-lg animate-scale-in">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-semibold shadow-lg shadow-purple-500/30">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-100 truncate">
                {user?.name || 'User'}
              </p>
              <p className="text-xs text-gray-400 truncate">{user?.email || ''}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-900/30 hover:text-red-300 rounded-lg transition-all duration-300 group"
          >
            <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-30 lg:hidden animate-fade-in"
          onClick={toggleSidebar}
        ></div>
      )}
    </>
  )
}
