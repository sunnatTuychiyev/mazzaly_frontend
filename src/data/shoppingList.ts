// import { authFetch, getAccessToken } from "@/utils/auth";
// import Cookies from "js-cookie";

// export interface ShoppingListItem {
//   id: number;
//   name: string;
//   checked: boolean;
// }

// const BACKEND_API = import.meta.env.VITE_LOCAL_API_URL || "https://api.mazzaly.uz/api";

// // getLanguage funksiyasini eksport qilamiz
// export const getLanguage = (): string => {
//   const cookies = document.cookie.split(';').reduce((acc, cookie) => {
//     const [name, value] = cookie.trim().split('=');
//     acc[name] = value;
//     return acc;
//   }, {} as Record<string, string>);

//   const lang = cookies['language'] || 'uz';
//   return ['uz', 'en', 'ru'].includes(lang) ? lang : 'uz';
// };

// export const fetchShoppingList = async (): Promise<ShoppingListItem[]> => {
//   try {
//     const lang = getLanguage();
//     const res = await authFetch(`${BACKEND_API}/shopping-list/?lang=${lang}`);
//     if (!res.ok) throw new Error("Failed to fetch shopping list");
//     const data = await res.json();
//     return data.results as ShoppingListItem[];
//   } catch (e) {
//     console.error(e);
//     return [];
//   }
// };

// export const createShoppingListItem = async (item: Omit<ShoppingListItem, "id">) => {
//   try {
//     const lang = getLanguage();
//     const res = await authFetch(`${BACKEND_API}/shopping-list/?lang=${lang}`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(item),
//     });
//     if (!res.ok) {
//       const errorText = await res.text();
//       throw new Error(`Failed to create item: ${errorText}`);
//     }
//     return (await res.json()) as ShoppingListItem;
//   } catch (e) {
//     console.error(e);
//     return null;
//   }
// };

// export const updateShoppingListItem = async (
//   id: number,
//   item: Partial<ShoppingListItem>
// ) => {
//   try {
//     const lang = getLanguage();
//     const res = await authFetch(`${BACKEND_API}/shopping-list/${id}/?lang=${lang}`, {
//       method: "PATCH",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(item),
//     });
//     if (!res.ok) {
//       const errorText = await res.text();
//       throw new Error(`Failed to update item: ${errorText}`);
//     }
//     return (await res.json()) as ShoppingListItem;
//   } catch (e) {
//     console.error(e);
//     return null;
//   }
// };

// export const deleteShoppingListItem = async (id: number) => {
//   try {
//     const res = await authFetch(`${BACKEND_API}/shopping-list/${id}/`, {
//       method: "DELETE",
//     });
//     if (!res.ok) {
//       const errorText = await res.text();
//       console.error(`Failed to delete item: ${errorText}`);
//       return false;
//     }
//     return true;
//   } catch (e) {
//     console.error(e);
//     return false;
//   }
// };

// export const addRecipeIngredients = async (recipeId: number) => {
//   try {
//     const res = await authFetch(`${BACKEND_API}/shopping-list/add-recipe/`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ recipe_id: recipeId }),
//     });
//     if (!res.ok) {
//       const errorText = await res.text();
//       console.error(`Failed to add recipe ingredients: ${errorText}`);
//       return false;
//     }
//     return true;
//   } catch (e) {
//     console.error(e);
//     return false;
//   }
// };

import { authFetch } from "@/utils/auth";
import { getRecipeById } from "@/data/recipes";

/* --------- Types --------- */
export interface ShoppingListItem {
  id: number;
  name: string;
  checked: boolean;
  amount?: string | number | null;
  unit?: string | null;
}

/* --------- Backend base --------- */
const BACKEND_API =
  import.meta.env.VITE_LOCAL_API_URL || "https://api.mazzaly.uz/api";

