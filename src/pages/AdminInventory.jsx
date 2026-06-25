import React, { useEffect, useState } from 'react';
import AdminLayout from '../components/AdminLayout';
import { getPizzas, updatePizzaStock } from '../utils/db';
import { useApp } from '../context/AppContext';
import { Box, Save, AlertTriangle, Check, RefreshCw } from 'lucide-react';

export default function AdminInventory() {
  const { showToast } = useApp();
  const [pizzas, setPizzas] = useState([]);
  
  // Track temporary inputs for each pizza ID: { [pizzaId]: number }
  const [stockInputs, setStockInputs] = useState({});

  const loadInventory = () => {
    const list = getPizzas();
    setPizzas(list);
    
    // Initialize temporary stock inputs
    const inputs = {};
    list.forEach(p => {
      inputs[p.id] = p.stock;
    });
    setStockInputs(inputs);
  };

  useEffect(() => {
    loadInventory();
  }, []);

  const handleInputChange = (pizzaId, val) => {
    setStockInputs({
      ...stockInputs,
      [pizzaId]: val
    });
  };

  const handleSaveStock = (pizzaId) => {
    const newVal = stockInputs[pizzaId];
    const parsed = parseInt(newVal);
    
    if (isNaN(parsed) || parsed < 0) {
      showToast('Please enter a valid stock quantity.', 'error');
      return;
    }

    const success = updatePizzaStock(pizzaId, parsed);
    if (success) {
      showToast('Stock quantity updated successfully.', 'success');
      loadInventory(); // reload state
    } else {
      showToast('Failed to update stock.', 'error');
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-10">
        
        {/* Header */}
        <div className="flex justify-between items-center gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl font-black text-white">Inventory Stock</h1>
            <p className="text-xs text-gray-400 mt-1">Manage pizza base menu stock counts and monitor warnings.</p>
          </div>
          
          <button
            onClick={loadInventory}
            className="flex items-center gap-1.5 px-4 py-2 bg-white/5 border border-white/10 text-gray-300 hover:text-white rounded-xl text-xs font-bold transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Refresh List
          </button>
        </div>

        {/* Inventory Table Card */}
        <div className="glass-panel rounded-3xl border border-white/5 overflow-hidden">
          
          {/* Responsive container */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              
              <thead>
                <tr className="border-b border-white/5 bg-dark-900/50 text-[10px] text-gray-500 uppercase font-black tracking-widest">
                  <th className="p-6">Pizza Detail</th>
                  <th className="p-6">Category</th>
                  <th className="p-6">Price</th>
                  <th className="p-6">Stock Status</th>
                  <th className="p-6 text-right">Update Stock</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/5 text-sm">
                {pizzas.map((pizza) => {
                  const isLow = pizza.stock < 5;
                  const currentInputValue = stockInputs[pizza.id] !== undefined ? stockInputs[pizza.id] : pizza.stock;

                  return (
                    <tr key={pizza.id} className="hover:bg-white/[0.01] transition-colors">
                      
                      {/* Detail Column */}
                      <td className="p-6 flex items-center gap-4 min-w-[240px]">
                        <div className="w-14 h-14 rounded-2xl overflow-hidden bg-zinc-950 shrink-0 border border-white/5">
                          <img src={pizza.image} alt={pizza.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 className="font-bold text-white text-base">{pizza.name}</h4>
                          <span className="text-[10px] text-gray-500 block mt-0.5 font-mono">ID: {pizza.id}</span>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="p-6 capitalize">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          pizza.category === 'veg' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                        }`}>
                          {pizza.category === 'veg' ? 'veg' : 'non-veg'}
                        </span>
                      </td>

                      {/* Price */}
                      <td className="p-6 font-bold text-white">
                        ${pizza.price.toFixed(2)}
                      </td>

                      {/* Stock Level & Alert */}
                      <td className="p-6">
                        <div className="flex items-center gap-2">
                          <span className={`font-black text-lg ${isLow ? 'text-red-500' : 'text-gray-200'}`}>
                            {pizza.stock} units
                          </span>
                          
                          {isLow && (
                            <span className="px-2 py-0.5 rounded bg-red-600 text-[10px] font-black text-white uppercase flex items-center gap-1 shadow-lg animate-pulse">
                              <AlertTriangle className="w-3 h-3" /> Low Stock
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Update Input Field */}
                      <td className="p-6 text-right">
                        <div className="flex items-center justify-end gap-2 max-w-[150px] ml-auto">
                          
                          <input
                            type="number"
                            min="0"
                            value={currentInputValue}
                            onChange={(e) => handleInputChange(pizza.id, e.target.value)}
                            className="w-16 bg-dark-950 border border-white/10 rounded-xl px-2.5 py-1.5 text-center text-sm font-bold text-white focus:outline-none focus:border-amber-500"
                          />
                          
                          <button
                            onClick={() => handleSaveStock(pizza.id)}
                            className="p-2 bg-amber-500 text-black rounded-xl hover:bg-amber-600 transition-colors shadow-md shadow-amber-500/10"
                            title="Save Stock"
                          >
                            <Save className="w-4.5 h-4.5" />
                          </button>

                        </div>
                      </td>

                    </tr>
                  );
                })}
              </tbody>

            </table>
          </div>

        </div>

      </div>
    </AdminLayout>
  );
}
