import { useEffect, useState, useRef } from "react";

const cache = new Map();

export function useFetch(url) {
  const [data, setData] = useState(cache.get(url) || null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(!cache.has(url));
  const controllerRef = useRef();

  const fetchData = async () => {
    if (!url) return;
    if (cache.has(url)) return; // Cached result

    setLoading(true);
    setError(null);
    controllerRef.current = new AbortController();

    try {
      const res = await fetch(url, { signal: controllerRef.current.signal });
      if (!res.ok) throw new Error("Network response failed");
      const result = await res.json();
      cache.set(url, result);
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    return () => controllerRef.current?.abort();
  }, [url]);

  const retry = () => {
    cache.delete(url);
    fetchData();
  };

  return { data, error, loading, retry };
}
