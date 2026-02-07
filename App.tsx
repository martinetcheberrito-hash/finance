
import React, { useState, useMemo, useEffect } from 'react';
import { Income } from './types';
import { INITIAL_DATA } from './constants';
import StatCard from './components/StatCard';
import IncomeCharts from './components/IncomeCharts';
import IncomeTable from './components/IncomeTable';
import IncomeForm from './components/IncomeForm';
import MonthTabs from './components/MonthTabs';

const App: React.FC = () => {
  const [incomes, setIncomes] = useState<Income[]>(() => {
    const saved = localStorage.getItem('finance_data');
    if (saved) {
      const data = JSON.parse(saved);
      return data.map((inc: any) => ({
        ...inc,
        isCollected: inc.isCollected ?? true
      }));
    }
    return INITIAL_DATA;
  });
  
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('finance_data', JSON.stringify(incomes));
  }, [incomes]);

  const filteredIncomes = useMemo(() => {
    return incomes.filter(inc => {
      const date = new Date(inc.date);
      return date.getMonth() === selectedMonth && date.getFullYear() === selectedYear;
    });
  }, [incomes, selectedMonth, selectedYear]);

  const stats = useMemo(() => {
    const calcStats = (data: Income[]) => {
      const total = data.reduce((sum, inc) => sum + inc.amount, 0);
      const collected = data.filter(inc => inc.isCollected).reduce((sum, inc) => sum + inc.amount, 0);
      return { total, collected, pending: total - collected, count: data.length };
    };

    const current = calcStats(filteredIncomes);
    
    const lastMonth = selectedMonth === 0 ? 11 : selectedMonth - 1;
    const lastYear = selectedMonth === 0 ? selectedYear - 1 : selectedYear;
    const prevIncomes = incomes.filter(inc => {
      const d = new Date(inc.date);
      return d.getMonth() === lastMonth && d.getFullYear() === lastYear;
    });
    const previous = calcStats(prevIncomes);

    const getTrend = (cur: number, prev: number) => {
      if (prev === 0) return cur > 0 ? { value: 100, isUp: true } : undefined;
      const diff = ((cur - prev) / prev) * 100;
      return { value: Math.abs(Math.round(diff)), isUp: diff >= 0 };
    };

    return {
      current,
      trends: {
        total: getTrend(current.total, previous.total),
        collected: getTrend(current.collected, previous.collected)
      }
    };
  }, [filteredIncomes, incomes, selectedMonth, selectedYear]);

  const handleAddIncomes = (newIncomes: Omit<Income, 'id'>[]) => {
    const incomesWithId = newIncomes.map(inc => ({
      ...inc,
      id: Math.random().toString(36).substr(2, 9)
    }));
    setIncomes([...incomes, ...incomesWithId]);
  };

  const handleDeleteIncome = (id: string) => {
    if (confirm('¿Estás seguro de eliminar este registro?')) {
      setIncomes(incomes.filter(inc => inc.id !== id));
    }
  };

  const handleToggleCollected = (id: string) => {
    setIncomes(incomes.map(inc => 
      inc.id === id ? { ...inc, isCollected: !inc.isCollected } : inc
    ));
  };

  return (
    <div className="min-h-screen pb-12 bg-[#f8fafc]">
      <header className="bg-white border-b border-slate-100 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-black rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-white font-black text-xl">$</span>
            </div>
            <div>
              <h1 className="text-lg font-black text-black leading-none uppercase tracking-tighter">FinancePro</h1>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Master Dashboard</span>
            </div>
          </div>
          <button 
            onClick={() => setIsFormOpen(true)}
            className="bg-black hover:bg-slate-800 text-white px-6 py-2.5 rounded-2xl font-black text-xs transition-all shadow-lg flex items-center space-x-2 uppercase tracking-widest"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            <span>Nuevo Movimiento</span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-black text-black tracking-tight uppercase">Estado de Cuentas</h2>
            <p className="text-slate-500 font-medium italic">Control total de tus flujos de caja y cuotas.</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-2">
             <div className="bg-black text-white px-4 py-2 rounded-xl font-black text-sm uppercase tracking-widest shadow-lg">
               {selectedYear}
             </div>
          </div>
        </div>

        <MonthTabs 
          selectedMonth={selectedMonth} 
          selectedYear={selectedYear} 
          onChange={setSelectedMonth} 
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard 
            title="Proyectado Mes" 
            value={`$${stats.current.total.toLocaleString()}`}
            icon={<svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>}
            color="bg-slate-900"
            trend={stats.trends.total}
          />
          <StatCard 
            title="Real Cobrado" 
            value={`$${stats.current.collected.toLocaleString()}`}
            icon={<svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>}
            color="bg-emerald-600"
            trend={stats.trends.collected}
          />
          <StatCard 
            title="Pendiente" 
            value={`$${stats.current.pending.toLocaleString()}`}
            icon={<svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>}
            color="bg-rose-600"
          />
          <StatCard 
            title="Total Items" 
            value={stats.current.count}
            icon={<svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>}
            color="bg-indigo-600"
          />
        </div>

        {filteredIncomes.length > 0 ? (
          <>
            <IncomeCharts incomes={filteredIncomes} />
            
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-black text-black uppercase tracking-tight">Listado Detallado</h3>
            </div>
            <IncomeTable 
              incomes={filteredIncomes} 
              onDelete={handleDeleteIncome} 
              onToggleCollected={handleToggleCollected}
            />
          </>
        ) : (
          <div className="bg-white rounded-[3rem] p-24 border-4 border-dashed border-slate-100 text-center flex flex-col items-center justify-center">
            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-8 border border-slate-100">
               <svg className="w-12 h-12 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
            </div>
            <h3 className="text-2xl font-black text-black mb-3">SIN MOVIMIENTOS</h3>
            <p className="text-slate-400 max-w-sm mb-10 font-medium">No hay actividad para este periodo.</p>
            <button 
              onClick={() => setIsFormOpen(true)}
              className="bg-black text-white px-12 py-4 rounded-2xl font-black shadow-2xl hover:bg-slate-800 transition-all uppercase tracking-widest text-sm"
            >
              Nuevo Ingreso
            </button>
          </div>
        )}
      </main>

      {isFormOpen && (
        <IncomeForm 
          onAdd={handleAddIncomes} 
          onClose={() => setIsFormOpen(false)} 
        />
      )}
    </div>
  );
};

export default App;
