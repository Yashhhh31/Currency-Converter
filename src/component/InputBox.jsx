import { useId } from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
  className = "",
  currencyNames = null,
  error = "",
}) {
  const amountInputId = useId();

  return (
    <div
      className={`flex rounded-2xl border border-white/10 bg-slate-800/50 p-4 text-sm text-white shadow-inner shadow-black/20 backdrop-blur-sm transition-all duration-300 focus-within:border-cyan-500/50 focus-within:ring-1 focus-within:ring-cyan-500/20 ${className}`}
    >
      <div className="w-1/2 pr-3">
        <label
          htmlFor={amountInputId}
          className="mb-2 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300/70"
        >
          {label}
        </label>
        <input
          id={amountInputId}
          className="w-full border-0 bg-transparent py-2 text-2xl font-semibold text-white outline-none placeholder:text-slate-500 disabled:cursor-not-allowed disabled:opacity-50 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          type="number"
          placeholder="Amount"
          disabled={amountDisable}
          value={amount}
          min="0"
          onChange={(e) =>
            onAmountChange && onAmountChange(Number(e.target.value))
          }
        />
        {error && <p className="mt-1 text-xs text-rose-400">{error}</p>}
      </div>
      <div className="flex w-1/2 flex-wrap justify-end text-right">
        <p className="mb-2 w-full text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300/70">
          Currency Type
        </p>
        <select
          className={`w-full cursor-pointer rounded-xl border px-3 py-2 text-right font-semibold outline-none transition-all duration-200 ${
            currencyDisable
              ? "border-slate-600 bg-slate-700/50 text-slate-400"
              : "border-slate-600/50 bg-slate-700/80 text-white hover:border-cyan-500/50 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/30"
          }`}
          value={selectCurrency}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
          disabled={currencyDisable}
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency} className="bg-slate-800 text-white">
              {currency.toUpperCase()}{" "}
              {currencyNames
                ? `- ${currencyNames.of(currency.toUpperCase())}`
                : ""}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;