import type {Currency} from "./types/finance.ts";

export const getCurrency = (currency: Currency) => {
  if (!currency) return;

  switch (currency) {
    case 'USD':
      return '$';
    case 'GEL':
      return '₾';
    case 'RUB':
      return '₽';
  }
}
