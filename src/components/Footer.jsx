import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Flame, Mail, Phone, MapPin, Send, Heart } from 'lucide-react';

export default function Footer() {
  const { showToast } = useApp();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    showToast(`Thanks for subscribing! Use code SLICE99 for 15% off.`, 'success');
    setEmail('');
  };

  return (
    <footer className="bg-dark-900 border-t border-white/5 pt-16 pb-8 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-gradient-pizza flex items-center justify-center text-white shadow-lg">
                <Flame className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Slice<span className="text-gradient-pizza">Express</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Crafting premium wood-fired pizzas with artisanal ingredients and delivering them fresh, hot, and fast to your doorstep.
            </p>
            <div className="flex gap-3 pt-2">
              {['Twitter', 'Instagram', 'Facebook'].map((social) => (
                <button
                  key={social}
                  onClick={() => showToast(`Redirecting to our mock ${social}...`)}
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:bg-pizza-orange hover:text-white flex items-center justify-center text-xs transition-all duration-200"
                >
                  {social[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/menu" className="hover:text-pizza-orange transition-colors">Pizza Menu</Link>
              </li>
              <li>
                <Link to="/builder" className="hover:text-pizza-orange transition-colors">Pizza Builder</Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-pizza-orange transition-colors">Customer Login</Link>
              </li>
              <li>
                <Link to="/admin/login" className="hover:text-pizza-orange transition-colors">Admin Dashboard</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Get in Touch</h3>
            <div className="flex items-start gap-2.5 text-sm">
              <Phone className="w-4 h-4 text-pizza-orange mt-0.5 flex-shrink-0" />
              <span>+91 87994 67476</span>
            </div>
            <div className="flex items-start gap-2.5 text-sm">
              <Mail className="w-4 h-4 text-pizza-orange mt-0.5 flex-shrink-0" />
              <span>sujal.pandya0412006@gmail.com</span>
            </div>
            <div className="flex items-start gap-2.5 text-sm">
              <MapPin className="w-4 h-4 text-pizza-orange mt-0.5 flex-shrink-0" />
              <span>Lunawada, Gujarat, India</span>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Join the Club</h3>
            <p className="text-sm">Subscribe to get secret discount codes and weekly premium pizza offers.</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                placeholder="Enter email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-dark-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pizza-orange/50 transition-colors"
              />
              <button
                type="submit"
                className="bg-gradient-pizza p-3 text-white rounded-xl hover:brightness-110 shadow-lg shadow-pizza-500/10 flex-shrink-0 transition-transform hover:scale-105"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs">
            &copy; {new Date().getFullYear()} SliceExpress Pizza Inc. All rights reserved.
          </p>
          <p className="text-xs flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-pizza-orange fill-pizza-orange" /> for Oasis Internship Demo.
          </p>
        </div>
      </div>
    </footer>
  );
}
