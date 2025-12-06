'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/context/AuthContext';
import { Sparkles, User, Mail, Lock } from 'lucide-react';

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validation
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    const result = await signup(formData.name, formData.email, formData.password);
    
    if (result.success) {
      router.push('/dashboard');
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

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
            <h1 className="text-3xl font-bold text-groww-dark mb-3">Create Account</h1>
            <p className="text-groww-gray">Start your financial journey today.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-groww-dark mb-2">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl text-groww-dark placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-groww-green/20 focus:border-groww-green transition-all bg-gray-50 hover:bg-white"
                  placeholder="Enter your full name"
                />
              </div>
            </div>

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
                  placeholder="Create a password (min. 6 characters)"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-groww-dark mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl text-groww-dark placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-groww-green/20 focus:border-groww-green transition-all bg-gray-50 hover:bg-white"
                  placeholder="Confirm your password"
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
                'Create Account'
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-groww-gray">
              Already have an account?{' '}
              <Link href="/login" className="text-groww-green font-semibold hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Image/Pattern */}
      <div className="hidden lg:block lg:w-1/2 bg-groww-light relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1553729459-efe14ef6055d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-groww-green/5 to-groww-blue/5"></div>
        
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="max-w-lg text-center space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-2xl shadow-groww-green/10 transform -rotate-3 hover:rotate-0 transition-all duration-500">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-groww-light rounded-full flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-groww-green" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-groww-dark">Investment Growth</p>
                    <p className="text-xs text-groww-gray">Yearly Return</p>
                  </div>
                </div>
                <span className="text-groww-green font-bold">+18.5%</span>
              </div>
              <div className="flex items-end space-x-2 h-24">
                <div className="w-1/5 bg-groww-light rounded-t-lg h-[40%]"></div>
                <div className="w-1/5 bg-groww-light rounded-t-lg h-[60%]"></div>
                <div className="w-1/5 bg-groww-light rounded-t-lg h-[50%]"></div>
                <div className="w-1/5 bg-groww-light rounded-t-lg h-[80%]"></div>
                <div className="w-1/5 bg-groww-green rounded-t-lg h-[100%]"></div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-groww-dark">
                Invest in your future today
              </h2>
              <p className="text-groww-gray text-lg">
                Create an account and start your journey towards financial freedom with Bachat Buddy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
