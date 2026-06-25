import React from 'react';
import { useApp } from '../context/AppContext';
import { Star, Clock, ShoppingCart, AlertTriangle } from 'lucide-react';

export default function PizzaCard({ pizza }) {
  const { addToCart } = useApp();

  const handleAdd = () => {
    if (pizza.stock <= 0) return;
    addToCart({
      pizzaId: pizza.id,
      name: pizza.name,
      price: pizza.price,
      image: pizza.image,
      isCustom: false,
      details: 'Regular crust & classic toppings'
    });
  };

  const isLowStock = pizza.stock > 0 && pizza.stock < 5;
  const isOutOfStock = pizza.stock <= 0;

  return (
    <div className="glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col h-full relative group">
      
      {/* Stock & Category Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        <span className={`px-2.5 py-1 text-[10px] uppercase font-black tracking-widest rounded-lg ${
          pizza.category === 'veg' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'
        }`}>
          {pizza.category === 'veg' ? 'Veg' : 'Non-Veg'}
        </span>
        
        {isOutOfStock && (
          <span className="px-2.5 py-1 text-[10px] uppercase font-black tracking-widest rounded-lg bg-red-600 text-white shadow-lg animate-pulse">
            Sold Out
          </span>
        )}

        {isLowStock && (
          <span className="px-2.5 py-1 text-[10px] uppercase font-black tracking-widest rounded-lg bg-pizza-gold text-dark-900 font-bold flex items-center gap-1 shadow-lg">
            <AlertTriangle className="w-3 h-3" /> Only {pizza.stock} Left!
          </span>
        )}
      </div>

      {/* Pizza Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-dark-900">
        <img
          src={pizza.image}
          alt={pizza.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent opacity-70"></div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex flex-col flex-grow">
        
        {/* Rating and Prep Time */}
        <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-pizza-gold fill-pizza-gold" />
            <span className="font-semibold text-gray-200">{pizza.rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4 text-pizza-orange" />
            <span>{pizza.prepTime}</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-white group-hover:text-pizza-orange transition-colors mb-2">
          {pizza.name}
        </h3>

        <p className="text-xs text-gray-400 leading-relaxed line-clamp-2 flex-grow mb-4">
          {pizza.description}
        </p>

        {/* Pricing and Action */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/5">
          <div>
            <span className="text-xs text-gray-500 block">Price</span>
            <span className="text-xl font-black text-white">${pizza.price.toFixed(2)}</span>
          </div>

          <button
            onClick={handleAdd}
            disabled={isOutOfStock}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm shadow-md transition-all duration-300 ${
              isOutOfStock
                ? 'bg-white/5 border border-white/10 text-gray-500 cursor-not-allowed'
                : 'bg-gradient-pizza text-white hover:brightness-110 hover:shadow-pizza-500/20 active:scale-95'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>

      </div>
      
    </div>
  );
}
