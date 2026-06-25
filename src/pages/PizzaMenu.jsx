import React, { useState, useEffect } from 'react';
import { getPizzas } from '../utils/db';
import PizzaCard from '../components/PizzaCard';
import { Search, SlidersHorizontal, Pizza, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PizzaMenu() {
  const [pizzas, setPizzas] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all'); // all, veg, non-veg
  const [sortBy, setSortBy] = useState('default'); // default, price-asc, price-desc, rating

  // Reload pizzas from localstorage on mount
  useEffect(() => {
    setPizzas(getPizzas());
  }, []);

  // Filter & Sort Logic
  const filteredPizzas = pizzas
    .filter(pizza => {
      const matchesSearch = pizza.name.toLowerCase().includes(search.toLowerCase()) ||
                            pizza.description.toLowerCase().includes(search.toLowerCase());
      
      if (category === 'all') return matchesSearch;
      if (category === 'veg') return matchesSearch && pizza.category === 'veg';
      if (category === 'non-veg') return matchesSearch && pizza.category === 'non-veg';
      return matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // default order
    });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-10">
      
      {/* Title */}
      <div className="text-center space-y-2">
        <span className="text-xs font-black tracking-widest text-pizza-orange uppercase">Fresh & Hot Menu</span>
        <h1 className="text-4xl font-extrabold text-white sm:text-5xl">Explore Our Pizzas</h1>
        <p className="text-sm text-gray-400 max-w-lg mx-auto">
          From the classics to our signature recipes, find the perfect slice to satisfy your cravings.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel p-4 rounded-2xl border border-white/5 flex flex-col lg:flex-row gap-4 items-center justify-between">
        
        {/* Search */}
        <div className="relative w-full lg:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search pizza names or ingredients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-dark-950 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-pizza-orange/50 transition-colors placeholder:text-gray-500"
          />
        </div>

        {/* Filters & Sorting */}
        <div className="flex flex-wrap gap-3 w-full lg:w-auto items-center justify-end">
          
          {/* Category Selection */}
          <div className="flex bg-dark-950 p-1 rounded-xl border border-white/5">
            {[
              { id: 'all', label: 'All' },
              { id: 'veg', label: 'Vegetarian' },
              { id: 'non-veg', label: 'Meat & Chicken' },
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  category === cat.id
                    ? 'bg-gradient-pizza text-white shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Sort selection */}
          <div className="relative flex items-center bg-dark-950 px-3 py-2 rounded-xl border border-white/5">
            <SlidersHorizontal className="w-4 h-4 text-gray-500 mr-2" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-xs font-semibold text-gray-200 focus:outline-none cursor-pointer pr-4"
            >
              <option value="default" className="bg-dark-900">Default Sort</option>
              <option value="price-asc" className="bg-dark-900">Price: Low to High</option>
              <option value="price-desc" className="bg-dark-900">Price: High to Low</option>
              <option value="rating" className="bg-dark-900">Best Rated</option>
            </select>
          </div>

        </div>

      </div>

      {/* Main Pizzas Grid */}
      {filteredPizzas.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPizzas.map((pizza) => (
            <PizzaCard key={pizza.id} pizza={pizza} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 glass-panel rounded-3xl border border-white/5 space-y-4">
          <span className="text-4xl">🍕</span>
          <h3 className="text-lg font-bold text-white">No pizzas match your criteria</h3>
          <p className="text-xs text-gray-400 max-w-xs mx-auto">
            Try adjusting your filters, searching for something else, or build your own custom pizza!
          </p>
        </div>
      )}

      {/* Pizza Builder Call-out Banner */}
      <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-dark border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 mt-10">
        <div className="absolute top-0 left-0 w-80 h-80 bg-pizza-500/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-pizza-orange/10 border border-pizza-orange/20 flex items-center justify-center text-pizza-orange">
            <Pizza className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Craving something unique?</h3>
            <p className="text-xs text-gray-400">Choose your base, sauce, cheese, and vegetables with our custom builder wizard.</p>
          </div>
        </div>
        <Link
          to="/builder"
          className="px-6 py-3.5 bg-gradient-pizza text-white font-bold text-sm rounded-xl hover:brightness-110 shadow-lg shadow-pizza-500/10 flex items-center gap-2 group transition-all"
        >
          Design Your Own Pizza
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

    </div>
  );
}
