
export enum IncomeCategory {
  ECOM_GROUP = 'Ecom Group',
  CONSULTORIA_1_1 = 'Consultoria 1:1',
  SUSCRIPCION = 'Suscripcion',
  // Added OTRO category to resolve "Property 'OTRO' does not exist" error in IncomeForm.tsx
  OTRO = 'Otro'
}

export interface Income {
  id: string;
  client: string;
  amount: number;
  date: string;
  category: IncomeCategory;
  isRecurring: boolean;
  isCollected: boolean; // "Cobrado"
  installment?: {
    current: number;
    total: number;
    groupId: string;
  };
  description?: string;
}

export interface FinancialStats {
  totalIncome: number;
  totalCollected: number;
  pendingAmount: number;
  count: number;
}
