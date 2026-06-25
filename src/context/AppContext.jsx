import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  getCurrentUser, 
  setCurrentUser as dbSetCurrentUser, 
  logoutUser as dbLogoutUser,
  getAdminUser,
  setAdminUser as dbSetAdminUser,
  logoutAdmin as dbLogoutAdmin,
  getCart,
  saveCart,
  initDB
} from '../utils/db';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [cart, setCart] = useState([]);
  const [toasts, setToasts] = useState([]);

  // Initialize DB and load session on mount
  useEffect(() => {
    initDB();
    setUser(getCurrentUser());
    setAdmin(getAdminUser());
    setCart(getCart());
  }, []);

  // Show customized toast notifications
  const showToast = (message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Auto-remove toast after 4 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Auth Operations
  const login = (userData) => {
    setUser(userData);
    setCart(getCart()); // reload cart
    showToast(`Welcome back, ${userData.name}!`);
  };

  const logout = () => {
    dbLogoutUser();
    setUser(null);
    setCart([]);
    showToast('Logged out successfully.');
  };

  const loginAdmin = (adminData) => {
    setAdmin(adminData);
    showToast('Logged in as administrator.', 'info');
  };

  const logoutAdminSession = () => {
    dbLogoutAdmin();
    setAdmin(null);
    showToast('Admin logged out.');
  };

  // Cart Operations
  const addToCart = (item) => {
    // Generate a unique ID for the cart item (since same pizza can be added with different quantities)
    // Custom pizzas are always unique
    let updatedCart = [...cart];
    
    if (item.isCustom) {
      const cartItem = {
        cartId: 'custom-' + Date.now(),
        ...item,
        quantity: item.quantity || 1
      };
      updatedCart.push(cartItem);
      showToast('Custom Pizza added to cart!');
    } else {
      // Check if item already exists in cart
      const existingIndex = updatedCart.findIndex(
        (c) => c.pizzaId === item.pizzaId && !c.isCustom
      );

      if (existingIndex !== -1) {
        updatedCart[existingIndex].quantity += (item.quantity || 1);
        showToast(`Increased quantity of ${item.name} in cart!`);
      } else {
        const cartItem = {
          cartId: 'reg-' + item.pizzaId + '-' + Date.now(),
          ...item,
          quantity: item.quantity || 1
        };
        updatedCart.push(cartItem);
        showToast(`${item.name} added to cart!`);
      }
    }
    
    setCart(updatedCart);
    saveCart(updatedCart);
  };

  const updateCartQuantity = (cartId, delta) => {
    const updatedCart = cart.map((item) => {
      if (item.cartId === cartId) {
        const newQty = item.quantity + delta;
        return { ...item, quantity: Math.max(1, newQty) };
      }
      return item;
    });
    setCart(updatedCart);
    saveCart(updatedCart);
  };

  const removeFromCart = (cartId) => {
    const itemToRemove = cart.find(c => c.cartId === cartId);
    const updatedCart = cart.filter((item) => item.cartId !== cartId);
    setCart(updatedCart);
    saveCart(updatedCart);
    if (itemToRemove) {
      showToast(`${itemToRemove.name} removed from cart.`, 'info');
    }
  };

  const clearCart = () => {
    setCart([]);
    saveCart([]);
  };

  // Coupons and Discounts State
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponCode, setCouponCode] = useState('');

  const applyCoupon = (code) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'SLICE20') {
      setDiscountPercent(20);
      setCouponCode(cleanCode);
      showToast('Coupon SLICE20 applied! 20% discount added.', 'success');
      return true;
    } else if (cleanCode === 'SLICE99') {
      setDiscountPercent(15);
      setCouponCode(cleanCode);
      showToast('Coupon SLICE99 applied! 15% discount added.', 'success');
      return true;
    } else {
      showToast('Invalid coupon code.', 'error');
      return false;
    }
  };

  const removeCoupon = () => {
    setDiscountPercent(0);
    setCouponCode('');
    showToast('Coupon removed.', 'info');
  };

  // Calculations
  const cartSubtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const discountAmount = cartSubtotal * (discountPercent / 100);
  const discountedSubtotal = cartSubtotal - discountAmount;
  const deliveryFee = cartSubtotal === 0 ? 0 : (discountedSubtotal > 30 ? 0 : 3.99); // Free delivery over $30
  const tax = discountedSubtotal * 0.08; // 8% sales tax
  const cartTotal = discountedSubtotal + deliveryFee + tax;

  return (
    <AppContext.Provider
      value={{
        user,
        admin,
        cart,
        toasts,
        cartSubtotal,
        cartCount,
        deliveryFee,
        tax,
        cartTotal,
        couponCode,
        discountPercent,
        discountAmount,
        applyCoupon,
        removeCoupon,
        login,
        logout,
        loginAdmin,
        logoutAdminSession,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        showToast,
        removeToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
