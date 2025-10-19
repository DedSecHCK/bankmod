export interface Card {
  id: number;
  name: string;
  number: string;
  fullNumber: string;
  balance: number;
  type: 'Débito' | 'Crédito';
  provider: 'Mastercard' | 'Visa' | 'Paxum';
  category: string;
  color: {
    from: string;
    to: string;
  };
  transactions: Transaction[];
}

export interface Account {
  id: number;
  name: string;
  number: string;
  fullNumber: string;
  balance: number;
  transactions: Transaction[];
}

export interface Transaction {
  id: number;
  date: string;
  description: string;
  amount: number;
  type: 'Envío' | 'Recibo';
  recipient?: string;
  sender?: string;
  status: 'Completado' | 'Pendiente';
  reference: string;
}
