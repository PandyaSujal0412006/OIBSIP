import React from 'react';
import { ClipboardList, ChefHat, Truck, CheckCircle2 } from 'lucide-react';

const STEPS = [
  { name: 'Order Received', icon: ClipboardList, color: 'text-blue-500', bg: 'bg-blue-500' },
  { name: 'In Kitchen', icon: ChefHat, color: 'text-amber-500', bg: 'bg-amber-500' },
  { name: 'Out for Delivery', icon: Truck, color: 'text-pizza-orange', bg: 'bg-pizza-orange' },
  { name: 'Delivered', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-500' },
];

export default function OrderProgress({ currentStatus }) {
  // Find current step index
  const activeIndex = STEPS.findIndex(step => step.name.toLowerCase() === currentStatus.toLowerCase());

  return (
    <div className="w-full py-6">
      
      {/* Desktop Horizontal Layout */}
      <div className="hidden sm:flex items-center justify-between relative">
        
        {/* Progress Line Background */}
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/10 -translate-y-1/2 rounded-full z-0"></div>
        
        {/* Active Progress Line */}
        <div 
          className="absolute top-1/2 left-0 h-1 bg-gradient-pizza -translate-y-1/2 rounded-full z-0 transition-all duration-1000 ease-in-out"
          style={{ width: `${(activeIndex / (STEPS.length - 1)) * 100}%` }}
        ></div>

        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isCompleted = idx < activeIndex;
          const isActive = idx === activeIndex;
          const isPending = idx > activeIndex;

          return (
            <div key={step.name} className="flex flex-col items-center relative z-10 w-1/4">
              
              {/* Icon Circle */}
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all duration-500 ${
                isActive 
                  ? 'bg-dark-900 border-pizza-orange text-pizza-orange shadow-lg shadow-pizza-500/20 scale-110 animate-pulse-slow' 
                  : isCompleted 
                    ? 'bg-gradient-pizza border-pizza-orange text-white' 
                    : 'bg-dark-900 border-white/10 text-gray-500'
              }`}>
                <Icon className="w-6 h-6" />
              </div>

              {/* Step Label */}
              <span className={`text-xs font-bold mt-3 tracking-wide transition-colors ${
                isActive 
                  ? 'text-pizza-orange font-black' 
                  : isCompleted 
                    ? 'text-white' 
                    : 'text-gray-500'
              }`}>
                {step.name}
              </span>

              {/* Status details */}
              <span className="text-[10px] text-gray-500 mt-0.5">
                {isActive ? 'Active Now' : isCompleted ? 'Completed' : 'Pending'}
              </span>

            </div>
          );
        })}
      </div>

      {/* Mobile Vertical Layout */}
      <div className="flex sm:hidden flex-col gap-6 relative pl-6 border-l-2 border-white/10 py-2 ml-4">
        
        {/* Active Line (Vertical) */}
        <div 
          className="absolute left-[-2px] top-0 bg-gradient-pizza rounded-full w-0.5 transition-all duration-1000 ease-in-out"
          style={{ height: `${(activeIndex / (STEPS.length - 1)) * 100}%` }}
        ></div>

        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isCompleted = idx < activeIndex;
          const isActive = idx === activeIndex;

          return (
            <div key={step.name} className="flex items-center gap-4 relative">
              
              {/* Indicator Dot */}
              <div className={`absolute -left-[33px] w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                isActive 
                  ? 'bg-dark-950 border-pizza-orange' 
                  : isCompleted 
                    ? 'bg-pizza-orange border-pizza-orange' 
                    : 'bg-dark-950 border-white/10'
              }`}>
                {isActive && <div className="w-2 h-2 rounded-full bg-pizza-orange animate-ping"></div>}
              </div>

              {/* Icon */}
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all ${
                isActive 
                  ? 'bg-dark-900 border-pizza-orange text-pizza-orange' 
                  : isCompleted 
                    ? 'bg-pizza-orange/10 border-pizza-orange/30 text-pizza-orange' 
                    : 'bg-dark-900 border-white/5 text-gray-600'
              }`}>
                <Icon className="w-5 h-5" />
              </div>

              {/* Text info */}
              <div>
                <p className={`text-sm font-bold ${isActive ? 'text-pizza-orange' : isCompleted ? 'text-white' : 'text-gray-500'}`}>
                  {step.name}
                </p>
                <p className="text-[10px] text-gray-500">
                  {isActive ? 'Your order is currently here' : isCompleted ? 'Completed' : 'Upcoming'}
                </p>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
