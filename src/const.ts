import {Currency, type Rate, RateType} from "./types/finance.ts";

export const rates: Rate[] = [
  {
    id: 1,
    from: Currency.USD,
    to: Currency.RUB,
    type: RateType.rateUSDtoRUB,
    value: 0,
  },
  {
    id: 2,
    from: Currency.USD,
    to: Currency.GEL,
    type: RateType.rateUSDtoGEL,
    value: 0,
  },
  {
    id: 3,
    from: Currency.GEL,
    to: Currency.USD,
    type: RateType.rateGELtoUSD,
    value: 0,
  },
]

// export const rates: Rate[] = [
//   {
//     id: 1,
//     from: Currency.USD,
//     to: Currency.RUB,
//     type: RateType.rateUSDtoRUB,
//     value: 0,
//   },
//   {
//     id: 2,
//     from: Currency.USD,
//     to: Currency.GEL,
//     type: RateType.rateUSDtoGEL,
//     value: 0,
//   },
//   {
//     id: 3,
//     from: Currency.GEL,
//     to: Currency.USD,
//     type: RateType.rateGELtoUSD,
//     value: 0,
//   },
//   {
//     id: 4,
//     from: Currency.GEL,
//     to: Currency.RUB,
//     type: RateType.rateGELtoRUB,
//     value: 0,
//   },
//   {
//     id: 5,
//     from: Currency.RUB,
//     to: Currency.USD,
//     type: RateType.rateRUBtoUSD,
//     value: 0,
//   },
//   {
//     id: 6,
//     from: Currency.RUB,
//     to: Currency.GEL,
//     type: RateType.rateRUBtoGEL,
//     value: 0,
//   }
// ]