import { useState } from "react";
import { useBalance } from "./store.ts";
import { Currency } from "./types/finance.ts";
import { calcForecast, getCurrency } from "./lib.ts";

export const FinancialForecast = () => {
  // Валюта отображения прогноза
  const [currency, setCurrency] = useState<Currency>(
    Currency.RUB
  );

  // Целевая дата
  const [targetDate, setTargetDate] = useState("2027-06-09");

  // Получаем капитал в выбранной валюте
  const capital = useBalance((state) => {
    switch (currency) {
      case Currency.RUB:
        return state.totalRUB;
      case Currency.USD:
        return state.totalUSD;
      case Currency.GEL:
        return state.totalGEL;
    }
  });

  // Получаем расходы в выбранной валюте
  const monthlyExpenses = useBalance((state) => {
    switch (currency) {
      case Currency.RUB:
        return state.totalExpensesRUB;
      case Currency.USD:
        return state.totalExpensesUSD;
      case Currency.GEL:
        return state.totalExpensesGEL;
    }
  });

  // Рассчитываем прогноз
  const forecast = calcForecast(
    capital,
    monthlyExpenses,
    targetDate
  );

  // Форматирование денежных значений
  const formatMoney = (value: number | null) => {
    if (value === null) return "—";

    return `${value.toLocaleString("ru-RU", {
      maximumFractionDigits: 2,
    })} ${getCurrency(currency)}`;
  };

  // Проверяем, хватит ли денег до цели
  const isEnough = forecast.remainingCapital >= 0;

  return (
    <section className="border rounded-xl p-4 mt-5">

      <div className="flex justify-between items-center mb-4">
        <h2>Финансовый прогноз</h2>

        <select
          className="border rounded p-2"
          value={currency}
          onChange={(e) =>
            setCurrency(e.target.value as Currency)
          }
        >
          <option value="RUB">RUB</option>
          <option value="USD">USD</option>
          <option value="GEL">GEL</option>
        </select>
      </div>

      <div className="flex justify-between items-center mb-5">
        <div>
          <p>Продержаться до</p>
          <p>{forecast.daysLeft} дней осталось</p>
        </div>

        <input
          type="date"
          className="border rounded p-2"
          value={targetDate}
          onChange={(e) => setTargetDate(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">

        <div className="border rounded-xl p-3">
          <p>Расходы в месяц</p>
          <strong>
            {formatMoney(monthlyExpenses)}
          </strong>
        </div>

        <div className="border rounded-xl p-3">
          <p>Расходы до цели</p>
          <strong>
            {formatMoney(forecast.expensesToTarget)}
          </strong>
        </div>

        <div className="border rounded-xl p-3">
          <p>Остаток на дату цели</p>

          <strong className={
            isEnough ? "text-green-500" : "text-red-500"
          }>
            {formatMoney(forecast.remainingCapital)}
          </strong>
        </div>

        <div className="border rounded-xl p-3">
          <p>Финансовый запас</p>
          <strong>
            {forecast.runwayMonths === null
              ? "Без ограничений"
              : `${forecast.runwayMonths.toFixed(1)} мес.`}
          </strong>
        </div>

        <div className="border rounded-xl p-3">
          <p>Допустимый бюджет / мес.</p>
          <strong>
            {formatMoney(forecast.allowedMonthlyBudget)}
          </strong>
        </div>

        <div className="border rounded-xl p-3">
          <p>Деньги закончатся</p>
          <strong>
            {forecast.depletionDate
              ? forecast.depletionDate.toLocaleDateString("ru-RU")
              : "—"}
          </strong>
        </div>

      </div>

      <div className="mt-5">
        <div className="flex justify-between mb-2">
          <p>Обеспеченность бюджета</p>
          <p>
            {forecast.coverage === null
              ? "—"
              : `${forecast.coverage.toFixed(0)}%`}
          </p>
        </div>

        {/* Прогресс-бар */}
        <div className="w-full h-2 bg-gray-500 rounded-full">
          <div
            className={`h-full rounded-full ${
              isEnough ? "bg-green-500" : "bg-red-500"
            }`}
            style={{
              width: `${Math.min(
                100,
                Math.max(0, forecast.coverage ?? 0)
              )}%`,
            }}
          />
        </div>

        <div className={`mt-3 ${
          isEnough ? "text-green-500" : "text-red-500"
        }`}>
          <p>
            {isEnough
              ? "Денег хватает до целевой даты"
              : "Денег не хватает до целевой даты"}
          </p>

          <p>
            {isEnough ? "Запас" : "Дефицит"}:{" "}
            {formatMoney(Math.abs(forecast.remainingCapital))}
          </p>
        </div>
      </div>

    </section>
  );
};