import React, { useEffect, useState } from 'react';
import AdminLayout from '../components/AdminLayout';
import { getOrders, getPizzas } from '../utils/db';
import { DollarSign, ShoppingCart, CheckCircle, AlertTriangle, ChevronRight, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [pizzas, setPizzas] = useState([]);

  useEffect(() => {
    setOrders(getOrders());
    setPizzas(getPizzas());
  }, []);

  // Stats Calculations
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const activeOrders = orders.filter(o => o.status !== 'Delivered');
  const completedOrders = orders.filter(o => o.status === 'Delivered');
  const lowStockPizzas = pizzas.filter(p => p.stock < 5);

  const stats = [
    { label: 'Mock Revenue', val: `$${totalRevenue.toFixed(2)}`, icon: DollarSign, color: 'text-emerald-500 bg-emerald-500/10' },
    { label: 'Active Orders', val: activeOrders.length, icon: ShoppingCart, color: 'text-amber-500 bg-amber-500/10' },
    { label: 'Completed Slices', val: completedOrders.length, icon: CheckCircle, color: 'text-blue-500 bg-blue-500/10' },
    { label: 'Low Stock Alerts', val: lowStockPizzas.length, icon: AlertTriangle, color: 'text-red-500 bg-red-500/10' },
  ];

  return (
    <AdminLayout>
      <div className="space-y-10">
        
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black text-white">Dashboard Overview</h1>
            <p className="text-xs text-gray-400 mt-1">Real-time statistics and summary details for SliceExpress operations.</p>
          </div>
          
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400">
            <TrendingUp className="w-3.5 h-3.5" /> Operations Stable
          </span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="glass-panel p-6 rounded-3xl border border-white/5 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs text-gray-500 font-semibold block">{stat.label}</span>
                  <span className="text-2xl font-black text-white">{stat.val}</span>
                </div>
                <div className={`p-4 rounded-2xl ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Recent Orders List */}
          <div className="lg:col-span-2 glass-panel p-6 sm:p-8 rounded-3xl border border-white/5 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Recent Customer Orders</h2>
              <Link to="/admin/orders" className="text-xs text-amber-500 hover:underline flex items-center gap-0.5">
                View All <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {orders.length > 0 ? (
              <div className="divide-y divide-white/5">
                {[...orders].reverse().slice(0, 4).map((order) => (
                  <div key={order.id} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-bold text-white">{order.id} - {order.customerName}</p>
                      <p className="text-[10px] text-gray-500 mt-0.5">{order.items.length} items • {new Date(order.timestamp).toLocaleTimeString()}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-2.5 py-1 text-[10px] uppercase font-black tracking-wide rounded-lg ${
                        order.status === 'Delivered' 
                          ? 'bg-emerald-500/10 text-emerald-400' 
                          : order.status === 'Out for Delivery' 
                            ? 'bg-orange-500/10 text-orange-400' 
                            : 'bg-amber-500/10 text-amber-400'
                      }`}>
                        {order.status}
                      </span>
                      <span className="text-sm font-black text-white">${order.total.toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-500 py-4 italic">No customer orders recorded yet.</p>
            )}
          </div>

          {/* Low Stock Alerts */}
          <div className="glass-panel p-6 rounded-3xl border border-white/5 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Low Stock Warnings</h2>
              <Link to="/admin/inventory" className="text-xs text-amber-500 hover:underline">
                Manage
              </Link>
            </div>

            {lowStockPizzas.length > 0 ? (
              <div className="space-y-4">
                {lowStockPizzas.map((pizza) => (
                  <div key={pizza.id} className="flex items-center gap-3 p-3 rounded-2xl bg-red-500/5 border border-red-500/10">
                    <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 bg-zinc-950">
                      <img src={pizza.image} alt={pizza.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow min-w-0">
                      <h4 className="text-xs font-bold text-white truncate">{pizza.name}</h4>
                      <p className="text-[10px] text-red-400 mt-0.5 font-semibold">Stock: {pizza.stock} units left</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl text-xs text-emerald-400 italic">
                All pizza stock counts are stable and above warning threshold.
              </div>
            )}
          </div>

        </div>

      </div>
    </AdminLayout>
  );
}
