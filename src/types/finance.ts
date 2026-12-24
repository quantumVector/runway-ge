export enum Currency {
  RUB = 'RUB',
  GEL = 'GEL',
  USD = 'USD',
}

export interface Account {
  id: number;
  name: string;
  currency: Currency;
  balance: number;
}

export interface Expense {
  id: string;
  name: string;
  currency: Currency;
  total: number;
}

export interface Rate {
  id: number,
  from: Currency,
  to: Currency,
  type: Currency,
  value: number;
}