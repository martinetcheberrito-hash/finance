
import React from 'react';
import { Income } from '../types';

interface IncomeTableProps {
  incomes: Income[];
  onDelete: (id: string) => void;
  onToggleCollected: (id: string) => void;
}

const IncomeTable: React.FC<IncomeTableProps> = ({ incomes, onDelete, onToggleCollected }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Estado</th>
              <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Cliente / Cuota</th>
              <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Categoría</th>
              <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Fecha</th>
              <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Monto</th>
              <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {incomes.map((income) => (
              <tr key={income.id} className={`hover:bg-slate-50 transition-colors duration-150 ${income.isCollected ? 'bg-emerald-50/20' : ''}`}>
                <td className="px-6 py-4">
                  <button 
                    onClick={() => onToggleCollected(income.id)}
                    className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl border-2 transition-all font-bold text-xs ${
                      income.isCollected 
                        ? 'bg-emerald-500 border-emerald-500 text-white' 
                        : 'bg-white border-slate-200 text-slate-400 hover:border-slate-300'
                    }`}
                  >
                    {income.isCollected ? (
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                    ) : (
                      <div className="w-3.5 h-3.5 rounded-full border border-slate-300"></div>
                    )}
                    <span>{income.isCollected ? 'Cobrado' : 'Pendiente'}</span>
                  </button>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-black">{income.client}</span>
                    <div className="flex items-center space-x-2 mt-0.5">
                      {income.installment && (
                        <span className="text-[10px] font-black bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded uppercase">
                          Cuota {income.installment.current}/{income.installment.total}
                        </span>
                      )}
                      <span className="text-[10px] text-slate-400 font-medium italic">{income.description || 'Sin nota'}</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 rounded-lg text-[10px] font-black border border-slate-200 text-slate-600 uppercase">
                    {income.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-600">
                  {new Date(income.date).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })}
                </td>
                <td className="px-6 py-4">
                  <span className="font-black text-black text-lg">${income.amount.toLocaleString()}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => onDelete(income.id)}
                    className="text-slate-300 hover:text-rose-600 transition-colors p-2"
                    title="Eliminar"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default IncomeTable;
