
import React from 'react';

interface MonthTabsProps {
  selectedMonth: number;
  selectedYear: number;
  onChange: (month: number) => void;
}

const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

const MonthTabs: React.FC<MonthTabsProps> = ({ selectedMonth, selectedYear, onChange }) => {
  return (
    <div className="mb-8 overflow-x-auto pb-2">
      <div className="flex space-x-2 min-w-max">
        {MONTHS.map((month, index) => (
          <button
            key={month}
            onClick={() => onChange(index)}
            className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
              selectedMonth === index
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-100'
            }`}
          >
            {month}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MonthTabs;
