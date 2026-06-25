import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Percent, Tag, X } from 'lucide-react';

export default function Cart() {
  const {
    user,
    cart,
    cartSubtotal,
    deliveryFee,
    tax,
    cartTotal,
    discountPercent,
    discountAmount,
    couponCode,
    applyCoupon,
    removeCoupon,
    updateCartQuantity,
    removeFromCart
  } = useApp();

  const [promoInput, setPromoInput] = useState('');
  const navigate = useNavigate();

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const success = applyCoupon(promoInput);
    if (success) {
      setPromoInput('');
    }
  };

  const handleCheckout = () => {
    if (!user) {
      navigate('/login');
    } else {
      navigate('/checkout');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto text-center py-20 px-4 flex flex-col items-center justify-center gap-6">
        <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center text-gray-500 animate-bounce-slow">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-white">Your Cart is Empty</h2>
          <p className="text-sm text-gray-400">
            Looks like you haven't added any gourmet slices to your cart yet. Let's fix that!
          </p>
        </div>
        <Link
          to="/menu"
          className="px-6 py-3 bg-gradient-pizza text-white font-bold rounded-xl hover:brightness-110 shadow-lg shadow-pizza-500/10 flex items-center gap-2"
        >
          Explore Pizza Menu
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-10">
      
      {/* Title */}
      <h1 className="text-3xl font-extrabold text-white">Your Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.cartId}
              className="glass-panel p-4 sm:p-6 rounded-3xl border border-white/5 flex flex-col sm:flex-row items-center gap-6"
            >
              {/* Item Image */}
              <div className="w-20 h-20 rounded-2xl overflow-hidden bg-dark-900 flex-shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Item Details */}
              <div className="flex-grow text-center sm:text-left space-y-1">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 justify-center sm:justify-start">
                  <h3 className="font-extrabold text-white text-lg">{item.name}</h3>
                  {item.isCustom && (
                    <span className="px-2 py-0.5 text-[9px] uppercase font-black tracking-wider text-pizza-gold bg-pizza-gold/10 border border-pizza-gold/20 rounded-md self-center">
                      Customized
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400 capitalize max-w-md">
                  {item.details}
                </p>
                <p className="text-sm font-black text-pizza-orange pt-1">
                  ${item.price.toFixed(2)} each
                </p>
              </div>

              {/* Action and Quantities */}
              <div className="flex items-center gap-5 justify-between w-full sm:w-auto shrink-0 border-t border-white/5 pt-4 sm:pt-0 sm:border-0">
                
                {/* Quantity Editor */}
                <div className="flex items-center bg-dark-950 px-2 py-1 rounded-xl border border-white/10">
                  <button
                    onClick={() => updateCartQuantity(item.cartId, -1)}
                    className="p-1 text-gray-400 hover:text-white transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-bold text-white">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateCartQuantity(item.cartId, 1)}
                    className="p-1 text-gray-400 hover:text-white transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Subtotal */}
                <span className="text-base font-black text-white w-20 text-right">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>

                {/* Trash */}
                <button
                  onClick={() => removeFromCart(item.cartId)}
                  className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                  title="Remove Item"
                >
                  <Trash2 className="w-4.5 h-4.5" />
                </button>

              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Column */}
        <div className="glass-panel p-6 rounded-3xl border border-white/5 space-y-6">
          <h2 className="text-lg font-black text-white pb-3 border-b border-white/5">Order Summary</h2>

          {/* Pricing breakdown */}
          <div className="space-y-3.5 text-sm">
            <div className="flex justify-between text-gray-400">
              <span>Subtotal</span>
              <span className="font-semibold text-white">${cartSubtotal.toFixed(2)}</span>
            </div>

            {/* Discount line if present */}
            {discountPercent > 0 && (
              <div className="flex justify-between text-emerald-400">
                <span className="flex items-center gap-1">
                  <Percent className="w-3.5 h-3.5" /> Discount ({discountPercent}%)
                </span>
                <span className="font-semibold">-${discountAmount.toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between text-gray-400">
              <span>Delivery Fee</span>
              <span className="font-semibold text-white">
                {deliveryFee === 0 ? (
                  <span className="text-emerald-400 font-bold uppercase text-xs">Free Delivery</span>
                ) : (
                  `$${deliveryFee.toFixed(2)}`
                )}
              </span>
            </div>

            <div className="flex justify-between text-gray-400">
              <span>Est. Taxes (8%)</span>
              <span className="font-semibold text-white">${tax.toFixed(2)}</span>
            </div>

            {/* Free Delivery Promo Info */}
            {cartSubtotal < 30 && (
              <div className="text-[10px] text-pizza-gold bg-pizza-gold/5 p-2 border border-pizza-gold/10 rounded-lg">
                Add <span className="font-bold">${(30 - (cartSubtotal - discountAmount)).toFixed(2)}</span> more to unlock <span className="font-bold">FREE DELIVERY</span>!
              </div>
            )}

            <div className="pt-4 border-t border-white/5 flex justify-between text-base font-black text-white">
              <span>Order Total</span>
              <span className="text-lg text-pizza-orange">${cartTotal.toFixed(2)}</span>
            </div>
          </div>

          {/* Promo code field */}
          <div className="pt-4 border-t border-white/5 space-y-2">
            <label className="text-xs font-bold text-gray-300 block">Promo Code</label>
            
            {couponCode ? (
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-3 py-2 flex items-center justify-between text-xs text-emerald-400">
                <div className="flex items-center gap-1.5 font-bold">
                  <Tag className="w-3.5 h-3.5" /> {couponCode} APPLIED
                </div>
                <button
                  onClick={removeCoupon}
                  className="text-gray-400 hover:text-white p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Try SLICE20"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  className="w-full bg-dark-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-pizza-orange/50 transition-colors uppercase"
                />
                <button
                  type="submit"
                  className="bg-white/5 border border-white/10 text-white px-4 py-2 text-xs font-bold rounded-xl hover:bg-white/10 transition-colors"
                >
                  Apply
                </button>
              </form>
            )}
          </div>

          {/* Checkout Button */}
          <button
            onClick={handleCheckout}
            className="w-full py-4 bg-gradient-pizza hover:brightness-110 font-bold rounded-xl text-white flex items-center justify-center gap-2 shadow-lg shadow-pizza-500/10 transition-all active:scale-95 text-sm"
          >
            {user ? (
              <>
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </>
            ) : (
              'Login to Checkout'
            )}
          </button>

        </div>

      </div>

    </div>
  );
}
