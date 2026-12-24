import {Currency, type Rate} from "./types/finance.ts";

export const rates: Rate[] = [
  {
    id: 1,
    from: Currency.USD,
    to: Currency.RUB,
    type: Currency.USD,
    value: 0,
  },
  {
    id: 2,
    from: Currency.GEL,
    to: Currency.RUB,
    type: Currency.GEL,
    value: 0,
  },
  {
    id: 3,
    from: Currency.RUB,
    to: Currency.RUB,
    type: Currency.RUB,
    value: 1,
  },
]
