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

export enum RateType {
  rateUSDtoRUB = 'rateUSDtoRUB',
  rateUSDtoGEL = 'rateUSDtoGEL',
  rateGELtoUSD = 'rateGELtoUSD',
  rateGELtoRUB = 'rateGELtoRUB',
  rateRUBtoUSD = 'rateRUBtoUSD',
  rateRUBtoGEL = 'rateRUBtoGEL',
}

export interface Rate {
  id: number,
  from: Currency,
  to: Currency,
  type: RateType,
  value: number;
}