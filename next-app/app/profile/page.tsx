'use client';

import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { useAuth } from '@/lib/context/AuthContext';
import { User, Mail, Lock, Save, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const { user, updateProfile, logout } = useAuth();
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || ''
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!formData.name || !formData.email) {
      setError('Name and email are required');
      return;
    }

    updateProfile(formData);
    setMessage('Profile updated successfully!');
    setIsEditing(false);
    setTimeout(() => setMessage(''), 3000);
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (passwordData.newPassword.length < 6) {
      setError('New password must be at least 6 characters');
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError('New passwords do not match');
      return;
    }

    // In a real app, verify current password first
    setMessage('Password changed successfully!');
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setTimeout(() => setMessage(''), 3000);
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      router.push('/login');
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Sidebar />
      
      <div className="flex-1 md:ml-64">
        <div className="p-8">
          <div className="mb-8 animate-slide-in-up">
            <h1 className="text-4xl font-bold gradient-text">Profile Settings</h1>
            <p className="text-gray-300 mt-2">Manage your account information and preferences</p>
          </div>

          {/* Messages */}
          {message && (
            <div className="mb-6 bg-green-500/20 border border-green-500/30 text-green-300 px-4 py-3 rounded-lg backdrop-blur-xl animate-fade-in">
              {message}
            </div>
          )}
          {error && (
            <div className="mb-6 bg-red-500/20 border border-red-500/30 text-red-300 px-4 py-3 rounded-lg backdrop-blur-xl animate-fade-in">
              {error}
            </div>
          )}

          <div className="max-w-4xl">
            {/* Profile Information */}
            <div className="glass border border-white/10 rounded-2xl p-8 mb-6 shadow-2xl shadow-purple-500/20 hover:shadow-purple-500/30 transition-all duration-300 animate-scale-in">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  Profile Information
                </h2>
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-6 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg shadow-purple-500/50 hover:scale-105"
                  >
                    Edit Profile
                  </button>
                )}
              </div>

              {/* Avatar */}
              <div className="flex items-center space-x-6 mb-8 p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                  <div className="relative w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/50">
                    <span className="text-white text-4xl font-bold">
                      {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-1">{user?.name || 'User'}</h3>
                  <p className="text-gray-300 mb-2">{user?.email || 'user@example.com'}</p>
                  <div className="flex items-center space-x-2 text-sm">
                    <span className="px-3 py-1 bg-green-500/20 border border-green-500/30 text-green-300 rounded-full">
                      Active
                    </span>
                    <span className="text-gray-400">
                      Member since {new Date(user?.createdAt || Date.now()).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                </div>
              </div>

              <form onSubmit={handleProfileUpdate}>
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4 text-purple-400" />
                        <span>Full Name</span>
                      </div>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:opacity-60 text-white placeholder-gray-400 transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4 text-purple-400" />
                        <span>Email Address</span>
                      </div>
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:opacity-60 text-white placeholder-gray-400 transition-all"
                      required
                    />
                  </div>
                </div>

                {isEditing && (
                  <div className="flex items-center space-x-3 mt-8">
                    <button
                      type="button"
                      onClick={() => {
                        setIsEditing(false);
                        setFormData({
                          name: user?.name || '',
                          email: user?.email || ''
                        });
                      }}
                      className="flex-1 px-6 py-3 bg-white/10 border border-white/20 text-gray-300 rounded-lg font-semibold hover:bg-white/20 transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg shadow-purple-500/50 flex items-center justify-center space-x-2 hover:scale-105"
                    >
                      <Save className="w-5 h-5" />
                      <span>Save Changes</span>
                    </button>
                  </div>
                )}
              </form>
            </div>

            {/* Change Password */}
            <div className="glass border border-white/10 rounded-2xl p-8 mb-6 shadow-2xl shadow-purple-500/20 hover:shadow-purple-500/30 transition-all duration-300 animate-scale-in">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                  <Lock className="w-6 h-6 text-white" />
                </div>
                Change Password
              </h2>
              
              <form onSubmit={handlePasswordChange}>
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <div className="flex items-center space-x-2">
                        <Lock className="w-4 h-4 text-purple-400" />
                        <span>Current Password</span>
                      </div>
                    </label>
                    <input
                      type="password"
                      value={passwordData.currentPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400 transition-all"
                      placeholder="Enter current password"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <div className="flex items-center space-x-2">
                        <Lock className="w-4 h-4 text-purple-400" />
                        <span>New Password</span>
                      </div>
                    </label>
                    <input
                      type="password"
                      value={passwordData.newPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400 transition-all"
                      placeholder="Enter new password (min. 6 characters)"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <div className="flex items-center space-x-2">
                        <Lock className="w-4 h-4 text-purple-400" />
                        <span>Confirm New Password</span>
                      </div>
                    </label>
                    <input
                      type="password"
                      value={passwordData.confirmPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400 transition-all"
                      placeholder="Confirm new password"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-8 bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-600 transition-all shadow-lg shadow-blue-500/50 flex items-center justify-center space-x-2 hover:scale-105"
                >
                  <Lock className="w-5 h-5" />
                  <span>Update Password</span>
                </button>
              </form>
            </div>

            {/* Danger Zone */}
            <div className="glass border border-red-500/30 rounded-2xl p-8 shadow-2xl shadow-red-500/20 hover:shadow-red-500/30 transition-all duration-300 animate-scale-in">
              <h2 className="text-2xl font-bold text-red-400 mb-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-rose-500 rounded-lg flex items-center justify-center">
                  <LogOut className="w-6 h-6 text-white" />
                </div>
                Danger Zone
              </h2>
              <p className="text-gray-300 mb-6">
                Logout from your account. You'll need to sign in again to access your data.
              </p>
              <button
                onClick={handleLogout}
                className="bg-gradient-to-r from-red-500 to-rose-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-red-600 hover:to-rose-600 transition-all shadow-lg shadow-red-500/50 flex items-center space-x-2 hover:scale-105"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout from Account</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
