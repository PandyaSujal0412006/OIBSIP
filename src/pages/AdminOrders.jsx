import React, { useEffect, useState } from 'react';
import AdminLayout from '../components/AdminLayout';
import { getOrders, updateOrderStatus } from '../utils/db';
import { useApp } from '../context/AppContext';
import { ClipboardList, Clock, Truck, ShieldCheck, MapPin, RefreshCw, Compass } from 'lucide-react';
import OrderProgress from '../components/OrderProgress';

export default function AdminOrders() {
  const { showToast } = useApp();
  const [orders, setOrders] = useState([]);

  const loadOrders = () => {
    setOrders(getOrders());
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = (orderId, newStatus) => {
    const success = updateOrderStatus(orderId, newStatus);
    if (success) {
      showToast(`Order status updated to "${newStatus}"`, 'success');
      loadOrders(); // refresh page state
    } else {
      showToast('Failed to update order status.', 'error');
    }
  };

  const statusOptions = [
    'Order Received',
    'In Kitchen',
    'Out for Delivery',
    'Delivered'
  ];

  return (
    <AdminLayout>
      <div className="space-y-10">
        
        {/* Header */}
        <div className="flex justify-between items-center gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl font-black text-white">Customer Orders</h1>
            <p className="text-xs text-gray-400 mt-1">Monitor live transactions and manually override order delivery statuses.</p>
          </div>
          
          <button
            onClick={loadOrders}
            className="flex items-center gap-1.5 px-4 py-2 bg-white/5 border border-white/10 text-gray-300 hover:text-white rounded-xl text-xs font-bold transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Refresh Orders
          </button>
        </div>

        {/* Orders List Container */}
        {orders.length > 0 ? (
          <div className="space-y-6">
            {[...orders].reverse().map((order) => (
              <div
                key={order.id}
                className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/5 space-y-6 flex flex-col justify-between"
              >
                
                {/* Order Top Card Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
                  <div>
                    <h3 className="text-lg font-black text-white flex items-center gap-2">
                      Order <span className="text-gradient-pizza">{order.id}</span>
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Customer: <span className="text-gray-200 font-bold">{order.customerName}</span> ({order.customerEmail})
                    </p>
                  </div>

                  {/* Status Dropdown Override */}
                  <div className="flex items-center gap-3 bg-dark-950 px-4 py-2.5 rounded-xl border border-white/5">
                    <span className="text-[10px] text-gray-500 uppercase font-black tracking-wider">Status:</span>
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      className="bg-transparent text-xs font-black text-amber-500 focus:outline-none cursor-pointer pr-4"
                    >
                      {statusOptions.map(option => (
                        <option key={option} value={option} className="bg-dark-900 text-white font-semibold">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Grid details: items list vs delivery contact */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                  
                  {/* Items ordered details */}
                  <div className="space-y-3">
                    <h4 className="font-bold text-gray-400 uppercase tracking-widest text-[10px]">Ordered Items</h4>
                    <div className="space-y-2 bg-dark-900/50 p-4 rounded-2xl border border-white/5">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-start gap-4">
                          <span className="text-gray-300">
                            {item.quantity}x <strong className="text-white">{item.name}</strong>
                            <span className="block text-[10px] text-gray-500 leading-normal">{item.details}</span>
                          </span>
                          <span className="text-white font-bold shrink-0">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Customer and Delivery details */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-bold text-gray-400 uppercase tracking-widest text-[10px]">Delivery Coordinates</h4>
                      <div className="space-y-1.5 text-gray-300">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-pizza-orange shrink-0" />
                          <span>{order.customerAddress}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Compass className="w-3.5 h-3.5 text-pizza-gold shrink-0" />
                          <span>Phone: {order.customerPhone}</span>
                        </div>
                      </div>
                    </div>

                    {/* Financial summary breakdown */}
                    <div className="pt-3 border-t border-white/5 flex items-center justify-between text-gray-300">
                      <span>Total Paid ({order.paymentMethod}):</span>
                      <span className="text-base font-black text-pizza-orange">
                        ${order.total.toFixed(2)}
                      </span>
                    </div>
                  </div>

                </div>

                {/* Inbuilt Mini Order Tracking Stepper */}
                <div className="pt-4 border-t border-white/5">
                  <OrderProgress currentStatus={order.status} />
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 glass-panel rounded-3xl border border-white/5 space-y-4">
            <ClipboardList className="w-16 h-16 text-gray-500 mx-auto animate-pulse" />
            <h3 className="text-lg font-bold text-white">No customer orders yet</h3>
            <p className="text-xs text-gray-400 max-w-xs mx-auto">
              Once users place pizza delivery orders on the checkout page, they will show up here.
            </p>
          </div>
        )}

      </div>
    </AdminLayout>
  );
}
