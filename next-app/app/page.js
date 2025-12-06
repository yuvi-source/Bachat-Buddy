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
      color: 'bg-groww-green',
      stats: '10,000+ transactions tracked'
    },
    {
      icon: Target,
      title: 'Goal-Based Savings',
      description: 'Set financial goals and watch your progress with real-time visualizations',
      color: 'bg-groww-blue',
      stats: '₹50L+ saved by users'
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Get detailed reports and AI-powered recommendations for better decisions',
      color: 'bg-purple-500',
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
      quote: 'Bachat Buddy helped me save ₹5 lakhs in just 8 months! The AI insights are incredible.',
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
    <div className="min-h-screen bg-white relative overflow-hidden text-groww-dark font-sans">
      
      {/* Navigation */}
      <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-xl shadow-sm border-b border-gray-100' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="bg-groww-green p-2 rounded-lg shadow-md">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-2xl font-bold text-groww-dark tracking-tight">
                  Bachat Buddy
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/login"
                className="text-groww-dark hover:text-groww-green font-medium transition-colors px-5 py-2.5"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="bg-groww-green text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#00B88A] transition-all shadow-lg shadow-groww-green/20 hover:shadow-groww-green/30 transform hover:-translate-y-0.5 flex items-center space-x-2"
              >
                <span>Get Started</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 bg-groww-light border border-gray-200 rounded-full px-5 py-2 text-sm font-medium text-groww-gray">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span>Trusted by 10,000+ users</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-groww-dark leading-tight animate-slide-in-up">
                Invest in your
                <br />
                <span className="text-groww-green">
                  Future
                </span>
              </h1>

              {/* Subheadline */}
              <p className="text-xl text-groww-gray max-w-2xl mx-auto lg:mx-0 leading-relaxed animate-fade-in">
                Track expenses, set budgets, and achieve your financial goals with India's most intuitive personal finance app.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <Link
                  href="/signup"
                  className="group bg-groww-green text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-[#00B88A] transition-all shadow-xl shadow-groww-green/20 hover:shadow-groww-green/30 hover:-translate-y-1 flex items-center space-x-3"
                >
                  <span>Get Started Free</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="flex items-center justify-center lg:justify-start space-x-8 pt-4 text-sm text-groww-gray animate-fade-in">
                <div className="flex items-center space-x-2">
                  <Check className="w-5 h-5 text-groww-green" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Lock className="w-5 h-5 text-groww-green" />
                  <span>Bank-level security</span>
                </div>
              </div>
            </div>

            {/* Hero Image/Dashboard Preview */}
            <div className="lg:w-1/2 relative animate-scale-in">
              <div className="absolute inset-0 bg-groww-green/5 blur-3xl rounded-full"></div>
              <div className="relative bg-white rounded-2xl p-4 shadow-2xl border border-gray-100 hover:shadow-groww-green/10 transition-all duration-500 group">
                <div className="bg-groww-light rounded-xl overflow-hidden">
                  {/* Mock Dashboard Screenshot */}
                  <div className="p-8">
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
                        <div className="flex items-center justify-between mb-4">
                          <div className="p-2 bg-green-50 rounded-lg">
                            <TrendingUp className="w-6 h-6 text-green-600" />
                          </div>
                          <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">+12%</span>
                        </div>
                        <p className="text-gray-500 text-sm mb-1">Total Income</p>
                        <h3 className="text-2xl font-bold text-groww-dark">₹85,000</h3>
                      </div>
                      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
                        <div className="flex items-center justify-between mb-4">
                          <div className="p-2 bg-red-50 rounded-lg">
                            <TrendingDown className="w-6 h-6 text-red-500" />
                          </div>
                          <span className="text-xs font-medium text-red-500 bg-red-50 px-2 py-1 rounded-full">-8%</span>
                        </div>
                        <p className="text-gray-500 text-sm mb-1">Total Expenses</p>
                        <h3 className="text-2xl font-bold text-groww-dark">₹52,400</h3>
                      </div>
                    </div>
                    
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-48 flex items-center justify-center relative overflow-hidden">
                      <div className="text-center">
                        <BarChart3 className="w-12 h-12 text-groww-green mx-auto mb-3 opacity-80" />
                        <p className="text-groww-dark font-medium">Spending Analysis</p>
                        <p className="text-gray-400 text-sm mt-1">Visualise your expenses</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative py-20 px-4 sm:px-6 lg:px-8 bg-groww-light border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-3 group animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="inline-flex items-center justify-center w-14 h-14 bg-white rounded-xl shadow-sm border border-gray-100 group-hover:scale-110 transition-all duration-300">
                  <stat.icon className="w-7 h-7 text-groww-green" />
                </div>
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold text-groww-dark tabular-nums">
                    {stat.prefix}{stat.animatedValue.toLocaleString('en-IN')}{stat.suffix}
                  </h3>
                  <p className="text-groww-gray text-sm mt-1">{stat.label}</p>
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
            <h2 className="text-3xl md:text-4xl font-bold text-groww-dark mb-4">
              Everything you need to
              <br />
              <span className="text-groww-green">
                master your finances
              </span>
            </h2>
            <p className="text-xl text-groww-gray max-w-2xl mx-auto">
              Simple, powerful tools to help you grow your wealth.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isActive = activeFeature === index;
              return (
                <div
                  key={index}
                  className={`group relative bg-white border rounded-2xl p-8 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 ${
                    isActive ? 'border-groww-green shadow-lg shadow-groww-green/10' : 'border-gray-100 shadow-sm'
                  }`}
                  onMouseEnter={() => setActiveFeature(index)}
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 ${feature.color} rounded-xl shadow-lg mb-6 text-white`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-groww-dark mb-3">{feature.title}</h3>
                  <p className="text-groww-gray mb-4 leading-relaxed">{feature.description}</p>
                  <div className="text-sm text-groww-green font-medium font-semibold">{feature.stats}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="relative py-20 px-4 sm:px-6 lg:px-8 bg-groww-light">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-groww-dark mb-4">
              Getting started is
              <span className="text-groww-green ml-2">
                super easy
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, index) => {
              const Icon = item.icon;
              return (
                <div 
                  key={index} 
                  className="relative group animate-slide-in-up"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full">
                    <div className="text-4xl font-bold text-gray-100 mb-6 absolute top-4 right-6">
                      {item.step}
                    </div>
                    
                    <div className="mt-4">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-groww-light rounded-xl mb-6 text-groww-green">
                        <Icon className="w-8 h-8" />
                      </div>
                      <h3 className="text-xl font-bold text-groww-dark mb-3">{item.title}</h3>
                      <p className="text-groww-gray leading-relaxed text-sm">{item.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-groww-dark mb-4">
              Loved by thousands
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-groww-dark text-lg mb-6 leading-relaxed italic">"{testimonial.quote}"</p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-groww-light rounded-full flex items-center justify-center text-2xl">
                    {testimonial.image}
                  </div>
                  <div>
                    <h4 className="font-semibold text-groww-dark">{testimonial.name}</h4>
                    <p className="text-sm text-groww-gray">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-groww-dark rounded-3xl p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
               <svg width="100%" height="100%">
                 <pattern id="pattern-circles" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                   <circle cx="20" cy="20" r="2" fill="#fff" />
                 </pattern>
                 <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles)" />
               </svg>
            </div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Ready to start your journey?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Join thousands of Indians who are already managing their money smarter with Bachat Buddy
              </p>
              <Link
                href="/signup"
                className="inline-flex items-center space-x-3 bg-groww-green text-white px-12 py-5 rounded-xl font-bold text-lg hover:bg-[#00B88A] transition-all shadow-lg shadow-groww-green/20 hover:shadow-groww-green/30 transform hover:-translate-y-1"
              >
                <span>Get Started Free</span>
                <ChevronRight className="w-6 h-6" />
              </Link>
              <p className="text-gray-400 text-sm mt-6">No credit card required • Free forever plan</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative border-t border-gray-100 bg-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand Section */}
            <div className="col-span-1 md:col-span-2 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="bg-groww-green p-2 rounded-lg">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-xl font-bold text-groww-dark">
                    Bachat Buddy
                  </span>
                </div>
              </div>
              <p className="text-groww-gray text-sm leading-relaxed max-w-xs">
                India's most trusted personal finance app. Track expenses, achieve savings goals, and gain financial freedom.
              </p>
              <div className="flex items-center space-x-4 pt-2">
                <a href="#" className="text-gray-400 hover:text-groww-green transition-colors"><Globe className="w-5 h-5" /></a>
                <a href="#" className="text-gray-400 hover:text-groww-green transition-colors"><Smartphone className="w-5 h-5" /></a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="font-bold text-groww-dark">Product</h4>
              <div className="space-y-2">
                <Link href="/signup" className="block text-groww-gray hover:text-groww-green transition-colors text-sm">Features</Link>
                <Link href="/signup" className="block text-groww-gray hover:text-groww-green transition-colors text-sm">Pricing</Link>
                <Link href="/signup" className="block text-groww-gray hover:text-groww-green transition-colors text-sm">Security</Link>
              </div>
            </div>

            {/* Legal & Support */}
            <div className="space-y-4">
              <h4 className="font-bold text-groww-dark">Company</h4>
              <div className="space-y-2">
                <Link href="/login" className="block text-groww-gray hover:text-groww-green transition-colors text-sm">About Us</Link>
                <Link href="/login" className="block text-groww-gray hover:text-groww-green transition-colors text-sm">Contact</Link>
                <Link href="/login" className="block text-groww-gray hover:text-groww-green transition-colors text-sm">Privacy Policy</Link>
                <Link href="/login" className="block text-groww-gray hover:text-groww-green transition-colors text-sm">Terms</Link>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-center md:text-left text-groww-gray text-sm">
                © {new Date().getFullYear()} Bachat Buddy. Made with ❤️ in India.
              </div>
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2 text-xs text-groww-gray">
                  <Shield className="w-4 h-4 text-groww-green" />
                  <span>Bank-Level Security</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
