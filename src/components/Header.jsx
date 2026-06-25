import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ShoppingBag, User, LogOut, Menu, X, ShieldAlert, Compass, Flame } from 'lucide-react';
import { getOrders } from '../utils/db';

export default function Header() {
  const { user, logout, cartCount } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [latestOrderId, setLatestOrderId] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Listen to path changes to close mobile menu
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  // Pull latest order periodically or when location changes to show "Track Order" shortcut
  useEffect(() => {
    const orders = getOrders();
    // Filter orders for the current user if logged in
    if (orders && orders.length > 0) {
      const userOrders = user 
        ? orders.filter(o => o.customerEmail === user.email)
        : orders; // fallback to latest order on device if not logged in
      
      if (userOrders.length > 0) {
        // Get the most recent order
        const sorted = [...userOrders].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        setLatestOrderId(sorted[0].id);
      } else {
        setLatestOrderId(null);
      }
    } else {
      setLatestOrderId(null);
    }
  }, [user, location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Pizza Menu', path: '/menu' },
    { name: 'Pizza Builder', path: '/builder' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-dark-950/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-pizza flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform duration-300">
            <Flame className="w-6 h-6 animate-pulse" />
          </div>
          <span className="text-2xl font-black tracking-tight text-white">
            Slice<span className="text-gradient-pizza">Express</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'text-pizza-orange font-semibold border-b-2 border-pizza-orange pb-1'
                    : 'text-gray-300 hover:text-white pb-1'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          {latestOrderId && (
            <NavLink
              to={`/tracking/${latestOrderId}`}
              className={({ isActive }) =>
                `text-sm font-medium tracking-wide transition-colors duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? 'text-pizza-orange font-semibold border-b-2 border-pizza-orange pb-1'
                    : 'text-pizza-gold hover:text-white pb-1'
                }`
              }
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pizza-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-pizza-gold"></span>
              </span>
              Track Live Order
            </NavLink>
          )}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/cart"
            className="relative p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-200"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-pizza text-[10px] font-black text-white glow-pizza">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 border-l border-white/10 pl-4 py-1">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-pizza-orange font-bold text-sm">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-medium text-gray-200 hidden lg:inline-block">
                  {user.name.split(' ')[0]}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-red-500 hover:bg-red-500/10 hover:border-red-500/20 transition-all duration-200"
                title="Sign Out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 pl-2 border-l border-white/10">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-semibold text-gray-300 hover:text-white transition-colors duration-200"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 text-sm font-semibold text-white bg-gradient-pizza hover:brightness-110 rounded-xl transition-all duration-200 shadow-md shadow-pizza-500/10"
              >
                Sign Up
              </Link>
            </div>
          )}

          {/* Shield / Admin Link */}
          <Link
            to="/admin/login"
            className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500 hover:bg-amber-500 hover:text-black transition-all duration-200"
            title="Admin Dashboard"
          >
            <ShieldAlert className="w-5 h-5" />
          </Link>
        </div>

        {/* Mobile Hamburger Menu */}
        <div className="flex items-center gap-3 md:hidden">
          <Link
            to="/cart"
            className="relative p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-pizza text-[10px] font-black text-white">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/5 bg-dark-900 px-4 py-6 space-y-4 animate-fade-in">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-base font-medium py-2 px-3 rounded-lg ${
                    isActive
                      ? 'bg-pizza-orange/10 text-pizza-orange font-semibold'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            {latestOrderId && (
              <NavLink
                to={`/tracking/${latestOrderId}`}
                className={({ isActive }) =>
                  `text-base font-medium py-2 px-3 rounded-lg flex items-center gap-2 ${
                    isActive
                      ? 'bg-pizza-gold/10 text-pizza-gold font-semibold'
                      : 'text-pizza-gold hover:bg-white/5'
                  }`
                }
              >
                <Compass className="w-4 h-4 animate-spin-slow text-pizza-gold" />
                Track Live Order
              </NavLink>
            )}
          </nav>

          <div className="pt-4 border-t border-white/5 flex flex-col gap-3">
            {user ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3 px-3 py-2">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-pizza-orange font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{user.name}</p>
                    <p className="text-xs text-gray-400">{user.email}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 py-3 border border-red-500/20 text-red-500 bg-red-500/5 hover:bg-red-500/10 rounded-xl font-semibold transition-all duration-200"
                >
                  <LogOut className="w-5 h-5" />
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <Link
                  to="/login"
                  className="w-full text-center py-3 border border-white/10 text-gray-300 hover:text-white rounded-xl font-semibold transition-colors duration-200"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="w-full text-center py-3 bg-gradient-pizza text-white rounded-xl font-semibold hover:brightness-110 transition-all duration-200"
                >
                  Sign Up
                </Link>
              </div>
            )}
            
            <Link
              to="/admin/login"
              className="w-full flex items-center justify-center gap-2 py-3 border border-amber-500/30 text-amber-500 bg-amber-500/5 rounded-xl font-semibold"
            >
              <ShieldAlert className="w-4 h-4" />
              Admin Portal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
