import { useEffect, useState } from "react";
import { API_BASE_URL } from "@/utils/auth";
import type { Language } from "@/contexts/TranslationContext";

interface UseCategoriesState {
  data: string[];
  isLoading: boolean;
  error: string | null;
}

const buildCategoriesUrl = (language: Language): string => {
  const base = API_BASE_URL.replace(/\/+$/, "");
  return `${base}/categories/?lang=${language}`;
};

export const useCategories = (language: Language) => {
  const [{ data, isLoading, error }, setState] = useState<UseCategoriesState>({
    data: [],
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    const fetchCategories = async () => {
      try {
        const response = await fetch(buildCategoriesUrl(language), {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const payload = await response.json();
        const items: string[] = Array.isArray(payload?.results)
          ? payload.results
              .map((item: { name?: string | null }) => item?.name)
              .filter((name): name is string => Boolean(name && name.trim()))
          : [];

        if (isMounted) {
          setState({ data: items, isLoading: false, error: null });
        }
      } catch (err) {
        if (!controller.signal.aborted && isMounted) {
          setState({
            data: [],
            isLoading: false,
            error: err instanceof Error ? err.message : "Unknown error",
          });
        }
      }
    };

    fetchCategories();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [language]);

  return { categories: data, isLoading, error };
};
