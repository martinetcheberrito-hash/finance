
import { Income, IncomeCategory } from './types';

export const INITIAL_DATA: Income[] = [
  {
    id: '1',
    client: 'Isaias Ecom Group',
    amount: 1000,
    date: '2024-03-01',
    category: IncomeCategory.ECOM_GROUP,
    isRecurring: false,
    isCollected: true,
    description: 'Cuota 1/2'
  },
  {
    id: '2',
    client: 'Consultoria G4U',
    amount: 1000,
    date: '2024-03-05',
    category: IncomeCategory.CONSULTORIA_1_1,
    isRecurring: false,
    isCollected: true,
    description: 'Cuota 3/6'
  },
  {
    id: '3',
    client: 'Bored Mensual',
    amount: 100,
    date: '2024-03-10',
    category: IncomeCategory.SUSCRIPCION,
    isRecurring: true,
    isCollected: true
  },
  {
    id: '4',
    client: 'Federico Ecom Group',
    amount: 1500,
    date: '2024-03-12',
    category: IncomeCategory.ECOM_GROUP,
    isRecurring: false,
    isCollected: true
  },
  {
    id: '5',
    client: 'Alvaro Consultoria',
    amount: 1500,
    date: '2024-03-15',
    category: IncomeCategory.CONSULTORIA_1_1,
    isRecurring: false,
    isCollected: true,
    description: 'Cuota 1/3'
  },
  {
    id: '6',
    client: 'Consultoria A La Cruz',
    amount: 500,
    date: '2024-03-18',
    category: IncomeCategory.CONSULTORIA_1_1,
    isRecurring: false,
    isCollected: true
  },
  {
    id: '7',
    client: 'Mariano Suscripcion',
    amount: 137,
    date: '2024-03-20',
    category: IncomeCategory.SUSCRIPCION,
    isRecurring: true,
    isCollected: true
  }
];
