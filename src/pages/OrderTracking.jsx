import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getOrders } from '../utils/db';
import OrderProgress from '../components/OrderProgress';
import { Compass, Phone, AlertCircle, ArrowLeft, ShieldAlert, Sparkles, Bike, Home } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function OrderTracking() {
  const { orderId } = useParams();
  const { showToast } = useApp();
  const [order, setOrder] = useState(null);

  // Poll local storage every 3 seconds to capture live admin status changes
  useEffect(() => {
    const fetchOrder = () => {
      const orders = getOrders();
      const match = orders.find(o => o.id === orderId);
      if (match) {
        setOrder(match);
      }
    };

    fetchOrder();
    const interval = setInterval(fetchOrder, 3000);
    return () => clearInterval(interval);
  }, [orderId]);

  const handleCallRider = () => {
    showToast('Connecting you to our mock delivery rider...', 'info');
  };

  const handleCallSupport = () => {
    showToast('Calling SliceExpress Helpdesk: +91 87994 67476', 'info');
  };

  if (!order) {
    return (
      <div className="max-w-md mx-auto text-center py-20 px-4 space-y-4">
        <AlertCircle className="w-16 h-16 text-red-500 mx-auto animate-pulse" />
        <h2 className="text-xl font-bold text-white">Order Not Found</h2>
        <p className="text-sm text-gray-400">
          The order ID <strong>{orderId}</strong> could not be located in our system database.
        </p>
        <Link to="/menu" className="inline-block text-sm text-pizza-orange hover:underline">
          Return to Pizza Menu
        </Link>
      </div>
    );
  }

  // Calculate rider map progress percentages based on status
  let riderProgress = '10%';
  let riderDetails = 'Our kitchen team is reviewing your selection.';
  
  if (order.status === 'In Kitchen') {
    riderProgress = '35%';
    riderDetails = 'Chef is preparing dough and fresh toppings.';
  } else if (order.status === 'Out for Delivery') {
    riderProgress = '70%';
    riderDetails = 'Rider Tony is speeding your way on his motorcycle.';
  } else if (order.status === 'Delivered') {
    riderProgress = '100%';
    riderDetails = 'Order delivered. Bon Appétit!';
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-10">
      
      {/* Back button */}
      <Link to="/menu" className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors self-start">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Pizza Menu
      </Link>

      {/* Header card info */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <span className="text-[10px] uppercase font-black tracking-widest text-pizza-orange flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-pizza-gold fill-pizza-gold" /> Live Order Tracking
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
            Order <span className="text-gradient-pizza">{order.id}</span>
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Placed on {new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • Payment: {order.paymentMethod}
          </p>
        </div>

        <div className="bg-dark-900 border border-white/5 px-4 py-3 rounded-2xl">
          <span className="text-[10px] text-gray-500 block uppercase font-bold">Estimated Arrival</span>
          <span className="text-xl font-black text-white">
            {order.status === 'Delivered' ? 'Delivered' : '20 - 30 Mins'}
          </span>
        </div>
      </div>

      {/* Live progress stepper */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/5">
        <OrderProgress currentStatus={order.status} />
      </div>

      {/* Animated Mock Map Route */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/5 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Compass className="w-4 h-4 text-pizza-orange animate-spin-slow" /> Real-time Delivery Route
        </h3>
        
        {/* Map Canvas */}
        <div className="w-full h-24 bg-dark-900 border border-white/5 rounded-2xl relative overflow-hidden flex items-center px-8">
          
          {/* Grid lines in map */}
          <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]"></div>

          {/* Delivery Road Line */}
          <div className="w-full h-1.5 bg-zinc-800 rounded-full relative">
            
            {/* Completed path progress line */}
            <div 
              className="absolute left-0 top-0 h-full bg-gradient-pizza rounded-full transition-all duration-1000"
              style={{ width: riderProgress }}
            ></div>

            {/* Pizza Kitchen Icon */}
            <div className="absolute left-0 -top-2 w-5.5 h-5.5 rounded-full bg-pizza-orange flex items-center justify-center text-[10px] text-white font-bold shadow-lg shadow-pizza-500/30">
              🍳
            </div>

            {/* Destination House Icon */}
            <div className="absolute right-0 -top-2.5 w-6.5 h-6.5 rounded-xl bg-zinc-700 border border-white/10 flex items-center justify-center text-white shadow-lg">
              <Home className="w-3.5 h-3.5 text-pizza-gold" />
            </div>

            {/* Moving Rider Motorbike */}
            {order.status !== 'Delivered' && (
              <div 
                className="absolute -top-4 w-9 h-9 rounded-full bg-dark-800 border border-pizza-orange flex items-center justify-center text-pizza-orange shadow-lg shadow-pizza-500/20 transition-all duration-1000 -translate-x-1/2"
                style={{ left: riderProgress }}
              >
                <Bike className="w-5 h-5 animate-bounce" />
              </div>
            )}

          </div>

        </div>

        <p className="text-xs text-gray-400 leading-relaxed text-center italic">
          "{riderDetails}"
        </p>

      </div>

      {/* Support Details & Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Contact panel */}
        <div className="glass-panel p-6 rounded-3xl border border-white/5 flex flex-col justify-between gap-6">
          <div>
            <h3 className="font-bold text-white text-base mb-2">Need to contact us?</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              If you have any instructions for the rider or want to make changes to your order, feel free to call.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleCallRider}
              disabled={order.status === 'Delivered' || order.status === 'Order Received'}
              className="flex-grow py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-40 disabled:pointer-events-none"
            >
              <Phone className="w-4 h-4 text-pizza-orange" /> Call Rider Tony
            </button>
            <button
              onClick={handleCallSupport}
              className="flex-grow py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all"
            >
              <Phone className="w-4 h-4 text-pizza-gold" /> Call Helpdesk
            </button>
          </div>
        </div>

        {/* Order review details */}
        <div className="glass-panel p-6 rounded-3xl border border-white/5 space-y-4">
          <h3 className="font-bold text-white text-base pb-2 border-b border-white/5">Order Summary</h3>
          
          <div className="space-y-2 text-xs">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-start text-gray-300">
                <span>{item.quantity}x {item.name}</span>
                <span className="font-bold text-white">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            
            <div className="pt-2 border-t border-white/5 space-y-1 text-gray-400">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${order.subtotal.toFixed(2)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Discount</span>
                  <span>-${order.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery</span>
                <span>{order.deliveryFee === 0 ? 'Free' : `$${order.deliveryFee.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>${order.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-white font-bold pt-1 border-t border-white/5">
                <span>Paid Total</span>
                <span className="text-pizza-orange">${order.total.toFixed(2)}</span>
              </div>
            </div>

            <div className="pt-2 text-[10px] text-gray-500 leading-normal">
              <strong>Delivery Address:</strong> {order.customerAddress}
            </div>

          </div>

        </div>

      </div>

      {/* Info notice about Admin simulation */}
      <div className="p-4 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-2xl flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
        <div className="text-xs space-y-1">
          <p className="font-bold">Oasis Internship Demo Helper</p>
          <p className="leading-relaxed">
            You can test live tracking changes! Log in to the <Link to="/admin/login" className="font-black underline hover:text-white">Admin Area</Link> using <code>admin@sliceexpress.com</code> / <code>adminpassword</code>, select Order Management, and change the status of this order. The progress path above will animate in real-time!
          </p>
        </div>
      </div>

    </div>
  );
}
