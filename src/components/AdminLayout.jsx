import React, { useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ShieldCheck, BarChart3, Box, ClipboardList, LogOut, ArrowLeft } from 'lucide-react';

export default function AdminLayout({ children }) {
  const { admin, logoutAdminSession } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  // Route security block
  useEffect(() => {
    const sessionAdmin = localStorage.getItem('sliceexpress_admin');
    if (!sessionAdmin) {
      navigate('/admin/login');
    }
  }, [admin, navigate]);

  const handleAdminLogout = () => {
    logoutAdminSession();
    navigate('/');
  };

  const menuItems = [
    { name: 'Dashboard Overview', path: '/admin/dashboard', icon: BarChart3 },
    { name: 'Inventory Stock', path: '/admin/inventory', icon: Box },
    { name: 'Customer Orders', path: '/admin/orders', icon: ClipboardList },
  ];

  return (
    <div className="min-h-screen bg-dark-950 flex flex-col md:flex-row">
      
      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 shrink-0 bg-dark-900 border-b md:border-b-0 md:border-r border-white/5 p-6 flex flex-col justify-between gap-8">
        
        <div className="space-y-8">
          
          {/* Logo / Brand */}
          <div className="flex items-center gap-2 border-b border-white/5 pb-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-amber-600 to-orange-500 flex items-center justify-center text-white shadow-lg">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight text-white block">SliceExpress</span>
              <span className="text-[10px] text-amber-500 font-bold uppercase tracking-widest">Admin Portal</span>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="flex flex-row md:flex-col flex-wrap md:flex-nowrap gap-1.5 w-full">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold w-full transition-all ${
                    isActive
                      ? 'bg-amber-500/10 border border-amber-500/20 text-amber-500'
                      : 'text-gray-400 hover:bg-white/5 hover:text-white border border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="hidden sm:inline-block md:inline-block">{item.name}</span>
                </NavLink>
              );
            })}
          </nav>

        </div>

        {/* Action buttons at bottom */}
        <div className="pt-4 border-t border-white/5 flex md:flex-col gap-3">
          
          <button
            onClick={() => navigate('/')}
            className="flex-grow flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/5 text-gray-400 hover:text-white text-xs font-bold transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Customer Site
          </button>
          
          <button
            onClick={handleAdminLogout}
            className="flex-grow flex items-center justify-center gap-2 py-2.5 rounded-xl border border-red-500/25 bg-red-500/5 text-red-500 hover:bg-red-500/10 text-xs font-bold transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>

        </div>

      </aside>

      {/* Main Admin Page Content */}
      <main className="flex-grow p-6 sm:p-10 overflow-x-hidden">
        {children}
      </main>

    </div>
  );
}
