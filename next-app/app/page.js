'use client';

import Link from 'next/link';
import { Sparkles, TrendingUp, Target, Shield, Zap, BarChart3, PiggyBank, Lock, ChevronRight, Star, Wallet, TrendingDown, DollarSign, Check, Users, Award, ArrowRight, Play, Globe, Smartphone, Brain, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const [counter, setCounter] = useState({ users: 0, savings: 0, transactions: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Animated Counter Effect
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounter({
        users: Math.floor(10000 * progress),
        savings: Math.floor(50 * progress),
        transactions: Math.floor(1000000 * progress)
      });

      if (step >= steps) {
        clearInterval(timer);
        setCounter({ users: 10000, savings: 50, transactions: 1000000 });
      }
    }, increment);

    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      icon: TrendingUp,
      title: 'Smart Expense Tracking',
      description: 'Automatically categorize and track every rupee you spend with intelligent insights',
      color: 'from-green-500 to-emerald-500',
      stats: '10,000+ transactions tracked'
    },
    {
      icon: Target,
      title: 'Goal-Based Savings',
      description: 'Set financial goals and watch your progress with real-time visualizations',
      color: 'from-purple-500 to-pink-500',
      stats: '₹50L+ saved by users'
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Get detailed reports and AI-powered recommendations for better decisions',
      color: 'from-blue-500 to-indigo-500',
      stats: '99% accuracy rate'
    }
  ];

  const stats = [
    { label: 'Active Users', value: '10,000+', icon: Star, animatedValue: counter.users, suffix: '+' },
    { label: 'Money Saved', value: '₹50Cr+', icon: DollarSign, animatedValue: counter.savings, prefix: '₹', suffix: 'Cr+' },
    { label: 'Transactions', value: '1M+', icon: TrendingUp, animatedValue: counter.transactions, suffix: '+' },
    { label: 'Security', value: '100%', icon: Lock, animatedValue: 100, suffix: '%' }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Software Engineer, Bangalore',
      image: '👩‍💻',
      quote: 'BachatBuddy helped me save ₹5 lakhs in just 8 months! The AI insights are incredible.',
      rating: 5
    },
    {
      name: 'Rahul Mehta',
      role: 'Business Owner, Mumbai',
      image: '👨‍💼',
      quote: 'Finally, a finance app that understands Indian spending habits. Absolutely game-changing!',
      rating: 5
    },
    {
      name: 'Ananya Patel',
      role: 'Doctor, Delhi',
      image: '👩‍⚕️',
      quote: 'Simple, powerful, and beautiful. I recommended it to all my colleagues!',
      rating: 5
    }
  ];

  const howItWorks = [
    {
      step: '01',
      title: 'Create Your Account',
      description: 'Sign up in seconds with your email or Google account. No credit card required.',
      icon: Users
    },
    {
      step: '02',
      title: 'Add Your Expenses',
      description: 'Quickly log your daily expenses with smart categorization and insights.',
      icon: TrendingDown
    },
    {
      step: '03',
      title: 'Set Your Goals',
      description: 'Define your savings goals and watch your progress with visual trackers.',
      icon: Target
    },
    {
      step: '04',
      title: 'Achieve Financial Freedom',
      description: 'Get AI-powered recommendations and achieve your dreams faster.',
      icon: Award
    }
  ];

  const plans = [
    {
      name: 'Free Forever',
      price: '₹0',
      period: '/month',
      features: [
        'Unlimited expense tracking',
        'Basic budgeting tools',
        '5 savings goals',
        'Standard reports',
        'Mobile app access'
      ],
      cta: 'Start Free',
      popular: false
    },
    {
      name: 'Pro',
      price: '₹99',
      period: '/month',
      features: [
        'Everything in Free',
        'Unlimited savings goals',
        'AI-powered insights',
        'Advanced analytics',
        'Priority support',
        'Export data (CSV/PDF)',
        'Custom categories'
      ],
      cta: 'Start 14-Day Trial',
      popular: true
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="fixed inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzQ0M2I1YyIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20 pointer-events-none"></div>

      {/* Navigation */}
      <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-slate-900/95 backdrop-blur-xl shadow-2xl shadow-purple-500/10 border-b border-purple-500/20' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-purple-500 via-pink-500 to-purple-600 p-2.5 rounded-xl shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 transition-shadow">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <div>
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                  BachatBuddy
                </span>
                <p className="text-xs text-gray-400 font-medium">Rupee Wise, Future Bright</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/login"
                className="text-gray-300 hover:text-white font-medium transition-colors px-5 py-2.5 rounded-lg hover:bg-white/5"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-purple-600 hover:via-pink-600 hover:to-purple-700 transition-all shadow-lg shadow-purple-500/50 hover:shadow-xl hover:shadow-purple-500/70 hover:scale-105 transform flex items-center space-x-2"
              >
                <span>Get Started Free</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-purple-500/10 backdrop-blur-xl border border-purple-500/20 rounded-full px-5 py-2 text-sm">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-gray-300">Trusted by 10,000+ users across India</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight animate-slide-in-up">
              Your Money,
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient-shift">
                Perfectly Managed
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed animate-fade-in">
              Track expenses, set budgets, achieve savings goals, and gain financial freedom with India's most intuitive personal finance app powered by AI.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
              <Link
                href="/signup"
                className="group bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 text-white px-10 py-5 rounded-xl font-bold text-lg hover:from-purple-600 hover:via-pink-600 hover:to-purple-700 transition-all shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 hover:scale-105 transform flex items-center space-x-3"
              >
                <span>Start Free Today</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/login"
                className="group bg-white/5 backdrop-blur-xl border border-white/10 text-white px-10 py-5 rounded-xl font-bold text-lg hover:bg-white/10 transition-all flex items-center space-x-3"
              >
                <Shield className="w-5 h-5" />
                <span>Sign In</span>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center justify-center space-x-8 pt-8 text-sm text-gray-400 animate-fade-in">
              <div className="flex items-center space-x-2">
                <Check className="w-5 h-5 text-green-400" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center space-x-2">
                <Lock className="w-5 h-5 text-blue-400" />
                <span>Bank-level security</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="w-5 h-5 text-yellow-400" />
                <span>Setup in 2 minutes</span>
              </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
              <div className="w-6 h-10 border-2 border-white/30 rounded-full p-1">
                <div className="w-1.5 h-3 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full mx-auto animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Hero Image/Dashboard Preview */}
          <div className="relative max-w-6xl mx-auto mt-20 animate-scale-in">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-pink-500/30 blur-3xl animate-pulse"></div>
            <div className="relative bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-2xl p-2 shadow-2xl hover:shadow-purple-500/30 transition-all duration-500 group">
              <div className="absolute -top-4 -right-4 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg animate-bounce">
                ✨ Live Demo
              </div>
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl overflow-hidden">
                {/* Mock Dashboard Screenshot */}
                <div className="p-8">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl p-6 hover:scale-105 transition-transform cursor-pointer group/card">
                      <TrendingUp className="w-8 h-8 text-green-400 mb-3 group-hover/card:animate-bounce" />
                      <p className="text-gray-400 text-sm mb-1">Income</p>
                      <h3 className="text-2xl font-bold gradient-text">₹85,000</h3>
                      <p className="text-green-400 text-xs mt-1 flex items-center">
                        <ArrowRight className="w-3 h-3 mr-1" />
                        +12% this month
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-red-500/20 to-pink-500/20 border border-red-500/30 rounded-xl p-6 hover:scale-105 transition-transform cursor-pointer group/card">
                      <TrendingDown className="w-8 h-8 text-red-400 mb-3 group-hover/card:animate-bounce" />
                      <p className="text-gray-400 text-sm mb-1">Expenses</p>
                      <h3 className="text-2xl font-bold text-red-400">₹52,400</h3>
                      <p className="text-red-400 text-xs mt-1 flex items-center">
                        <ArrowRight className="w-3 h-3 mr-1" />
                        -8% vs last month
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-500/30 rounded-xl p-6 hover:scale-105 transition-transform cursor-pointer group/card">
                      <Wallet className="w-8 h-8 text-blue-400 mb-3 group-hover/card:animate-bounce" />
                      <p className="text-gray-400 text-sm mb-1">Balance</p>
                      <h3 className="text-2xl font-bold gradient-text-blue">₹32,600</h3>
                      <p className="text-green-400 text-xs mt-1 flex items-center">
                        <ArrowRight className="w-3 h-3 mr-1" />
                        Surplus
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl p-6 hover:scale-105 transition-transform cursor-pointer group/card">
                      <PiggyBank className="w-8 h-8 text-purple-400 mb-3 group-hover/card:animate-bounce" />
                      <p className="text-gray-400 text-sm mb-1">Savings</p>
                      <h3 className="text-2xl font-bold gradient-text">₹1,20,000</h3>
                      <p className="text-purple-400 text-xs mt-1 flex items-center">
                        <ArrowRight className="w-3 h-3 mr-1" />
                        3 goals active
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-800/50 border border-white/5 rounded-xl p-6 h-48 flex items-center justify-center relative overflow-hidden group/chart">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-purple-500/10 animate-shimmer"></div>
                    <div className="relative z-10 text-center">
                      <BarChart3 className="w-16 h-16 text-purple-400 mx-auto mb-3 animate-pulse" />
                      <p className="text-gray-400 text-sm">Interactive Charts & Analytics</p>
                      <p className="text-purple-400 text-xs mt-2">Real-time insights powered by AI</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Section - As Seen On */}
      <div className="relative py-12 px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-gradient-to-b from-transparent to-white/5">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-gray-400 text-sm mb-8 uppercase tracking-wider">Trusted Platform for Financial Management</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center opacity-60">
            <div className="flex items-center justify-center space-x-2 text-gray-400">
              <Shield className="w-8 h-8" />
              <div className="text-sm font-semibold">256-bit<br />Encryption</div>
            </div>
            <div className="flex items-center justify-center space-x-2 text-gray-400">
              <Globe className="w-8 h-8" />
              <div className="text-sm font-semibold">India's<br />Trusted</div>
            </div>
            <div className="flex items-center justify-center space-x-2 text-gray-400">
              <Award className="w-8 h-8" />
              <div className="text-sm font-semibold">Top Rated<br />Finance App</div>
            </div>
            <div className="flex items-center justify-center space-x-2 text-gray-400">
              <Users className="w-8 h-8" />
              <div className="text-sm font-semibold">10,000+<br />Happy Users</div>
            </div>
            <div className="flex items-center justify-center space-x-2 text-gray-400">
              <Clock className="w-8 h-8" />
              <div className="text-sm font-semibold">24/7<br />Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative py-20 px-4 sm:px-6 lg:px-8 border-y border-white/10 bg-white/5 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-3 group animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg shadow-purple-500/50 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <stat.icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white tabular-nums">
                    {stat.prefix}{stat.animatedValue.toLocaleString('en-IN')}{stat.suffix}
                  </h3>
                  <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Everything You Need to
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Master Your Finances
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Powerful features designed to help you take complete control of your money
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isActive = activeFeature === index;
              return (
                <div
                  key={index}
                  className={`group relative bg-slate-800/50 backdrop-blur-xl border rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-500 ${
                    isActive ? 'border-purple-500/50 shadow-2xl shadow-purple-500/20' : 'border-white/10'
                  }`}
                  onMouseEnter={() => setActiveFeature(index)}
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl shadow-lg mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">{feature.description}</p>
                  <div className="text-sm text-purple-400 font-medium">{feature.stats}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Additional Features Grid */}
      <div className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white/5 backdrop-blur-xl border-y border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Built for <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">India</span>
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Designed specifically for Indian users with features that matter
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: 'Bank-Level Security', desc: '256-bit encryption & secure authentication', gradient: 'from-green-500 to-emerald-500' },
              { icon: Zap, title: 'Lightning Fast', desc: 'Instant sync across all your devices', gradient: 'from-yellow-500 to-orange-500' },
              { icon: BarChart3, title: 'Visual Reports', desc: 'Beautiful charts & detailed analytics', gradient: 'from-blue-500 to-indigo-500' },
              { icon: Brain, title: 'AI-Powered Insights', desc: 'Smart recommendations just for you', gradient: 'from-purple-500 to-pink-500' },
              { icon: Smartphone, title: 'Mobile First', desc: 'Perfect experience on every device', gradient: 'from-pink-500 to-rose-500' },
              { icon: Clock, title: '24/7 Support', desc: 'Always here to help you succeed', gradient: 'from-teal-500 to-cyan-500' }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div 
                  key={index} 
                  className="bg-slate-800/30 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:border-purple-500/30 transition-all group cursor-pointer animate-fade-in hover:scale-105 duration-300"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-br ${item.gradient} bg-opacity-20 border border-white/20 rounded-lg flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-1">{item.title}</h4>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Getting Started is
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Super Easy
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Just 4 simple steps to financial freedom
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, index) => {
              const Icon = item.icon;
              // Make the last card (Achieve Financial Freedom) slightly larger
              const isLastCard = index === howItWorks.length - 1;
              return (
                <div 
                  key={index} 
                  className="relative group animate-slide-in-up"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  {/* Connection Line */}
                  {index < howItWorks.length - 1 && (
                    <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-purple-500/50 to-transparent -translate-x-1/2 z-0"></div>
                  )}
                  
                  <div className={`relative bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 group-hover:shadow-2xl group-hover:shadow-purple-500/20 h-full ${isLastCard ? 'ring-2 ring-purple-500/30' : ''}`}>
                    {/* Step Number */}
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center font-bold text-white shadow-lg shadow-purple-500/50 group-hover:scale-125 transition-transform">
                      {item.step}
                    </div>
                    
                    <div className="mt-4">
                      <div className={`inline-flex items-center justify-center ${isLastCard ? 'w-20 h-20' : 'w-16 h-16'} bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                        <Icon className={`${isLastCard ? 'w-10 h-10' : 'w-8 h-8'} text-purple-400`} />
                      </div>
                      <h3 className={`${isLastCard ? 'text-2xl' : 'text-xl'} font-bold text-white mb-3`}>{item.title}</h3>
                      <p className={`text-gray-300 leading-relaxed ${isLastCard ? 'text-base' : ''}`}>{item.description}</p>
                      {isLastCard && (
                        <div className="mt-4 pt-4 border-t border-purple-500/20">
                          <div className="flex items-center space-x-2 text-purple-400 text-sm font-semibold">
                            <Sparkles className="w-5 h-5" />
                            <span>Your Financial Journey Starts Here!</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/signup"
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-10 py-4 rounded-xl font-bold text-lg hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg shadow-purple-500/50 hover:scale-105"
            >
              <span>Start Your Journey Now</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white/5 backdrop-blur-xl border-y border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Loved by <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Thousands</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              See what our users are saying about BachatBuddy
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 text-lg mb-6 leading-relaxed italic">"{testimonial.quote}"</p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-2xl">
                    {testimonial.image}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{testimonial.name}</h4>
                    <p className="text-sm text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose BachatBuddy Section */}
      <div className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Why Choose
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                BachatBuddy?
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              The smartest way to manage your money in India
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              {[
                {
                  icon: Brain,
                  title: 'AI-Powered Intelligence',
                  description: 'Get personalized insights and recommendations based on your spending patterns. Our AI learns your habits and helps you make smarter financial decisions.'
                },
                {
                  icon: Globe,
                  title: 'Built for India',
                  description: 'Understanding Indian rupees, festivals, tax seasons, and spending patterns. We speak your language and understand your needs better than any foreign app.'
                },
                {
                  icon: Shield,
                  title: 'Your Privacy, Our Priority',
                  description: 'Bank-grade 256-bit encryption ensures your data is always safe. We never sell your information to third parties. Your financial data stays yours, always.'
                },
                {
                  icon: Smartphone,
                  title: 'Works Everywhere',
                  description: 'Seamlessly sync across mobile, tablet, and desktop. Start on your phone, continue on your laptop - your data is always up to date.'
                }
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div 
                    key={index} 
                    className="flex items-start space-x-4 group animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <Icon className="w-7 h-7 text-purple-400" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">{item.title}</h4>
                      <p className="text-gray-300 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-3xl animate-pulse"></div>
              <div className="relative bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-gray-300 font-medium">Monthly Savings</span>
                      <TrendingUp className="w-5 h-5 text-green-400" />
                    </div>
                    <div className="text-3xl font-bold gradient-text mb-2">₹12,450</div>
                    <div className="flex items-center text-green-400 text-sm">
                      <ArrowRight className="w-4 h-4 mr-1" />
                      <span>+28% from last month</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-700/50 border border-white/10 rounded-xl p-4">
                      <Target className="w-5 h-5 text-purple-400 mb-2" />
                      <div className="text-xs text-gray-400 mb-1">Goals Achieved</div>
                      <div className="text-2xl font-bold text-white">8/10</div>
                    </div>
                    <div className="bg-slate-700/50 border border-white/10 rounded-xl p-4">
                      <BarChart3 className="w-5 h-5 text-blue-400 mb-2" />
                      <div className="text-xs text-gray-400 mb-1">Budget Health</div>
                      <div className="text-2xl font-bold gradient-text-blue">85%</div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl p-4">
                    <div className="flex items-start space-x-3">
                      <Brain className="w-5 h-5 text-purple-400 flex-shrink-0 mt-1" />
                      <div>
                        <div className="text-xs text-purple-300 mb-1 font-semibold">AI Insight</div>
                        <p className="text-sm text-gray-300 leading-relaxed">
                          "You're spending 15% less on dining out this month. Keep it up! 🎉"
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Simple, Transparent
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Pricing
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Start free, upgrade when you're ready
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-slate-800/50 backdrop-blur-xl rounded-2xl p-8 ${
                  plan.popular
                    ? 'border-2 border-purple-500 shadow-2xl shadow-purple-500/30'
                    : 'border border-white/10'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                      <Star className="w-4 h-4 fill-white" />
                      <span>Most Popular</span>
                    </span>
                  </div>
                )}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-5xl font-bold text-white">{plan.price}</span>
                    <span className="text-gray-400">{plan.period}</span>
                  </div>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/signup"
                  className={`block text-center py-4 rounded-xl font-semibold transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 shadow-lg shadow-purple-500/50'
                      : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white/5 backdrop-blur-xl border-y border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Frequently Asked
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Everything you need to know about BachatBuddy
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                question: 'Is BachatBuddy really free?',
                answer: 'Yes! Our Free Forever plan includes all essential features like expense tracking, budgeting, and basic reports. You can upgrade to Pro anytime for advanced features like AI insights and unlimited goals.'
              },
              {
                question: 'How secure is my financial data?',
                answer: 'We use bank-level 256-bit encryption to protect your data. Your information is stored securely and we never share it with third parties. You have complete control over your data.'
              },
              {
                question: 'Can I use BachatBuddy on multiple devices?',
                answer: 'Absolutely! BachatBuddy syncs seamlessly across all your devices - phone, tablet, and desktop. Your data is always up-to-date everywhere.'
              },
              {
                question: 'Does it work with Indian banks?',
                answer: 'Yes! BachatBuddy is built specifically for Indian users and supports all major Indian banks and UPI transactions. We understand Indian spending patterns better than anyone.'
              },
              {
                question: 'Can I cancel my Pro subscription anytime?',
                answer: 'Yes, you can cancel your Pro subscription at any time. Your account will revert to the Free plan at the end of the billing period, and you won\'t lose any of your data.'
              },
              {
                question: 'Do you offer customer support?',
                answer: 'Yes! We offer 24/7 email support for all users. Pro users get priority support with faster response times and dedicated assistance.'
              }
            ].map((faq, index) => (
              <div 
                key={index} 
                className="bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:border-purple-500/30 transition-all duration-300 group animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <h3 className="text-lg font-semibold text-white mb-3 flex items-start">
                  <span className="inline-flex items-center justify-center w-6 h-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mr-3 flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold">?</span>
                  </span>
                  {faq.question}
                </h3>
                <p className="text-gray-300 leading-relaxed ml-9">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-400 mb-4">Still have questions?</p>
            <Link
              href="/signup"
              className="inline-flex items-center space-x-2 text-purple-400 hover:text-purple-300 font-semibold transition-colors"
            >
              <span>Contact our support team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-12 shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Take Control of
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Your Finances?
              </span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of Indians who are already managing their money smarter with BachatBuddy
            </p>
            <Link
              href="/signup"
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 text-white px-12 py-5 rounded-xl font-bold text-lg hover:from-purple-600 hover:via-pink-600 hover:to-purple-700 transition-all shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 hover:scale-105 transform"
            >
              <span>Start Your Free Journey</span>
              <ChevronRight className="w-6 h-6" />
            </Link>
            <p className="text-gray-400 text-sm mt-6">No credit card required • Free forever plan</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative border-t border-white/10 bg-white/5 backdrop-blur-xl py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand Section */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-lg shadow-lg shadow-purple-500/50">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    BachatBuddy
                  </span>
                  <p className="text-xs text-gray-400">Rupee Wise, Future Bright</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                India's most trusted personal finance app. Track expenses, achieve savings goals, and gain financial freedom.
              </p>
              <div className="flex items-center space-x-2">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full border-2 border-slate-900 flex items-center justify-center text-xs">🎯</div>
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full border-2 border-slate-900 flex items-center justify-center text-xs">💰</div>
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full border-2 border-slate-900 flex items-center justify-center text-xs">📊</div>
                </div>
                <span className="text-xs text-gray-400">Trusted by 10,000+ users</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="font-semibold text-white">Quick Links</h4>
              <div className="space-y-2">
                <Link href="/signup" className="block text-gray-400 hover:text-purple-400 transition-colors text-sm">Get Started</Link>
                <Link href="/login" className="block text-gray-400 hover:text-purple-400 transition-colors text-sm">Sign In</Link>
                <Link href="/signup" className="block text-gray-400 hover:text-purple-400 transition-colors text-sm">Features</Link>
                <Link href="/signup" className="block text-gray-400 hover:text-purple-400 transition-colors text-sm">Pricing</Link>
              </div>
            </div>

            {/* Legal & Support */}
            <div className="space-y-4">
              <h4 className="font-semibold text-white">Support</h4>
              <div className="space-y-2">
                <Link href="/login" className="block text-gray-400 hover:text-purple-400 transition-colors text-sm">Privacy Policy</Link>
                <Link href="/login" className="block text-gray-400 hover:text-purple-400 transition-colors text-sm">Terms of Service</Link>
                <Link href="/login" className="block text-gray-400 hover:text-purple-400 transition-colors text-sm">Help Center</Link>
                <Link href="/login" className="block text-gray-400 hover:text-purple-400 transition-colors text-sm">Contact Us</Link>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-center md:text-left text-gray-400 text-sm">
                © {new Date().getFullYear()} BachatBuddy. Made with ❤️ in India. All rights reserved.
              </div>
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2 text-xs text-gray-400">
                  <Shield className="w-4 h-4 text-green-400" />
                  <span>Bank-Level Security</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-gray-400">
                  <Lock className="w-4 h-4 text-blue-400" />
                  <span>256-bit Encryption</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
