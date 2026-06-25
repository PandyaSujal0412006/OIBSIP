import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Layers, ChevronRight, ChevronLeft, ShoppingCart, HelpCircle, AlertCircle } from 'lucide-react';

const BASES = [
  { id: 'Hand Tossed', name: 'Classic Hand Tossed', price: 0.00, desc: 'Traditional crispy-on-the-outside, soft-on-the-inside crust.', color: 'bg-amber-100 border-amber-300' },
  { id: 'Thin Crust', name: 'Crispy Thin Crust', price: 1.00, desc: 'Super thin, light and extra crispy crust.', color: 'bg-yellow-50 border-amber-200' },
  { id: 'Cheese Burst', name: 'Ultimate Cheese Burst', price: 3.00, desc: 'Stuffed with liquid gold cheese cream.', color: 'bg-amber-200 border-yellow-400' },
  { id: 'Pan', name: 'Golden Pan Pizza', price: 1.50, desc: 'Thick, butter-crusted deep dish pan crust.', color: 'bg-yellow-600/75 border-amber-500' },
  { id: 'Wheat', name: 'Healthy Whole Wheat', price: 2.00, desc: '100% whole wheat crust, rich in fiber.', color: 'bg-amber-700/60 border-amber-800' }
];

const SAUCES = [
  { id: 'Tomato', name: 'Signature Tomato Marinara', price: 0.00, desc: 'Slow-simmered vine-ripened tomatoes & herbs.', color: 'bg-red-600' },
  { id: 'BBQ', name: 'Smokey Hickory BBQ', price: 0.00, desc: 'Sweet, smoky and tangy BBQ base.', color: 'bg-amber-900' },
  { id: 'Peri Peri', name: 'Fiery Peri Peri', price: 0.00, desc: 'African red chili base with hot kick.', color: 'bg-orange-600' },
  { id: 'Garlic', name: 'Creamy Garlic Alfred', price: 0.50, desc: 'Rich white garlic butter parmesan glaze.', color: 'bg-yellow-50' },
  { id: 'Spicy', name: 'Spicy Sichuan Chilli', price: 0.00, desc: 'Infused chili oil and black pepper kick.', color: 'bg-rose-700' }
];

const CHEESES = [
  { id: 'Mozzarella', name: 'Classic Mozzarella', price: 1.50, desc: 'Mild, creamy and extra stringy cheese pull.' },
  { id: 'Cheddar', name: 'Sharp Cheddar Blend', price: 2.00, desc: 'A rich, bold yellow cheddar melted mix.' },
  { id: 'Parmesan', name: 'Artisanal Parmesan', price: 2.00, desc: 'Shaved gourmet aged parmesan sprinkle.' }
];

const VEGETABLES = [
  { id: 'Onion', name: 'Red Onions', price: 0.50, desc: 'Crispy sliced sweet red onion rings.', color: 'border-purple-600 text-purple-400 bg-purple-950/40' },
  { id: 'Capsicum', name: 'Green Bell Peppers', price: 0.50, desc: 'Fresh green capsicum julienne slices.', color: 'border-emerald-600 text-emerald-400 bg-emerald-950/40' },
  { id: 'Corn', name: 'Golden Sweet Corn', price: 0.75, desc: 'Juicy kernels of natural sweet corn.', color: 'border-yellow-500 text-yellow-400 bg-yellow-950/40' },
  { id: 'Mushroom', name: 'Roast Portobello', price: 1.00, desc: 'Earthy sliced roasted mushrooms.', color: 'border-stone-500 text-stone-300 bg-stone-900/40' },
  { id: 'Olive', name: 'Sliced Black Olives', price: 1.00, desc: 'Imported pitted Spanish black olives.', color: 'border-zinc-800 text-zinc-400 bg-zinc-950/40' }
];

const BASE_PRICE = 9.99;

