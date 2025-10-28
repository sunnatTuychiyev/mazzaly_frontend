import { useEffect, useState } from "react";

const SCROLL_Y_KEY = "scroll_y";
const VISIBLE_COUNT_KEY = "visible_recipe_count";

export const useScrollWithVisibleCount = () => {
  const [initialVisibleCount, setInitialVisibleCount] = useState<number>(12);

  useEffect(() => {
    const handleSave = () => {
      sessionStorage.setItem(SCROLL_Y_KEY, window.scrollY.toString());
      sessionStorage.setItem(VISIBLE_COUNT_KEY, document.querySelectorAll("[data-recipe-card]").length.toString());
    };

    window.addEventListener("scroll", handleSave);
    return () => window.removeEventListener("scroll", handleSave);
  }, []);

  useEffect(() => {
    const count = sessionStorage.getItem(VISIBLE_COUNT_KEY);
    if (count) {
      setInitialVisibleCount(parseInt(count));
    }

    const y = sessionStorage.getItem(SCROLL_Y_KEY);
    if (y) {
      setTimeout(() => {
        window.scrollTo(0, parseInt(y));
      }, 50);
    }
  }, []);

  return { initialVisibleCount };
};
