import { useCallback, useEffect, useState } from "react";

// Fetches the edge health report from /api/health (functions/api/health.js).
export function useHealth({ auto = true } = {}) {
  const [state, setState] = useState({ loading: auto, data: null, error: null });

  const refresh = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: null }));
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch("/api/health", { headers: { accept: "application/json" }, signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!data || !Array.isArray(data.services)) throw new Error("Unexpected response");
      setState({ loading: false, data, error: null });
    } catch (err) {
      setState({ loading: false, data: null, error: err?.name === "AbortError" ? "Timed out" : err.message });
    } finally {
      clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (auto) refresh();
  }, [auto, refresh]);

  return { ...state, refresh };
}
