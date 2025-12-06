'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/context/AuthContext'
import { Sparkles, Mail, Lock, ArrowLeft } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const { login, user } = useAuth()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // If user is already logged in, redirect to dashboard
  useEffect(() => {
    if (user) {
      console.log('👤 User already logged in, redirecting...')
      router.push('/dashboard')
    }
  }, [user, router])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (!formData.email || !formData.password) {
      setError('Please fill in all fields')
      setLoading(false)
      return
    }

    try {
      console.log('📧 Submitting login form...')
      const result = await login(formData.email, formData.password)
      console.log('📧 Login result:', result)
      
      if (result.success) {
        console.log('📧 Login successful! Redirecting...')
        // Use window.location for a hard redirect to ensure clean state
        window.location.href = '/dashboard'
      } else {
        console.error('📧 Login failed:', result.error)
        setError(result.error || 'Login failed')
        setLoading(false)
      }
    } catch (err: any) {
      console.error('📧 Login exception:', err)
      setError(err.message || 'An error occurred')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white flex relative overflow-hidden">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 sm:p-12 lg:p-24 relative z-10">
        <div className="max-w-md mx-auto w-full">
          {/* Logo */}
          <Link href="/" className="inline-flex items-center space-x-2 mb-12 group">
            <div className="bg-groww-green p-1.5 rounded-lg group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-groww-dark">Bachat Buddy</span>
          </Link>

          <div className="mb-10">
            <h1 className="text-3xl font-bold text-groww-dark mb-3">Welcome Back</h1>
            <p className="text-groww-gray">Enter your details to access your account.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-groww-dark mb-2">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl text-groww-dark placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-groww-green/20 focus:border-groww-green transition-all bg-gray-50 hover:bg-white"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-groww-dark mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl text-groww-dark placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-groww-green/20 focus:border-groww-green transition-all bg-gray-50 hover:bg-white"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {error && (
              <div className="bg-red-50 text-red-500 text-sm p-4 rounded-xl flex items-center animate-shake">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-groww-green text-white py-3.5 rounded-xl font-bold text-lg hover:bg-[#00B88A] transition-all shadow-lg shadow-groww-green/20 hover:shadow-groww-green/30 transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-groww-gray">
              Don't have an account?{' '}
              <Link href="/signup" className="text-groww-green font-semibold hover:underline">
                Sign up for free
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Image/Pattern */}
      <div className="hidden lg:block lg:w-1/2 bg-groww-light relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1951&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-groww-green/5 to-groww-blue/5"></div>
        
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="max-w-lg text-center space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-2xl shadow-groww-green/10 transform rotate-3 hover:rotate-0 transition-all duration-500">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-groww-light rounded-full flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-groww-green" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-groww-dark">Monthly Savings</p>
                    <p className="text-xs text-groww-gray">Target Achieved</p>
                  </div>
                </div>
                <span className="text-groww-green font-bold">+24%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-groww-green rounded-full"></div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-groww-dark">
                Smart financial decisions start here
              </h2>
              <p className="text-groww-gray text-lg">
                Join over 10,000+ users who are mastering their money with Bachat Buddy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
