import {create} from 'zustand';
import {type Account, Currency, type Expense, type Rate, RateType} from "./types/finance.ts";
import {accounts} from "./mocks.ts";
import {createJSONStorage, persist} from "zustand/middleware";
import {v4 as uuidv4} from 'uuid';
import {rates} from "./const.ts";

type State = {
  totalRUB: number;
  totalUSD: number;
  totalGEL: number;
  accounts: Account[];
  updateAccountBalance: (id: number, balanceValue: number) => void;
  addAccount: (newAccount: Account) => void;
  updateTotalBalance: () => void;
  rates: Rate[];
  updateRate: (value: number, type: RateType) => void;
  expenses: Expense[];
  addExpense: () => void;
  updateExpense: (item: Expense) => void;
  deleteExpense: (id: string) => void;
}

export const useBalance = create<State>()(
  persist(
    (set) => ({
      totalRUB: 0,
      totalUSD: 0,
      totalGEL: 0,
      // accounts: [],
      accounts: accounts,
      updateAccountBalance: (id: number, balanceValue: number) => set((state) => {
        const account = state.accounts.find((value) => value.id === id);

        account.balance = balanceValue;

        return {accounts: [...state.accounts]};
      }),
      addAccount: (newAccount) => set((state) => {
        return {accounts: [...state.accounts, newAccount]};
      }),
      updateTotalBalance: () => set((state) => {
        return {
          totalRUB: newCalcTotalBalanceRUB(state),
          totalUSD: newCalcTotalBalanceUSD(state),
          totalGEL: newCalcTotalBalanceGEL(state),
        }
      }),
      rates: rates,
      updateRate: (value, type) => set((state) => {
        const rate = state.rates.find((t) => t.type === type);

        rate.value = value;

        return {rates: [...state.rates]};
      }),
      expenses: [],
      addExpense: () => set((state) => {
        return {
          expenses: [...state.expenses, {
            id: uuidv4(),
            name: '',
            currency: Currency.RUB,
            total: 0,
          }]
        };
      }),
      updateExpense: (item) => set((state) => {
        const expense = state.expenses.find((value) => value.id === item.id);

        expense.name = item.name;
        expense.currency = item.currency;
        expense.total = item.total;

        return {expenses: [...state.expenses]};
      }),
      deleteExpense: (id) => set((state) => {
        const newExpenses = state.expenses.filter((value) => value.id !== id);

        return {expenses: newExpenses};
      }),
    }),
    {
      name: 'balance',
      storage: createJSONStorage(() => localStorage),
    },
  ),
)

const newCalcTotalBalanceUSD = (state: State) => {
  return state.accounts.reduce((acc, currentAccount) => {
    let balance = currentAccount.balance;

    if (currentAccount.currency === Currency.RUB) {
      balance = currentAccount.balance /
        state.rates.find((value) => value.type === RateType.rateUSDtoRUB).value;
    }

    if (currentAccount.currency === Currency.GEL) {
      balance = currentAccount.balance /
        state.rates.find((value) => value.type === RateType.rateUSDtoGEL).value;
    }

    return acc + balance;
  }, 0);
}

const newCalcTotalBalanceGEL = (state: State) => {
  return state.accounts.reduce((acc, currentAccount) => {
    let balance = currentAccount.balance;

    if (currentAccount.currency === Currency.USD) {
      balance = currentAccount.balance /
        state.rates.find((value) => value.type === RateType.rateGELtoUSD).value;
    }

    if (currentAccount.currency === Currency.RUB) {
      balance = currentAccount.balance *
        state.rates.find((value) => value.type === RateType.rateGELtoRUB).value;
    }

    return acc + balance;
  }, 0);
}

const newCalcTotalBalanceRUB = (state: State) => {
  return state.accounts.reduce((acc, currentAccount) => {
    let balance = currentAccount.balance;

    if (currentAccount.currency === Currency.USD) {
      balance = currentAccount.balance *
        state.rates.find((value) => value.type === RateType.rateRUBtoUSD).value;
    }

    if (currentAccount.currency === Currency.GEL) {
      balance = currentAccount.balance *
        state.rates.find((value) => value.type === RateType.rateRUBtoGEL).value;
    }

    return acc + balance;
  }, 0);
}
