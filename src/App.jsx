import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

// Layouts & Global Components
import Header from './components/Header';
import Footer from './components/Footer';
import ToastContainer from './components/ToastContainer';

// Customer Facing Pages
import Home from './pages/Home';
import PizzaMenu from './pages/PizzaMenu';
import PizzaBuilder from './pages/PizzaBuilder';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderTracking from './pages/OrderTracking';
import Login from './pages/Login';
import Register from './pages/Register';

// Admin Facing Pages
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminInventory from './pages/AdminInventory';
import AdminOrders from './pages/AdminOrders';

// Common wrapper layout for customer-facing pages
const CustomerLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-dark-950 text-gray-100">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <ToastContainer />
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          
          {/* Customer Facing Routes (wrapped in header/footer layout) */}
          <Route element={<CustomerLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<PizzaMenu />} />
            <Route path="/builder" element={<PizzaBuilder />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/tracking/:orderId" element={<OrderTracking />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* Admin Facing Routes (rendered standalone with their own overlays) */}
          <Route path="/admin/login" element={
            <>
              <AdminLogin />
              <ToastContainer />
            </>
          } />
          
          <Route path="/admin/dashboard" element={
            <>
              <AdminDashboard />
              <ToastContainer />
            </>
          } />
          
          <Route path="/admin/inventory" element={
            <>
              <AdminInventory />
              <ToastContainer />
            </>
          } />
          
          <Route path="/admin/orders" element={
            <>
              <AdminOrders />
              <ToastContainer />
            </>
          } />

          {/* Catch-all fallback */}
          <Route path="*" element={
            <div className="min-h-screen bg-dark-950 flex flex-col items-center justify-center gap-4 text-center">
              <span className="text-5xl">🍕</span>
              <h1 className="text-3xl font-black text-white">404 - Page Not Found</h1>
              <p className="text-sm text-gray-400">The gourmet slice you are looking for does not exist.</p>
              <a href="/" className="px-5 py-2.5 bg-gradient-pizza text-white font-bold text-xs rounded-xl">
                Go back Home
              </a>
            </div>
          } />

        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
