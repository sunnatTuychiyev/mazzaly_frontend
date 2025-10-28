// import { authFetch } from "@/utils/auth";
// import { getLanguage } from "./recipes";

// const pad = (n: string | number) => String(n).padStart(2, "0");
// const buildScheduledDatetime = (date: string, time: string) => {
//   const [hh = "00", mm = "00"] = time.split(":");
//   return `${date}T${pad(hh)}:${pad(mm)}:00`;
// };

// export interface MealPlanItem {
//   id: number;
//   date: string;
//   type: string;
//   time: string;
//   recipe_id: number | null;
//   custom_meal: string | null;
//   recipe?: { id: number; name: string; image?: string } | null;
// }

// const MEAL_TYPE_ID: Record<string, number> = { breakfast: 1, lunch: 2, dinner: 3 };
// const lang = getLanguage();

// const toMealPlanItem = (p: any): MealPlanItem => {
//   const dt = p.scheduled_time || p.time;
//   if (typeof dt === "string" && dt.includes("T")) {
//     const [d, t] = dt.split("T");
//     return { ...p, date: d, time: t.slice(0, 5) };
//   }
//   return p as MealPlanItem;
// };

// export const fetchMealPlans = async (): Promise<MealPlanItem[]> => {
//   try {
//     const res = await authFetch(`meal-plan/?lang=${lang}`);
//     if (!res.ok) return [];
//     const data = await res.json();
//     const arr = (data.results || data) as any[];
//     return arr.map(toMealPlanItem);
//   } catch { return []; }
// };

// export const createMealPlan = async (plan: {
//   date: string; type: string; time: string; recipe_id: number | null; custom_meal: string | null;
// }): Promise<MealPlanItem | null> => {
//   try {
//     const body: Record<string, unknown> = {
//       scheduled_time: buildScheduledDatetime(plan.date, plan.time),
//       meal_type: MEAL_TYPE_ID[plan.type] ?? plan.type,
//     };
//     if (plan.recipe_id) body.recipe = plan.recipe_id;
//     if (plan.custom_meal?.trim()) body.custom_meal = plan.custom_meal.trim();

//     const res = await authFetch(`meal-plan/?lang=${lang}`, {
//       method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
//     });
//     if (!res.ok) return null;
//     const created = await res.json();
//     return toMealPlanItem(created);
//   } catch { return null; }
// };

// export const deleteMealPlan = async (id: number) => {
//   try {
//     const res = await authFetch(`meal-plan/${id}/`, { method: "DELETE" });
//     return res.ok;
//   } catch { return false; }
// };

// export const updateMealPlan = async (
//   id: number,
//   plan: Partial<{ date: string; type: string; time: string; recipe_id: number | null; custom_meal: string | null; }>
// ): Promise<MealPlanItem | null> => {
//   try {
//     const body: Record<string, unknown> = {};
//     if (plan.date && plan.time) body.scheduled_time = buildScheduledDatetime(plan.date, plan.time);
//     if (plan.type) { body.meal_type = MEAL_TYPE_ID[plan.type] ?? plan.type; body.type = plan.type; }
//     if (typeof plan.custom_meal !== "undefined" && plan.custom_meal?.trim()) body.custom_meal = plan.custom_meal.trim();
//     if (typeof plan.recipe_id !== "undefined" && plan.recipe_id !== null) { body.recipe = plan.recipe_id; body.recipe_id = plan.recipe_id; }

//     const res = await authFetch(`meal-plan/${id}/?lang=${lang}`, {
//       method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
//     });
//     if (!res.ok) return null;
//     return toMealPlanItem(await res.json());
//   } catch { return null; }
// };


// src/data/mealPlans.ts
import { authFetch } from "@/utils/auth";
import { getLanguage } from "@/contexts/TranslationContext";
import { format } from "date-fns";

export type MealType = "breakfast" | "lunch" | "dinner";

export interface MealPlanItem {
  id: number;
  date: string;       // "YYYY-MM-DD"
  time: string;       // "HH:mm"
  type: MealType;
  recipe?: { id: number; name: string } | null;
  custom_meal?: string | null;
}

const BACKEND_API =
  import.meta.env.VITE_LOCAL_API_URL || "https://api.mazzaly.uz/api";

/** Har xil shakldagi (type/meal_type/slot/til) qiymatlarni normalize qiladi */
const normalizeMealType = (v: unknown): MealType => {
  const s = String(v ?? "").toLowerCase().trim();

  if (s === "1") return "breakfast";
  if (s === "2") return "lunch";
  if (s === "3") return "dinner";

  if (["breakfast", "nonushta", "завтрак"].some((k) => s.includes(k)))
    return "breakfast";
  if (["lunch", "tushlik", "обед"].some((k) => s.includes(k))) return "lunch";
  if (
    ["dinner", "kechki", "ужин", "evening", "supper"].some((k) =>
      s.includes(k)
    )
  )
    return "dinner";

  return "breakfast";
};

/** API → UI mapping */
const mapFromApi = (r: any): MealPlanItem => {
  const typeRaw = r?.type ?? r?.meal_type ?? r?.slot ?? r?.category;
  const recipe =
    r?.recipe ??
    (r?.recipe_id && r?.recipe_name
      ? { id: Number(r.recipe_id), name: String(r.recipe_name) }
      : null);

  // ✅ YANGI: faqat scheduled_time dan mahalliy vaqtni olamiz
  let time = "";
  if (r?.scheduled_time) {
    try {
      time = format(new Date(r.scheduled_time), "HH:mm");
    } catch (e) {
      console.warn("Vaqtni formatlashda xato:", e);
      time = String(r.time ?? "");
    }
  } else {
    time = String(r.time ?? "");
  }

  return {
    id: Number(r?.id),
    date: String(r?.date ?? r?.day ?? r?.plan_date ?? ""),
    time,
    type: normalizeMealType(typeRaw),
    recipe,
    custom_meal: r?.custom_meal ?? r?.title ?? null,
  };
};

export const fetchMealPlans = async (): Promise<MealPlanItem[]> => {
  const lang = getLanguage();
  const res = await authFetch(`${BACKEND_API}/meal-plan/?lang=${lang}`);
  if (!res.ok) return [];
  const data = await res.json();
  const list = Array.isArray(data?.results) ? data.results : data;
  return (list || []).map(mapFromApi);
};

type CreatePayload = {
  date: string;
  time: string; // "HH:mm"
  type: MealType;
  recipe_id: number | null;
  custom_meal: string | null;
};

export const createMealPlan = async (
  payload: CreatePayload
): Promise<MealPlanItem | null> => {
  const lang = getLanguage();
  const body = {
    date: payload.date,
    time: payload.time, // ✅ hech qanday vaqt manipulyatsiyasi yo‘q
    type: payload.type,
    meal_type: payload.type,
    recipe_id: payload.recipe_id,
    custom_meal: payload.custom_meal,
  };

  const res = await authFetch(`${BACKEND_API}/meal-plan/?lang=${lang}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    console.error("createMealPlan failed:", await res.text());
    return null;
  }

  const obj = await res.json();
  return mapFromApi(obj);
};

export const deleteMealPlan = async (id: number) => {
  const res = await authFetch(`${BACKEND_API}/meal-plan/${id}/`, {
    method: "DELETE",
  });
  return res.ok;
};
