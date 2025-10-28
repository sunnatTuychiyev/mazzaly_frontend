import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SCROLL_KEY = "index_scroll_y";

export const useScrollRestoration = () => {
  const location = useLocation();

  // Scroll pozitsiyani saqlash
  useEffect(() => {
    const saveScroll = () => {
      if (location.pathname === "/") {
        sessionStorage.setItem(SCROLL_KEY, window.scrollY.toString());
      }
    };

    window.addEventListener("scroll", saveScroll);
    return () => window.removeEventListener("scroll", saveScroll);
  }, [location]);

  // Scroll pozitsiyani tiklash
  useEffect(() => {
    if (location.pathname === "/") {
      const savedY = sessionStorage.getItem(SCROLL_KEY);
      if (savedY) {
        window.scrollTo(0, parseInt(savedY));
      }
    }
  }, [location]);
};
