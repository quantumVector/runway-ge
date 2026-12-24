import {useBalance} from "./store.ts";
import {getCurrency} from "./lib.ts";
import {Currency} from "./types/finance.ts";
import {useState} from "react";
import {FinancialForecast} from "./financial-forecast.tsx";

export const App = () => {
  const balanceRUB = useBalance((state) => state.totalRUB);
  const balanceUSD = useBalance((state) => state.totalUSD);
  const balanceGEL = useBalance((state) => state.totalGEL);
  const updateAccountBalance = useBalance((state) => state.updateAccountBalance);
  const accounts = useBalance(state => state.accounts);
  const updateTotalBalance = useBalance((state) => state.updateTotalBalance);
  const rates = useBalance((state) => state.rates);
  const updateRate = useBalance((state) => state.updateRate);
  const expenses = useBalance((state) => state.expenses);
  const addExpense = useBalance((state) => state.addExpense);
  const updateExpense = useBalance((state) => state.updateExpense);
  const deleteExpense = useBalance((state) => state.deleteExpense)
  const totalExpensesRUB = useBalance((state) => state.totalExpensesRUB);
  const totalExpensesUSD = useBalance((state) => state.totalExpensesUSD);
  const totalExpensesGEL = useBalance((state) => state.totalExpensesGEL);
  const updateTotalExpenses = useBalance((state) => state.updateTotalExpenses);

  const [validatedAccount, setValidatedAccount] = useState<number | null>(null);

  const validateAccount = (id: number) => {
    setValidatedAccount(id);
  }

  return (
    <section className="p-3 w-1/2">
      <h2>Общий капитал</h2>
      <p>{balanceRUB.toFixed(2)} <span>{getCurrency(Currency.RUB)}</span></p>
      <p>{balanceUSD.toFixed(2)} <span>{getCurrency(Currency.USD)}</span></p>
      <p>{balanceGEL.toFixed(2)} <span>{getCurrency(Currency.GEL)}</span></p>

      <div>
        <h2>Мои счета</h2>
        <div>
          {accounts.map(account =>
            <div key={account.id} className='flex justify-between items-center border'>
              <div className='flex flex-col'>
                <p>{account.name}</p>
                <p>{account.currency}</p>
              </div>
              <div>
                <input
                  type="text"
                  className={
                    `border w-auto ${validatedAccount === account.id && 'border-red-500 focus:outline-red-500'}`
                  }
                  onChange={(e) => {
                    console.log(rates.every((elem) => !elem.value))
                    if (!rates.every((elem) => elem.value)) {
                      validateAccount(account.id);
                      return;
                    }

                    if (Number(e.target.value) >= 0) {
                      updateAccountBalance(account.id, Number(e.target.value));
                      updateTotalBalance();
                    }
                  }}
                  value={account.balance}
                />
                <span>{getCurrency(account.currency)}</span>
                {validatedAccount === account.id && <div className="text-red-500">Укажите курс валют</div>}
              </div>
            </div>
          )}
        </div>
      </div>

      <div>
        <h2>Курс</h2>
        <div className="flex flex-col justify-between">
          {rates.map((rate) => (
            <div className="mb-3" key={rate.id}>
              <div>
                <span>1 {rate.type} = </span>
                <input
                  type="number"
                  className="border w-auto"
                  min={0}
                  step="any"
                  disabled={rate.type === Currency.RUB}
                  onChange={(e) => {
                    const value = Number(e.target.value);

                    if (!Number.isFinite(value) || value < 0) return;

                    updateRate(value, rate.type);
                    updateTotalBalance();
                    setValidatedAccount(null);
                  }}
                  value={rate.value}
                />
                <span>{getCurrency(rate.to)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-3">Ежемесячный бюджет</h2>
        <p>{totalExpensesRUB.toFixed(2)} {getCurrency(Currency.RUB)}</p>
        <p>{totalExpensesUSD.toFixed(2)} {getCurrency(Currency.USD)}</p>
        <p>{totalExpensesGEL.toFixed(2)} {getCurrency(Currency.GEL)}</p>
        {expenses.map((option) =>
          <div key={option.id} className="flex justify-between mb-3">
            <input
              type="text"
              className="border"
              onChange={(e) => {
                if (Number(e.target.value) >= 0) {
                  updateExpense({
                    ...option,
                    total: Number(e.target.value),
                  });

                  updateTotalExpenses();
                }
              }}
              value={option.total}
            />
            <select
              name="currency"
              className="border"
              onChange={(e) => {
                updateExpense({
                  ...option,
                  currency: e.currentTarget.value as Currency,
                });

                updateTotalExpenses();
              }}
              defaultValue={option.currency}
            >
              <option value="RUB">RUB</option>
              <option value="USD">USD</option>
              <option value="GEL">GEL</option>
            </select>
            <input
              type="text"
              className="border"
              onChange={(e) => {
                updateExpense({
                  ...option,
                  name: e.target.value,
                });
              }}
              value={option.name}/>
            <button
              className="p-1 bg-sky-500 hover:bg-sky-700 cursor-pointer"
              onClick={() => {
                deleteExpense(option.id);
                updateTotalExpenses();
              }}
            >
              Удалить
            </button>
          </div>
        )}
        <button
          className="p-1 bg-sky-500 hover:bg-sky-700 cursor-pointer"
          onClick={addExpense}
        >
          + Добавить статью расходов
        </button>
      </div>
      <FinancialForecast />
    </section>
  )
}
