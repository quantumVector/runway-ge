import {type Account, Currency} from "./types/finance.ts";

export const accounts: Account[] = [
  {
    id: 1,
    name: 'Российская карта',
    balance: 0,
    currency: Currency.RUB,
  },
  {
    id: 2,
    name: 'Грузинская карта',
    balance: 0,
    currency: Currency.GEL,
  },
  {
    id: 3,
    name: 'Грузинская карта',
    balance: 0,
    currency: Currency.USD,
  },
  {
    id: 4,
    name: 'Виртуальная карта',
    balance: 0,
    currency: Currency.USD,
  },
  {
    id: 5,
    name: 'Наличные',
    balance: 0,
    currency: Currency.GEL,
  },
  {
    id: 6,
    name: 'Наличные',
    balance: 0,
    currency: Currency.USD,
  },
  {
    id: 7,
    name: 'Наличные',
    balance: 0,
    currency: Currency.RUB,
  },
];
