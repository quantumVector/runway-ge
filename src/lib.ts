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

export const calcForecast = (
  capital: number,
  monthlyExpenses: number,
  targetDate: string,
) => {
  // Количество миллисекунд в сутках
  const MS_PER_DAY = 1000 * 60 * 60 * 24;

  // Среднее количество дней в месяце
  const DAYS_PER_MONTH = 365.25 / 12;

  const today = new Date();

  // Убираем время, чтобы считать календарные дни
  today.setHours(0, 0, 0, 0);

  const target = new Date(`${targetDate}T00:00:00`);

  // Количество дней до целевой даты
  const daysLeft = Number.isFinite(target.getTime())
    ? Math.max(
      0,
      Math.round(
        (target.getTime() - today.getTime()) / MS_PER_DAY
      )
    )
    : 0;

  // Количество месяцев до цели
  const monthsLeft = daysLeft / DAYS_PER_MONTH;

  // Средние расходы в день
  const dailyExpenses = monthlyExpenses / DAYS_PER_MONTH;

  // Расходы до целевой даты
  const expensesToTarget = dailyExpenses * daysLeft;

  // Остаток денег на целевую дату
  const remainingCapital = capital - expensesToTarget;

  // На сколько месяцев хватит денег
  const runwayMonths = monthlyExpenses > 0
    ? capital / monthlyExpenses
    : null;

  // Сколько можно тратить ежемесячно
  const allowedMonthlyBudget = monthsLeft > 0
    ? capital / monthsLeft
    : null;

  // Дата исчерпания капитала
  const depletionDate = dailyExpenses > 0
    ? new Date(
      today.getTime() +
      (capital / dailyExpenses) * MS_PER_DAY
    )
    : null;

  // Обеспеченность бюджета в процентах
  const coverage = expensesToTarget > 0
    ? capital / expensesToTarget * 100
    : null;

  return {
    daysLeft,
    monthsLeft,
    dailyExpenses,
    monthlyExpenses,
    expensesToTarget,
    remainingCapital,
    runwayMonths,
    allowedMonthlyBudget,
    depletionDate,
    coverage,
  };
};
