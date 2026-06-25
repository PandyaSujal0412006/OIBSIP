import React from 'react';
import { Link } from 'react-router-dom';
import { getPizzas } from '../utils/db';
import PizzaCard from '../components/PizzaCard';
import { Flame, Clock, Award, ShieldCheck, ArrowRight, Pizza } from 'lucide-react';

export default function Home() {
  // Get 3 featured pizzas for the landing page
  const allPizzas = getPizzas();
  const featuredPizzas = allPizzas.slice(0, 3);

  const stats = [
    { icon: Clock, title: '30 Min Delivery', desc: 'Super fast delivery or it\'s free' },
    { icon: Flame, title: 'Wood-Fired Oven', desc: 'Baked at 800°F for perfect charred crust' },
    { icon: Award, title: 'Premium Taste', desc: '100% organic toppings & mozzarella' },
    { icon: ShieldCheck, title: 'Safe & Hygienic', desc: 'Contactless prep and sealed packaging' },
  ];

  const offers = [
    { code: 'SLICE20', discount: '20% OFF', title: 'Welcome Special', desc: 'On your first order above $15', color: 'from-amber-600 to-orange-500' },
    { code: 'FREE30', discount: 'FREE DELIVERY', title: 'Midweek Madness', desc: 'Get free delivery on orders above $30', color: 'from-red-600 to-pink-500' },
  ];

  return (
    <div className="flex flex-col gap-20 pb-20 overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center pt-10">
        {/* Glow Effects in Background */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pizza-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-pizza-orange/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="space-y-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pizza-orange/10 border border-pizza-orange/20 text-xs font-black tracking-widest text-pizza-orange uppercase">
              <Flame className="w-4 h-4 text-pizza-orange" /> #1 Gourmet Delivery in Town
            </span>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-none text-white">
              Wood-Fired.<br />
              Artisanal.<br />
              Ready in <span className="text-gradient-pizza">30 Mins</span>.
            </h1>
            
            <p className="text-lg text-gray-300 max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium">
              Indulge in artisanal pizzas baked to charred perfection, made with imported Italian flour, vine-ripened tomatoes, and creamy mozzarella.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
              <Link
                to="/menu"
                className="px-8 py-4 bg-gradient-pizza text-white font-bold rounded-2xl hover:brightness-110 shadow-lg shadow-pizza-500/25 transition-all text-center flex items-center justify-center gap-2 group"
              >
                Order Pizza Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                to="/builder"
                className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all text-center flex items-center justify-center gap-2"
              >
                <Pizza className="w-5 h-5 text-pizza-orange" />
                Custom Builder
              </Link>
            </div>
          </div>

          {/* Hero Right Image */}
          <div className="flex justify-center relative">
            <div className="absolute inset-0 bg-gradient-pizza rounded-full blur-[100px] opacity-10 scale-95 pointer-events-none"></div>
            <div className="relative w-80 h-80 sm:w-[450px] sm:h-[450px]">
              <img
                src="https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=700&q=80"
                alt="SliceExpress Gourmet Pizza"
                className="w-full h-full object-cover rounded-full shadow-2xl border-4 border-white/5 animate-spin-slow"
                style={{
                  boxShadow: '0 25px 60px -15px rgba(255, 107, 0, 0.4)'
                }}
              />
              
              {/* Floating review card */}
              <div className="absolute -bottom-4 -left-4 glass-panel p-4 rounded-2xl flex items-center gap-3 max-w-[200px] border border-white/10 shadow-2xl animate-bounce-slow">
                <span className="text-3xl">🔥</span>
                <div>
                  <p className="text-xs font-black text-white">4.9 Star Rating</p>
                  <p className="text-[10px] text-gray-400">Over 50,000+ local deliveries completed!</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Offers / Pizza Banners */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {offers.map((offer) => (
            <div
              key={offer.code}
              className={`relative overflow-hidden rounded-3xl p-8 bg-gradient-to-r ${offer.color} text-white flex flex-col justify-between min-h-[220px] shadow-xl group hover:shadow-2xl transition-all duration-300`}
            >
              <div className="absolute top-0 right-0 translate-x-12 -translate-y-12 w-44 h-44 rounded-full bg-white/10 pointer-events-none"></div>
              
              <div className="space-y-2">
                <span className="text-xs font-extrabold tracking-widest bg-black/20 px-3 py-1 rounded-full uppercase">
                  {offer.discount}
                </span>
                <h3 className="text-2xl font-black tracking-tight">{offer.title}</h3>
                <p className="text-sm text-white/80 max-w-xs">{offer.desc}</p>
              </div>

              <div className="flex items-center justify-between pt-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-white/60 block">Coupon Code</span>
                  <span className="font-mono font-black text-xl tracking-wider select-all">{offer.code}</span>
                </div>
                <Link
                  to="/menu"
                  className="px-5 py-2.5 bg-white text-black font-bold text-xs rounded-xl shadow-md hover:scale-105 active:scale-95 transition-all"
                >
                  Claim Offer
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-dark-900/50 py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="glass-panel p-6 rounded-2xl flex items-start gap-4">
                  <div className="p-3 bg-pizza-orange/10 rounded-xl text-pizza-orange">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">{stat.title}</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">{stat.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Pizzas Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-10">
        <div className="text-center space-y-3">
          <span className="text-xs font-black tracking-widest text-pizza-orange uppercase">Customer Favorites</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Our Signature Pizzas</h2>
          <p className="text-sm text-gray-400 max-w-md mx-auto">
            Choose from our award-winning woodfired combinations, freshly baked to bring out maximum flavor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredPizzas.map((pizza) => (
            <PizzaCard key={pizza.id} pizza={pizza} />
          ))}
        </div>

        <div className="text-center pt-4">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-sm font-bold text-pizza-orange hover:text-white transition-colors group"
          >
            View Full Menu
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
      
    </div>
  );
}
