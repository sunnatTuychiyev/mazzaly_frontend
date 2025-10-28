// src/lib/lang.ts
import Cookies from "js-cookie";
export type Locale = "uz" | "ru";

export const getLanguage = (): Locale => {
  const v = (Cookies.get("language") as Locale) || "uz";
  return (["uz", "ru"] as const).includes(v) ? v : "uz";
};
