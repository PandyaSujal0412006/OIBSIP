import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export default function ToastContainer() {
  const { toasts, removeToast } = useApp();

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        let bgColor = 'bg-dark-800 border-l-4';
        let borderColor = 'border-pizza-orange';
        let Icon = Info;
        let textColor = 'text-pizza-orange';

        if (toast.type === 'success') {
          borderColor = 'border-emerald-500';
          Icon = CheckCircle;
          textColor = 'text-emerald-500';
        } else if (toast.type === 'error') {
          borderColor = 'border-red-500';
          Icon = AlertCircle;
          textColor = 'text-red-500';
        }

        return (
          <div
            key={toast.id}
            className={`${bgColor} ${borderColor} glass-panel pointer-events-auto p-4 rounded shadow-xl flex items-start justify-between gap-3 animate-fade-in transition-all duration-300 transform translate-y-0`}
            style={{
              animation: 'slideIn 0.3s ease forwards'
            }}
          >
            <div className="flex items-start gap-3">
              <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${textColor}`} />
              <p className="text-sm font-medium text-gray-200">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
      
      {/* Dynamic Keyframes for simple slides */}
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
}
