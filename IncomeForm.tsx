
import React, { useState } from 'react';
import { Income, IncomeCategory } from '../types';

interface IncomeFormProps {
  onAdd: (incomes: Omit<Income, 'id'>[]) => void;
  onClose: () => void;
}

const IncomeForm: React.FC<IncomeFormProps> = ({ onAdd, onClose }) => {
  const [formData, setFormData] = useState({
    client: '',
    amount: '',
    category: IncomeCategory.OTRO,
    startDate: new Date().toISOString().split('T')[0],
    installments: '1',
    isCollected: false,
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numInstallments = parseInt(formData.installments) || 1;
    const amountPerInstallment = parseFloat(formData.amount);
    const groupId = Math.random().toString(36).substr(2, 9);
    
    const newIncomes: Omit<Income, 'id'>[] = [];
    
    for (let i = 0; i < numInstallments; i++) {
      const date = new Date(formData.startDate);
      date.setMonth(date.getMonth() + i);
      
      newIncomes.push({
        client: formData.client,
        amount: amountPerInstallment,
        category: formData.category,
        date: date.toISOString().split('T')[0],
        isRecurring: numInstallments > 1,
        isCollected: i === 0 ? formData.isCollected : false, // Solo la primera se marca como cobrada si el usuario lo pide
        description: formData.description,
        installment: numInstallments > 1 ? {
          current: i + 1,
          total: numInstallments,
          groupId: groupId
        } : undefined
      });
    }

    onAdd(newIncomes);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900 bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 border border-slate-200">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-xl font-bold text-black">Añadir Ingreso / Cuotas</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-black transition-colors p-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-black mb-1 uppercase tracking-widest">Cliente</label>
            <input
              required
              type="text"
              className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl focus:border-black focus:outline-none transition-all text-black font-bold placeholder:text-slate-300"
              placeholder="Nombre del cliente"
              value={formData.client}
              onChange={(e) => setFormData({...formData, client: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-black mb-1 uppercase tracking-widest">Monto x Cuota ($)</label>
              <input
                required
                type="number"
                step="0.01"
                className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl focus:border-black focus:outline-none transition-all text-black font-black"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-black mb-1 uppercase tracking-widest">Nº de Cuotas</label>
              <input
                required
                type="number"
                min="1"
                className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl focus:border-black focus:outline-none transition-all text-black font-bold"
                value={formData.installments}
                onChange={(e) => setFormData({...formData, installments: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-black mb-1 uppercase tracking-widest">Fecha Inicio</label>
              <input
                required
                type="date"
                className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl focus:border-black focus:outline-none transition-all text-black font-medium"
                value={formData.startDate}
                onChange={(e) => setFormData({...formData, startDate: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-black mb-1 uppercase tracking-widest">Categoría</label>
              <select
                className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl focus:border-black focus:outline-none transition-all text-black font-bold appearance-none"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value as IncomeCategory})}
              >
                {Object.values(IncomeCategory).map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-black mb-1 uppercase tracking-widest">Descripción</label>
            <input
              type="text"
              className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl focus:border-black focus:outline-none transition-all text-black font-medium"
              placeholder="Ej: Proyecto Web"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="flex items-center space-x-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <input
              type="checkbox"
              id="isCollected"
              className="w-6 h-6 text-black rounded-lg border-slate-300 focus:ring-black cursor-pointer accent-black"
              checked={formData.isCollected}
              onChange={(e) => setFormData({...formData, isCollected: e.target.checked})}
            />
            <label htmlFor="isCollected" className="text-sm font-black text-black select-none cursor-pointer">
              ¿Ya cobraste la primera cuota?
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-black hover:bg-slate-800 text-white font-black py-4 rounded-2xl shadow-xl transition-all mt-2 transform active:scale-95 uppercase tracking-widest text-sm"
          >
            Generar {formData.installments} {parseInt(formData.installments) === 1 ? 'Ingreso' : 'Cuotas'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default IncomeForm;