/* --------- Lang --------- */
export const getLanguage = (): string => {
  try {
    const m = document.cookie
      .split(";")
      .map((c) => c.trim().split("="))
      .reduce((acc, [k, v]) => ((acc[k] = v), acc), {} as Record<string, string>);
    const lang = (m["language"] || "uz").toLowerCase();
    return ["uz", "en", "ru"].includes(lang) ? lang : "uz";
  } catch {
    return "uz";
  }
};

/* --------- Fallback (localStorage) --------- */
const LS_KEY = "SHOPPING_LIST_V1";
const LS_ID_KEY = "SHOPPING_LIST_NEXT_ID";
let FALLBACK_MODE = false; // backend 403 bo'lsa true bo'ladi

export const isShoppingFallbackMode = () => FALLBACK_MODE;

const readLS = (): ShoppingListItem[] => {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
};
const writeLS = (arr: ShoppingListItem[]) => {
  localStorage.setItem(LS_KEY, JSON.stringify(arr));
};
const nextId = () => {
  const v = Number(localStorage.getItem(LS_ID_KEY) || "1");
  localStorage.setItem(LS_ID_KEY, String(v + 1));
  return v;
};

const normalizeArray = (data: any): any[] =>
  Array.isArray(data) ? data : Array.isArray(data?.results) ? data.results : [];

/* -------------- Core calls with fallback -------------- */
export const fetchShoppingList = async (): Promise<ShoppingListItem[]> => {
  try {
    const lang = getLanguage();
    const res = await authFetch(`${BACKEND_API}/shopping-list/?lang=${lang}`);
    if (res.status === 403) {
      FALLBACK_MODE = true;
      return readLS();
    }
    if (!res.ok) throw new Error("Failed to fetch shopping list");

    const data = await res.json().catch(() => ({}));
    const items = normalizeArray(data);
    FALLBACK_MODE = false;

    return (items || []).map((it: any) => ({
      id: Number(it.id),
      name: String(it.name ?? "").trim(),
      checked: Boolean(it.checked),
      amount: it.amount ?? null,
      unit: it.unit ?? null,
    })) as ShoppingListItem[];
  } catch (e) {
    console.error(e);
    // xatoda ham fallback
    FALLBACK_MODE = true;
    return readLS();
  }
};

export const createShoppingListItem = async (
  item: Omit<ShoppingListItem, "id">
) => {
  try {
    if (FALLBACK_MODE) {
      const list = readLS();
      const newItem: ShoppingListItem = {
        id: nextId(),
        name: String(item.name ?? "").trim(),
        checked: Boolean(item.checked),
        amount: item.amount ?? null,
        unit: item.unit ?? null,
      };
      writeLS([newItem, ...list]);
      return newItem;
    }

    const lang = getLanguage();
    const res = await authFetch(`${BACKEND_API}/shopping-list/?lang=${lang}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    });

    if (res.status === 403) {
      FALLBACK_MODE = true;
      return await createShoppingListItem(item); // qayta - endi LS ga tushadi
    }
    if (!res.ok) {
      const errorText = await res.text().catch(() => "");
      throw new Error(`Failed to create item: ${errorText}`);
    }

    const data = (await res.json()) as any;
    return {
      id: Number(data.id),
      name: String(data.name ?? "").trim(),
      checked: Boolean(data.checked),
      amount: data.amount ?? null,
      unit: data.unit ?? null,
    } as ShoppingListItem;
  } catch (e) {
    console.error(e);
    FALLBACK_MODE = true;
    // LS bilan davom
    const list = readLS();
    const newItem: ShoppingListItem = {
      id: nextId(),
      name: String(item.name ?? "").trim(),
      checked: Boolean(item.checked),
      amount: item.amount ?? null,
      unit: item.unit ?? null,
    };
    writeLS([newItem, ...list]);
    return newItem;
  }
};

export const updateShoppingListItem = async (
  id: number,
  item: Partial<ShoppingListItem>
) => {
  try {
    if (FALLBACK_MODE) {
      const list = readLS();
      const idx = list.findIndex((x) => x.id === id);
      if (idx >= 0) {
        list[idx] = { ...list[idx], ...item };
        writeLS(list);
        return list[idx];
      }
      return null;
    }

    const lang = getLanguage();
    const res = await authFetch(`${BACKEND_API}/shopping-list/${id}/?lang=${lang}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    });

    if (res.status === 403) {
      FALLBACK_MODE = true;
      return await updateShoppingListItem(id, item); // LS
    }
    if (!res.ok) {
      const errorText = await res.text().catch(() => "");
      throw new Error(`Failed to update item: ${errorText}`);
    }

    const data = (await res.json()) as any;
    return {
      id: Number(data.id),
      name: String(data.name ?? "").trim(),
      checked: Boolean(data.checked),
      amount: data.amount ?? null,
      unit: data.unit ?? null,
    } as ShoppingListItem;
  } catch (e) {
    console.error(e);
    FALLBACK_MODE = true;
    const list = readLS();
    const idx = list.findIndex((x) => x.id === id);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...item };
      writeLS(list);
      return list[idx];
    }
    return null;
  }
};

