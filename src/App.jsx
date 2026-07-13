import { useEffect, useMemo, useState } from "react";
import InputBox from "./component/InputBox";
import useCurrencyInfo from "./hooks/useCurrencyInfo";

function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [isSwapping, setIsSwapping] = useState(false);

  const { data: currencyInfo, isLoading, error } = useCurrencyInfo(from);
  const currencyOptions = useMemo(() => {
    if (typeof Intl.supportedValuesOf === "function") {
      return Intl.supportedValuesOf("currency").map((currency) =>
        currency.toLowerCase(),
      );
    }

    return [
      "usd",
      "eur",
      "gbp",
      "inr",
      "jpy",
      "cad",
      "aud",
      "chf",
      "cny",
      "nzd",
      "sgd",
      "hkd",
      "sek",
      "nok",
      "dkk",
      "zar",
      "brl",
      "mxn",
      "aed",
      "sar",
    ];
  }, []);

  const currencyNames = useMemo(() => {
    if (typeof Intl.DisplayNames !== "function") {
      return null;
    }

    return new Intl.DisplayNames(["en"], { type: "currency" });
  }, []);

  useEffect(() => {
    if (!currencyInfo || !currencyInfo[to]) {
      setConvertedAmount(0);
      return;
    }

    setConvertedAmount(Number((amount * currencyInfo[to]).toFixed(2)));
  }, [amount, currencyInfo, to]);

  const swapCurrencies = () => {
    setIsSwapping(true);
    // Keep the user's original amount, swap the converted amount
    const nextAmount = convertedAmount || amount;
    setAmount(Number(nextAmount));
    setConvertedAmount(amount);
    setFrom(to);
    setTo(from);
    setTimeout(() => setIsSwapping(false), 300);
  };

  const rate = currencyInfo && currencyInfo[to] ? currencyInfo[to] : null;

  return (
    <main className="relative min-h-screen overflow-hidden bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 animate-pulse rounded-full bg-cyan-500/10 blur-[128px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 animate-pulse rounded-full bg-blue-500/10 blur-[128px]" />

      <section className="relative mx-auto flex min-h-screen w-full max-w-6xl items-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid w-full gap-6 rounded-4xl border border-white/10 bg-white/3 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-all duration-500 md:grid-cols-[1.05fr_0.95fr] md:p-8">
          <div className="rounded-3xl border border-white/6 bg-linear-to-br from-white/4 to-transparent p-6 md:p-8">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-linear-to-br from-cyan-400 to-blue-500 text-sm font-bold shadow-lg shadow-cyan-500/25">
                ¢
              </span>
              <p className="text-sm uppercase tracking-[0.4em] text-cyan-200/70">
                Currency Converter
              </p>
            </div>

            <h1 className="mt-5 bg-linear-to-r from-white via-cyan-100 to-blue-100 bg-clip-text text-4xl font-bold tracking-tight text-transparent md:text-5xl">
              Convert with live exchange rates
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300/70 md:text-base">
              Pick a currency pair, enter an amount, and get an instant result
              with a polished and easy-to-scan interface.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-xs text-slate-300/70">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/6 bg-white/4 px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {currencyOptions.length}+ currencies
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/6 bg-white/4 px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                Live rate lookup
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/6 bg-white/4 px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                One-click swap
              </span>
            </div>

            <div className="mt-6 rounded-2xl border border-white/6 bg-white/3 p-4">
              {error ? (
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500/20 text-rose-400">
                    !
                  </span>
                  <div>
                    <p className="text-xs font-medium text-rose-300">Error</p>
                    <p className="text-sm text-rose-200/80">{error}</p>
                  </div>
                </div>
              ) : isLoading ? (
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center">
                    <svg
                      className="h-5 w-5 animate-spin text-cyan-400"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-medium text-cyan-300">
                      Fetching rates
                    </p>
                    <p className="text-sm text-slate-400">
                      Loading {from.toUpperCase()} exchange rates...
                    </p>
                  </div>
                </div>
              ) : rate ? (
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                      />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-medium text-emerald-300">
                      Live rate
                    </p>
                    <p className="text-sm text-slate-300">
                      1 {from.toUpperCase()} ={" "}
                      <span className="font-semibold text-white">
                        {Number(rate).toFixed(4)}
                      </span>{" "}
                      {to.toUpperCase()}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-500/20 text-slate-400">
                    <svg
                      className="h-4 w-4 animate-pulse"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-medium text-slate-300">
                      Waiting
                    </p>
                    <p className="text-sm text-slate-400">
                      Select a currency to begin...
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-white/6 bg-linear-to-br from-slate-900/80 via-slate-900/50 to-slate-950/80 p-5 shadow-inner shadow-white/2 md:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-cyan-200">
                  Quick convert
                </p>
                <p className="text-sm text-slate-400">
                  Swap currency pairs in one tap.
                </p>
              </div>
              <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200">
                Instant
              </span>
            </div>

            <div className="space-y-4">
              <InputBox
                label="From"
                amount={amount}
                onAmountChange={setAmount}
                currencyOptions={currencyOptions}
                onCurrencyChange={setFrom}
                selectCurrency={from}
                currencyNames={currencyNames}
              />

              <div className="relative flex justify-center">
                <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-linear-to-r from-transparent via-white/10 to-transparent" />
                <button
                  type="button"
                  onClick={swapCurrencies}
                  disabled={isLoading}
                  aria-label="Swap currencies"
                  className={`relative z-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-800 px-5 py-2.5 text-sm font-medium text-cyan-100 shadow-lg shadow-black/30 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/30 hover:bg-cyan-500/10 hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 ${
                    isSwapping ? "scale-110" : ""
                  }`}
                >
                  <svg
                    className={`h-4 w-4 transition-transform duration-300 ${isSwapping ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                    />
                  </svg>
                  Swap currencies
                </button>
              </div>

              <InputBox
                label="To"
                amount={convertedAmount}
                amountDisable
                currencyOptions={currencyOptions}
                onCurrencyChange={setTo}
                selectCurrency={to}
                currencyNames={currencyNames}
              />
            </div>

            <button
              type="button"
              disabled={isLoading || !amount || amount <= 0}
              className="mt-5 w-full rounded-2xl bg-linear-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-cyan-500/30 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
            >
              {isLoading ? (
                <span className="inline-flex items-center gap-2">
                  <svg
                    className="h-4 w-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Converting...
                </span>
              ) : (
                <span className="inline-flex items-center gap-2">
                  Convert {from.toUpperCase()} to {to.toUpperCase()}
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </span>
              )}
            </button>

            <p className="mt-4 text-center text-xs text-slate-500">
              Rates are fetched from a public currency data source and may vary
              slightly by provider.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
