import {create} from 'zustand';
import {type Account, Currency, type Expense, type Rate} from "./types/finance.ts";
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
  updateRate: (value: number, type: Currency) => void;
  expenses: Expense[];
  addExpense: () => void;
  updateExpense: (item: Expense) => void;
  deleteExpense: (id: string) => void;
  totalExpensesRUB: number;
  totalExpensesUSD: number;
  totalExpensesGEL: number;
  updateTotalExpenses: () => void;
}

export const useBalance = create<State>()(
  persist(
    (set) => ({
      totalRUB: 0,
      totalUSD: 0,
      totalGEL: 0,
      // accounts: [],
      accounts: accounts,
      updateAccountBalance: (id, balanceValue) =>
        set((state) => ({
          accounts: state.accounts.map((account) =>
            account.id === id
              ? {...account, balance: balanceValue}
              : account
          ),
        })),
      addAccount: (newAccount) => set((state) => {
        return {accounts: [...state.accounts, newAccount]};
      }),
      updateTotalBalance: () =>
        set((state) => ({
          totalRUB: calcTotalBalance(state, Currency.RUB),
          totalUSD: calcTotalBalance(state, Currency.USD),
          totalGEL: calcTotalBalance(state, Currency.GEL),
        })),
      rates: rates,
      updateRate: (value, type) =>
        set((state) => ({
          rates: state.rates.map((rate) =>
            rate.type === type
              ? {...rate, value}
              : rate
          ),
        })),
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
      totalExpensesRUB: 0,
      totalExpensesUSD: 0,
      totalExpensesGEL: 0,
      updateTotalExpenses: () =>
        set((state) => ({
          totalExpensesRUB: calcTotalExpenses(state, Currency.RUB),
          totalExpensesUSD: calcTotalExpenses(state, Currency.USD),
          totalExpensesGEL: calcTotalExpenses(state, Currency.GEL),
        })),
    }),
    {
      name: 'balance',
      storage: createJSONStorage(() => localStorage),
    },
  ),
)

const calcTotalBalance = (state: State, currency: Currency) => {
  // Получаем курс валюты, в которой хотим получить общий капитал
  const targetRate = state.rates.find(
    (rate) => rate.type === currency
  )?.value;

  // Защита от отсутствующего курса и деления на ноль
  if (!targetRate || targetRate <= 0) return 0;

  return state.accounts.reduce((acc, account) => {
    // Получаем курс валюты текущего счёта
    const sourceRate = state.rates.find(
      (rate) => rate.type === account.currency
    )?.value;

    if (!sourceRate || sourceRate <= 0) return acc;

    // Переводим баланс счёта в рубли
    const balanceRUB = account.balance * sourceRate;

    // Переводим рубли в необходимую валюту
    const balance = balanceRUB / targetRate;

    // Прибавляем к общему капиталу
    return acc + balance;
  }, 0);
};

const calcTotalExpenses = (state: State, currency: Currency) => {
  // Курс валюты, в которой хотим получить бюджет
  const targetRate = state.rates.find(
    (rate) => rate.type === currency
  )?.value;

  if (!targetRate || targetRate <= 0) return 0;

  return state.expenses.reduce((acc, expense) => {
    // Курс валюты текущей статьи расходов
    const sourceRate = state.rates.find(
      (rate) => rate.type === expense.currency
    )?.value;

    if (!sourceRate || sourceRate <= 0) return acc;

    // Конвертируем сумму расходов
    const total = expense.total * sourceRate / targetRate;

    return acc + total;
  }, 0);
};