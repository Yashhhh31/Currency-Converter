import { useEffect, useState } from "react";

const currencyCache = new Map();

const useCurrencyInfo = (currency) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isActive = true;

    if (currencyCache.has(currency)) {
      setData(currencyCache.get(currency));
      setIsLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();

    setIsLoading(true);
    setError(null);

    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`,
      { signal: controller.signal },
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load exchange rates");
        }

        return res.json();
      })
      .then((res) => {
        if (!isActive) {
          return;
        }

        const rates = res[currency];
        currencyCache.set(currency, rates);
        setData(rates);
      })
      .catch((err) => {
        if (!isActive || err.name === "AbortError") {
          return;
        }

        setError(err.message);
        setData(null);
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [currency]);

  return { data, isLoading, error };
};

export default useCurrencyInfo;