export const deleteShoppingListItem = async (id: number) => {
  try {
    if (FALLBACK_MODE) {
      const list = readLS().filter((x) => x.id !== id);
      writeLS(list);
      return true;
    }

    const res = await authFetch(`${BACKEND_API}/shopping-list/${id}/`, {
      method: "DELETE",
    });

    if (res.status === 403) {
      FALLBACK_MODE = true;
      return await deleteShoppingListItem(id);
    }
    if (!res.ok) {
      const errorText = await res.text().catch(() => "");
      console.error(`Failed to delete item: ${errorText}`);
      return false;
    }
    return true;
  } catch (e) {
    console.error(e);
    FALLBACK_MODE = true;
    const list = readLS().filter((x) => x.id !== id);
    writeLS(list);
    return true;
  }
};

export const addRecipeIngredients = async (recipeId: number) => {
  try {
    if (FALLBACK_MODE) {
      // Backend yopiq bo'lsa, retseptdan ingredientlarni olib LS ga qo'shamiz
      const recipe = await getRecipeById(String(recipeId));
      if (!recipe || (recipe as any).error) return false;

      const ing = (recipe.ingredients || []) as Array<{
        id?: number | string;
        name: string;
        amount?: string | number | null;
        unit?: string | null;
      }>;

      const list = readLS();
      const addeds: ShoppingListItem[] = ing.map((r) => ({
        id: nextId(),
        name: String(r.name ?? "").trim(),
        checked: false,
        amount: r.amount ?? null,
        unit: r.unit ?? null,
      }));

      writeLS([...addeds, ...list]);
      return true;
    }

    const res = await authFetch(`${BACKEND_API}/shopping-list/add-recipe/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ recipe_id: recipeId }),
    });

    if (res.status === 403) {
      FALLBACK_MODE = true;
      return await addRecipeIngredients(recipeId); // LS varianti
    }
    if (!res.ok) {
      const errorText = await res.text().catch(() => "");
      console.error(`Failed to add recipe ingredients: ${errorText}`);
      return false;
    }
    return true;
  } catch (e) {
    console.error(e);
    FALLBACK_MODE = true;
    // LS varianti
    const recipe = await getRecipeById(String(recipeId));
    if (!recipe || (recipe as any).error) return false;

    const ing = (recipe.ingredients || []) as Array<{
      id?: number | string;
      name: string;
      amount?: string | number | null;
      unit?: string | null;
    }>;

    const list = readLS();
    const addeds: ShoppingListItem[] = ing.map((r) => ({
      id: nextId(),
      name: String(r.name ?? "").trim(),
      checked: false,
      amount: r.amount ?? null,
      unit: r.unit ?? null,
    }));

    writeLS([...addeds, ...list]);
    return true;
  }
};
