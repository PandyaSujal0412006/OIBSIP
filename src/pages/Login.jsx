import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { loginUser } from '../utils/db';
import { Mail, Lock, LogIn, Key, Sparkles } from 'lucide-react';

export default function Login() {
  const { login, showToast } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      const res = loginUser(email, password);
      setLoading(false);
      
      if (res.success) {
        login(res.user);
        // Redirect back to menu or home
        navigate('/menu');
      } else {
        setError(res.message);
        showToast(res.message, 'error');
      }
    }, 800);
  };

  const handleFillDemo = () => {
    setEmail('user@example.com');
    setPassword('password123');
    showToast('Filled customer demo credentials!', 'info');
  };

  return (
    <div className="flex-grow flex items-center justify-center py-16 px-4 relative">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pizza-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-md w-full glass-panel rounded-3xl p-8 relative z-10 border border-white/10 shadow-2xl">
        
        {/* Header */}
        <div className="text-center space-y-2 mb-8">
          <div className="w-12 h-12 bg-pizza-orange/10 border border-pizza-orange/20 rounded-2xl flex items-center justify-center text-pizza-orange mx-auto">
            <LogIn className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-white">Welcome Back</h2>
          <p className="text-xs text-gray-400">Log in to order fresh, piping hot pizzas in minutes.</p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl text-xs font-semibold">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-300 block">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-dark-950 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-pizza-orange/50 transition-colors placeholder:text-gray-600"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-300 block">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-dark-950 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-pizza-orange/50 transition-colors placeholder:text-gray-600"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-pizza hover:brightness-110 font-bold rounded-xl text-white flex items-center justify-center gap-2 shadow-lg shadow-pizza-500/10 transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                Sign In
              </>
            )}
          </button>
        </form>

        {/* Demo Account Filler */}
        <div className="mt-6 pt-5 border-t border-white/5 space-y-3">
          <button
            onClick={handleFillDemo}
            className="w-full py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl text-xs font-semibold text-pizza-gold flex items-center justify-center gap-1.5 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Quick Demo Autofill (Customer)
          </button>
          
          <div className="text-center text-xs text-gray-500">
            Don't have an account?{' '}
            <Link to="/register" className="text-pizza-orange hover:underline font-bold">
              Sign Up
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