export default function PizzaBuilder() {
  const { addToCart } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  // Custom Pizza Selections
  const [selectedBase, setSelectedBase] = useState(BASES[0]);
  const [selectedSauce, setSelectedSauce] = useState(SAUCES[0]);
  const [selectedCheese, setSelectedCheese] = useState(CHEESES[0]);
  const [selectedVeggies, setSelectedVeggies] = useState([]);

  // Calculate pricing
  const veggiesPrice = selectedVeggies.reduce((sum, v) => sum + v.price, 0);
  const currentPrice = BASE_PRICE + selectedBase.price + selectedSauce.price + selectedCheese.price + veggiesPrice;

  const toggleVeggie = (veg) => {
    if (selectedVeggies.some(v => v.id === veg.id)) {
      setSelectedVeggies(selectedVeggies.filter(v => v.id !== veg.id));
    } else {
      setSelectedVeggies([...selectedVeggies, veg]);
    }
  };

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleAddToCart = () => {
    // Generate text details for cart
    const toppingsList = selectedVeggies.map(v => v.id).join(', ');
    const desc = `${selectedBase.id}, ${selectedSauce.id} Sauce, ${selectedCheese.id} Cheese${toppingsList ? `, Toppings: ${toppingsList}` : ''}`;
    
    addToCart({
      name: 'Custom Gourmet Pizza',
      price: currentPrice,
      image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=600&q=80',
      isCustom: true,
      customization: {
        base: selectedBase.id,
        sauce: selectedSauce.id,
        cheese: selectedCheese.id,
        veggies: selectedVeggies.map(v => v.id)
      },
      details: desc
    });
    
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-8">
      
      {/* Title */}
      <div className="text-center space-y-2">
        <span className="text-xs font-black tracking-widest text-pizza-orange uppercase">Creative Kitchen</span>
        <h1 className="text-4xl font-extrabold text-white">Pizza Builder Wizard</h1>
        <p className="text-sm text-gray-400 max-w-md mx-auto">
          Unleash your inner chef! Handcraft your custom pizza step-by-step and watch it build in real time.
        </p>
      </div>

      {/* Steps indicator */}
      <div className="flex justify-between items-center max-w-xl w-full mx-auto bg-dark-900 border border-white/5 p-2.5 rounded-2xl">
        {[
          { num: 1, name: 'Crust' },
          { num: 2, name: 'Sauce' },
          { num: 3, name: 'Cheese' },
          { num: 4, name: 'Veggies' },
        ].map((s) => (
          <button
            key={s.num}
            onClick={() => setStep(s.num)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              step === s.num
                ? 'bg-gradient-pizza text-white shadow-md'
                : step > s.num
                  ? 'text-pizza-orange bg-pizza-orange/5'
                  : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <span className="w-5 h-5 rounded-full bg-black/20 flex items-center justify-center text-[10px]">
              {s.num}
            </span>
            <span className="hidden sm:inline">{s.name}</span>
          </button>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
        
        {/* Left Side: Real-time Visual Pizza Canvas */}
        <div className="glass-panel rounded-3xl p-8 border border-white/5 flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden bg-gradient-dark">
          
          <div className="absolute top-4 left-4 flex items-center gap-1.5 text-xs text-gray-500">
            <Layers className="w-4 h-4 text-pizza-orange" /> Real-time Culinary Preview
          </div>

          {/* Pizza Frame */}
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full flex items-center justify-center select-none shadow-2xl transition-transform duration-500">
            
            {/* Base/Crust Layer */}
            <div className={`w-full h-full rounded-full border-8 border-amber-950/70 shadow-2xl flex items-center justify-center transition-colors duration-500 ${selectedBase.color}`}>
              
              {/* Crust bubble details */}
              <div className="w-full h-full rounded-full border-4 border-dashed border-black/5 flex items-center justify-center relative">
                
                {/* Sauce Layer */}
                <div className={`w-[85%] h-[85%] rounded-full absolute shadow-inner transition-colors duration-500 ${selectedSauce.color} opacity-90`}>
                  
                  {/* Cheese Melt Layer */}
                  <div className={`w-full h-full rounded-full absolute bg-yellow-100/70 border border-yellow-200/50 mix-blend-color-burn opacity-80 ${
                    selectedCheese.id === 'Cheddar' ? 'bg-amber-400/80' : selectedCheese.id === 'Parmesan' ? 'bg-amber-100/60' : 'bg-yellow-50/80'
                  }`}>
                    
                    {/* SVG Toppings Layer */}
                    <svg className="w-full h-full absolute inset-0 z-20 pointer-events-none" viewBox="0 0 100 100">
                      
                      {/* Onion Toppings */}
                      {selectedVeggies.some(v => v.id === 'Onion') && (
                        <>
                          <circle cx="35" cy="30" r="4" stroke="#d946ef" strokeWidth="1.5" fill="none" opacity="0.8" />
                          <circle cx="65" cy="35" r="4" stroke="#d946ef" strokeWidth="1.5" fill="none" opacity="0.8" />
                          <circle cx="50" cy="65" r="4" stroke="#d946ef" strokeWidth="1.5" fill="none" opacity="0.8" />
                          <circle cx="45" cy="45" r="4" stroke="#d946ef" strokeWidth="1.5" fill="none" opacity="0.8" />
                          <circle cx="62" cy="68" r="4" stroke="#d946ef" strokeWidth="1.5" fill="none" opacity="0.8" />
                        </>
                      )}

                      {/* Capsicum Toppings */}
                      {selectedVeggies.some(v => v.id === 'Capsicum') && (
                        <>
                          <rect x="25" y="42" width="2" height="6" rx="0.5" fill="#10b981" transform="rotate(30 25 42)" />
                          <rect x="58" y="24" width="2" height="6" rx="0.5" fill="#10b981" transform="rotate(-40 58 24)" />
                          <rect x="70" y="55" width="2" height="6" rx="0.5" fill="#10b981" transform="rotate(15 70 55)" />
                          <rect x="35" y="68" width="2" height="6" rx="0.5" fill="#10b981" transform="rotate(95 35 68)" />
                        </>
                      )}

                      {/* Corn Toppings */}
                      {selectedVeggies.some(v => v.id === 'Corn') && (
                        <>
                          <circle cx="40" cy="22" r="2" fill="#fbbf24" />
                          <circle cx="28" cy="52" r="2" fill="#fbbf24" />
                          <circle cx="60" cy="50" r="2" fill="#fbbf24" />
                          <circle cx="52" cy="72" r="2" fill="#fbbf24" />
                          <circle cx="74" cy="30" r="2" fill="#fbbf24" />
                        </>
                      )}

                      {/* Mushroom Toppings */}
                      {selectedVeggies.some(v => v.id === 'Mushroom') && (
                        <>
                          {/* Sliced mushrooms represented by small path curves */}
                          <path d="M 48,26 A 2,2 0 0 1 52,26 L 52,29 L 48,29 Z" fill="#d6d3d1" />
                          <path d="M 32,58 A 2,2 0 0 1 36,58 L 36,61 L 32,61 Z" fill="#d6d3d1" transform="rotate(45 34 60)" />
                          <path d="M 68,48 A 2,2 0 0 1 72,48 L 72,51 L 68,51 Z" fill="#d6d3d1" transform="rotate(-25 70 50)" />
                        </>
                      )}

                      {/* Olive Toppings */}
                      {selectedVeggies.some(v => v.id === 'Olive') && (
                        <>
                          <circle cx="33" cy="33" r="1.8" fill="#18181b" stroke="#71717a" strokeWidth="0.5" />
                          <circle cx="68" cy="28" r="1.8" fill="#18181b" stroke="#71717a" strokeWidth="0.5" />
                          <circle cx="52" cy="54" r="1.8" fill="#18181b" stroke="#71717a" strokeWidth="0.5" />
                          <circle cx="42" cy="74" r="1.8" fill="#18181b" stroke="#71717a" strokeWidth="0.5" />
                          <circle cx="68" cy="62" r="1.8" fill="#18181b" stroke="#71717a" strokeWidth="0.5" />
                        </>
                      )}

                    </svg>

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* Bottom active customization detail status */}
          <div className="mt-8 text-center space-y-1">
            <p className="text-xs text-gray-400 font-medium">Your current selection:</p>
            <p className="text-sm font-bold text-white uppercase tracking-wide">
              {selectedBase.id} crust • {selectedSauce.id} sauce • {selectedCheese.id} cheese
            </p>
            <p className="text-xs text-pizza-orange font-semibold">
              {selectedVeggies.length > 0 ? `Toppings: ${selectedVeggies.map(v => v.id).join(', ')}` : 'No veggie toppings chosen yet'}
            </p>
          </div>

        </div>

        {/* Right Side: Step Configurator */}
        <div className="flex flex-col justify-between glass-panel rounded-3xl p-6 md:p-8 border border-white/5 relative">
          
          <div className="space-y-6">
            
            {/* Step Header */}
            <div>
              <span className="text-xs font-bold text-pizza-orange block uppercase tracking-wider">Step {step} of 4</span>
              <h2 className="text-2xl font-black text-white">
                {step === 1 && 'Choose Pizza Crust Base'}
                {step === 2 && 'Select Signature Sauce'}
                {step === 3 && 'Choose Melted Cheese'}
                {step === 4 && 'Load Vegetable Toppings'}
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                {step === 1 && 'Select the base thickness, dough style, and crunch factors.'}
                {step === 2 && 'Our sauces are house-made using fresh premium ingredients daily.'}
                {step === 3 && 'Select a base cheese coating. Mozzarella is recommended.'}
                {step === 4 && 'Pick fresh crunchy veggies. Each selection costs an additional $0.75.'}
              </p>
            </div>

            {/* Step Selection List */}
            <div className="space-y-3 overflow-y-auto max-h-[300px] pr-2">
              
              {/* STEP 1: BASES */}
              {step === 1 && BASES.map((b) => (
                <div
                  key={b.id}
                  onClick={() => setSelectedBase(b)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex justify-between items-center gap-4 ${
                    selectedBase.id === b.id
                      ? 'bg-pizza-orange/10 border-pizza-orange'
                      : 'bg-dark-950/50 border-white/5 hover:border-white/10'
                  }`}
                >
                  <div>
                    <h4 className="text-sm font-bold text-white">{b.name}</h4>
                    <p className="text-[11px] text-gray-400 mt-0.5">{b.desc}</p>
                  </div>
                  <span className="text-sm font-black text-white shrink-0">
                    {b.price === 0 ? 'Free' : `+$${b.price.toFixed(2)}`}
                  </span>
                </div>
              ))}

              {/* STEP 2: SAUCES */}
              {step === 2 && SAUCES.map((s) => (
                <div
                  key={s.id}
                  onClick={() => setSelectedSauce(s)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex justify-between items-center gap-4 ${
                    selectedSauce.id === s.id
                      ? 'bg-pizza-orange/10 border-pizza-orange'
                      : 'bg-dark-950/50 border-white/5 hover:border-white/10'
                  }`}
                >
                  <div>
                    <h4 className="text-sm font-bold text-white">{s.name}</h4>
                    <p className="text-[11px] text-gray-400 mt-0.5">{s.desc}</p>
                  </div>
                  <span className="text-sm font-black text-white shrink-0">
                    {s.price === 0 ? 'Free' : `+$${s.price.toFixed(2)}`}
                  </span>
                </div>
              ))}

              {/* STEP 3: CHEESE */}
              {step === 3 && CHEESES.map((c) => (
                <div
                  key={c.id}
                  onClick={() => setSelectedCheese(c)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex justify-between items-center gap-4 ${
                    selectedCheese.id === c.id
                      ? 'bg-pizza-orange/10 border-pizza-orange'
                      : 'bg-dark-950/50 border-white/5 hover:border-white/10'
                  }`}
                >
                  <div>
                    <h4 className="text-sm font-bold text-white">{c.name}</h4>
                    <p className="text-[11px] text-gray-400 mt-0.5">{c.desc}</p>
                  </div>
                  <span className="text-sm font-black text-white shrink-0">
                    +${c.price.toFixed(2)}
                  </span>
                </div>
              ))}

              {/* STEP 4: VEGETABLES */}
              {step === 4 && VEGETABLES.map((v) => {
                const isSelected = selectedVeggies.some(veg => veg.id === v.id);
                return (
                  <div
                    key={v.id}
                    onClick={() => toggleVeggie(v)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex justify-between items-center gap-4 ${
                      isSelected
                        ? 'bg-pizza-orange/10 border-pizza-orange'
                        : 'bg-dark-950/50 border-white/5 hover:border-white/10'
                    }`}
                  >
                    <div>
                      <h4 className="text-sm font-bold text-white">{v.name}</h4>
                      <p className="text-[11px] text-gray-400 mt-0.5">{v.desc}</p>
                    </div>
                    <span className="text-sm font-black text-white shrink-0">
                      +${v.price.toFixed(2)}
                    </span>
                  </div>
                );
              })}

            </div>

          </div>

          {/* Pricing panel & Stepper Buttons */}
          <div className="mt-8 pt-5 border-t border-white/5 flex flex-col gap-4">
            
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs text-gray-500 block">Total Pizza Build Price</span>
                <span className="text-2xl font-black text-white">
                  ${currentPrice.toFixed(2)}
                </span>
              </div>
              
              {step === 4 ? (
                <button
                  onClick={handleAddToCart}
                  className="px-6 py-3.5 bg-gradient-pizza text-white font-bold text-sm rounded-xl hover:brightness-110 shadow-lg shadow-pizza-500/20 flex items-center gap-2 active:scale-95 transition-all"
                >
                  <ShoppingCart className="w-4 h-4" /> Add Pizza to Cart
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="px-6 py-3.5 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold text-sm rounded-xl flex items-center gap-2 active:scale-95 transition-all"
                >
                  Next Step <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Back button link */}
            {step > 1 && (
              <button
                onClick={handleBack}
                className="text-xs text-gray-400 hover:text-white font-bold flex items-center gap-1 self-start transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Back to step {step - 1}
              </button>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
