import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { createOrder } from '../utils/db';
import { CreditCard, Truck, ShieldCheck, MapPin, Phone, User, CheckCircle2 } from 'lucide-react';

export default function Checkout() {
  const {
    user,
    cart,
    cartTotal,
    cartSubtotal,
    deliveryFee,
    tax,
    discountAmount,
    couponCode,
    clearCart,
    showToast
  } = useApp();

  const navigate = useNavigate();

  // Redirect if cart is empty
  useEffect(() => {
    if (cart.length === 0) {
      navigate('/cart');
    }
  }, [cart, navigate]);

  // Form states
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.address || '');
  const [paymentMethod, setPaymentMethod] = useState('card'); // card, cod
  
  // Fake card details
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Payment statuses
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone || !address) {
      showToast('Please fill out all delivery details.', 'error');
      return;
    }

    if (paymentMethod === 'card' && (!cardNumber || !cardExpiry || !cardCvv)) {
      showToast('Please complete card information.', 'error');
      return;
    }

    setProcessing(true);

    // Simulate Fake Payment Flow
    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
      showToast('Payment Successful! Processing order...', 'success');

      // Create Order
      setTimeout(() => {
        const orderData = {
          items: cart.map(item => ({
            pizzaId: item.pizzaId || null,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            isCustom: item.isCustom,
            details: item.details
          })),
          customerName: name,
          customerEmail: user?.email || 'guest@sliceexpress.com',
          customerPhone: phone,
          customerAddress: address,
          paymentMethod: paymentMethod === 'card' ? 'Credit/Debit Card' : 'Cash on Delivery',
          subtotal: cartSubtotal,
          discount: discountAmount,
          deliveryFee: deliveryFee,
          tax: tax,
          total: cartTotal
        };

        const newOrder = createOrder(orderData);
        clearCart(); // clear cart state
        
        // Navigate to live tracking page
        navigate(`/tracking/${newOrder.id}`);
      }, 1500);

    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative flex flex-col gap-10">
      
      {/* Background blur */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-pizza-orange/5 rounded-full blur-[100px] pointer-events-none"></div>

      <h1 className="text-3xl font-extrabold text-white">Checkout Details</h1>

      {/* Fake payment overlay */}
      {processing && (
        <div className="fixed inset-0 bg-black/85 z-50 flex flex-col items-center justify-center gap-4">
          <div className="w-16 h-16 border-4 border-pizza-orange border-t-transparent rounded-full animate-spin"></div>
          <h2 className="text-xl font-bold text-white tracking-wide">Processing Secure Payment...</h2>
          <p className="text-xs text-gray-400">Please do not refresh or close this tab.</p>
        </div>
      )}

      {success && (
        <div className="fixed inset-0 bg-black/85 z-50 flex flex-col items-center justify-center gap-4">
          <div className="w-20 h-20 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center animate-bounce">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h2 className="text-2xl font-black text-white">Payment Successful!</h2>
          <p className="text-xs text-gray-400">Redirecting to Live Order Tracking...</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        
        {/* Left Columns: Delivery & Payment */}
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-8">
          
          {/* Delivery Details Card */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/5 space-y-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-pizza-orange" /> Delivery Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recipient Name"
                    className="w-full bg-dark-950 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-pizza-orange/50 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Contact Number"
                    className="w-full bg-dark-950 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-pizza-orange/50 transition-colors"
                  />
                </div>
              </div>

            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400">Delivery Address</label>
              <textarea
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Full delivery location details (Apartment, Block, Street, Zip)"
                rows="3"
                className="w-full bg-dark-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pizza-orange/50 transition-colors resize-none"
              ></textarea>
            </div>
          </div>

          {/* Payment Method Card */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/5 space-y-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-pizza-orange" /> Payment Methods
            </h2>

            {/* Selection Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div
                onClick={() => setPaymentMethod('card')}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                  paymentMethod === 'card'
                    ? 'bg-pizza-orange/10 border-pizza-orange text-white'
                    : 'bg-dark-950/50 border-white/5 text-gray-400 hover:border-white/10'
                }`}
              >
                <CreditCard className="w-5 h-5 shrink-0 text-pizza-orange" />
                <div>
                  <h4 className="text-sm font-bold">Credit/Debit Card</h4>
                  <p className="text-[10px] text-gray-500 mt-0.5">Pay securely now</p>
                </div>
              </div>

              <div
                onClick={() => setPaymentMethod('cod')}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                  paymentMethod === 'cod'
                    ? 'bg-pizza-orange/10 border-pizza-orange text-white'
                    : 'bg-dark-950/50 border-white/5 text-gray-400 hover:border-white/10'
                }`}
              >
                <Truck className="w-5 h-5 shrink-0 text-pizza-orange" />
                <div>
                  <h4 className="text-sm font-bold">Cash on Delivery</h4>
                  <p className="text-[10px] text-gray-500 mt-0.5">Pay in cash on arrival</p>
                </div>
              </div>

            </div>

            {/* Card Inputs Mock */}
            {paymentMethod === 'card' && (
              <div className="space-y-4 pt-4 border-t border-white/5 animate-fade-in">
                
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400">Cardholder Number</label>
                  <input
                    type="text"
                    required={paymentMethod === 'card'}
                    maxLength="19"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                    placeholder="4000 1234 5678 9010"
                    className="w-full bg-dark-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pizza-orange/50 transition-colors font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400">Expiry Date</label>
                    <input
                      type="text"
                      required={paymentMethod === 'card'}
                      maxLength="5"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="MM/YY"
                      className="w-full bg-dark-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pizza-orange/50 transition-colors font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400">CVV Code</label>
                    <input
                      type="password"
                      required={paymentMethod === 'card'}
                      maxLength="3"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      placeholder="•••"
                      className="w-full bg-dark-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pizza-orange/50 transition-colors font-mono"
                    />
                  </div>

                </div>
              </div>
            )}

            {paymentMethod === 'cod' && (
              <div className="p-4 bg-pizza-orange/5 border border-pizza-orange/10 rounded-xl text-xs text-pizza-orange leading-relaxed">
                Note: Please prepare exact change of <span className="font-bold">${cartTotal.toFixed(2)}</span> for our delivery rider. A signature will be required.
              </div>
            )}

          </div>

          <button
            type="submit"
            className="w-full py-4 bg-gradient-pizza hover:brightness-110 font-bold rounded-2xl text-white flex items-center justify-center gap-2 shadow-lg shadow-pizza-500/25 transition-all text-base"
          >
            {paymentMethod === 'card' ? 'Pay Now & Complete Order' : 'Place Cash Order'}
          </button>

        </form>

        {/* Right Columns: Summary */}
        <div className="glass-panel p-6 rounded-3xl border border-white/5 space-y-6">
          <h2 className="text-lg font-bold text-white pb-3 border-b border-white/5">Summary ({cart.length} Slices)</h2>

          {/* Items checklist */}
          <div className="max-h-56 overflow-y-auto space-y-3 pr-1">
            {cart.map((item) => (
              <div key={item.cartId} className="flex justify-between items-start text-xs gap-3">
                <span className="text-gray-400 font-medium">
                  {item.quantity}x <span className="text-white font-bold">{item.name}</span>
                  <span className="block text-[10px] text-gray-500 truncate max-w-[160px]">{item.details}</span>
                </span>
                <span className="text-white font-bold shrink-0">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          {/* Checkout Totals */}
          <div className="pt-4 border-t border-white/5 space-y-2 text-xs">
            
            <div className="flex justify-between text-gray-400">
              <span>Subtotal</span>
              <span>${cartSubtotal.toFixed(2)}</span>
            </div>

            {discountAmount > 0 && (
              <div className="flex justify-between text-emerald-400 font-bold">
                <span>Coupon ({couponCode})</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between text-gray-400">
              <span>Delivery Fee</span>
              <span>{deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}</span>
            </div>

            <div className="flex justify-between text-gray-400">
              <span>Estimated Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>

            <div className="pt-4 border-t border-white/5 flex justify-between text-sm font-black text-white">
              <span>Payable Total</span>
              <span className="text-pizza-orange text-base">${cartTotal.toFixed(2)}</span>
            </div>

          </div>

          {/* Security guarantee */}
          <div className="pt-4 border-t border-white/5 flex items-center justify-center gap-2 text-[10px] text-gray-500 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-500" /> 256-bit Secure SSL Mock Encryption
          </div>

        </div>

      </div>

    </div>
  );
}
