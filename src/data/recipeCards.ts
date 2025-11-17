// import { authFetch } from "@/utils/auth";
// import { getLanguage } from "@/data/recipes";

// export interface RecipeCard {
//   id: number;
//   name: string;
//   description: string;
//   image: string;
//   prep_time: number;
//   cook_time: number;
//   categories: { id: number; name: string }[];
//   subscription_plan: "standard" | "healthy" | "premium";
//   healthy?: boolean;
//   premium?: boolean;
// }

// export const fetchRecipeCards = async (): Promise<RecipeCard[]> => {
//   const lang = getLanguage();
//   const firstUrl = `recipe-cards/?lang=${lang}`; // relatif endpoint

//   let allRecipes: RecipeCard[] = [];
//   let nextUrl: string | null = firstUrl;

//   try {
//     while (nextUrl) {
//       const res = await authFetch(nextUrl);
//       if (!res.ok) throw new Error("Failed to fetch recipes");
//       const data = await res.json();

//       const pageItems = (data.results ?? data) as any[];

//       const newRecipes = pageItems.map((r: any) => ({
//         id: r.id,
//         name: r.name,
//         description: r.description || "",
//         image: r.image,
//         prep_time: r.prep_time,
//         cook_time: r.cook_time,
//         categories: r.categories || [],
//         subscription_plan: r.subscription_plan || "standard",
//         healthy: r.healthy ?? false,
//         premium: r.premium ?? false,
//       }));

//       allRecipes = allRecipes.concat(newRecipes);
//       nextUrl = data.next ?? null; // absolute bo'lsa ham ishlaydi
//     }

//     return allRecipes;
//   } catch (e) {
//     console.error("Ошибка при загрузке рецептов:", e);
//     return [];
//   }
// };

///////////////////////////////////////////////////////////////////////////////////////////////

// import { authFetch } from "@/utils/auth";
// import { getLanguage } from "@/data/recipes";

// const BACKEND_API = (import.meta.env.VITE_API_BASE_URL || "https://api.mazzaly.uz/api").trim();

// // src/data/recipeCards.ts
// export interface RecipeCard {
//   id: number;
//   name: string;
//   description: string;
//   image: string;
//   prep_time: number;
//   cook_time: number;
//   categories: { id: number; name: string }[];
//   subscription_plan: "standard" | "healthy" | "premium";
//   healthy?: boolean;
//   premium?: boolean;
//   author?: { id: number; name: string } | null;
//   ingredients?: string[] | { name?: string; ingredient?: string; amount?: string }[] | string;
//   instructions?: string[] | string;
// }

// // export const fetchRecipeCards = async (): Promise<RecipeCard[]> => {
// //   const lang = getLanguage();
// //   // const firstUrl = `recipe-cards/?lang=${lang}`;
// //   const firstUrl = `recipes/?lang=${lang}`;
// //   // const firstUrl = `recipe-cards/?lang=${lang}&include=ingredients`;

// //   let allRecipes: RecipeCard[] = [];
// //   let nextUrl: string | null = firstUrl;

// //   while (nextUrl) {
// //     const res = await authFetch(nextUrl);
// //     if (!res.ok) throw new Error("Failed to fetch recipes");
// //     const data = await res.json();
// //     const pageItems = (data.results ?? data) as any[];

// //     // const newRecipes = pageItems.map((r: any) => ({
// //     //   id: r.id,
// //     //   name: r.name,
// //     //   description: r.description || "",
// //     //   image: r.image,
// //     //   prep_time: r.prep_time,
// //     //   cook_time: r.cook_time,
// //     //   categories: r.categories || [],
// //     //   subscription_plan: r.subscription_plan || "standard",
// //     //   healthy: r.healthy ?? false,
// //     //   premium: r.premium ?? false,

// //     //   // MUHIM:
// //     //   author: r.author ? { id: r.author.id, name: r.author.name } : null,
// //     // }));

// //     const newRecipes = pageItems.map((r: any) => ({
// //       id: r.id,
// //       name: r.name,
// //       description: r.description || "",
// //       image: r.image,
// //       prep_time: r.prep_time,
// //       cook_time: r.cook_time,
// //       categories: r.categories || [],
// //       subscription_plan: r.subscription_plan || "standard",
// //       healthy: r.healthy ?? false,
// //       premium: r.premium ?? false,

// //       // 🧩 ingredients maydonini qo‘shamiz:
// //       ingredients:
// //         (r.ingredients || []).map((i: any) => ({
// //           name: i.name || "",
// //           ingredient: i.ingredient || "",
// //           amount: i.amount || "",
// //         })),

// //       author: r.author ? { id: r.author.id, name: r.author.name } : null,
// //     }));

// //     allRecipes = allRecipes.concat(newRecipes);
// //     nextUrl = data.next ?? null;
// //   }

// //   return allRecipes;
// // };

// export const fetchRecipeCards = async (): Promise<RecipeCard[]> => {
//   const lang = getLanguage();
//   const firstUrl = `${BACKEND_API}/recipes/?lang=${lang}`;

//   let allRecipes: RecipeCard[] = [];
//   let nextUrl: string | null = firstUrl;

//   while (nextUrl) {
//     const res = await authFetch(nextUrl);
//     if (!res.ok) throw new Error("Failed to fetch recipes");
//     const data = await res.json();
//     const pageItems = (data.results ?? data) as any[];

//     const newRecipes = pageItems.map((r: any) => ({
//       id: r.id,
//       name: r.name,
//       description: r.description || "",
//       image: r.image,
//       prep_time: r.prep_time,
//       cook_time: r.cook_time,
//       categories: r.categories || [],
//       subscription_plan: r.subscription_plan || "standard",
//       healthy: r.healthy ?? false,
//       premium: r.premium ?? false,
//       ingredients: (r.ingredients || []).map((i: any) => ({
//         name: i.name || "",
//         ingredient: i.ingredient || "",
//         amount: i.amount || "",
//       })),
//       author: r.author ? { id: r.author.id, name: r.author.name } : null,
//     }));

//     allRecipes = allRecipes.concat(newRecipes);

//     // 🔁 Keyingi sahifani to'g'ri aniqlash
//     if (data.next) {
//       if (data.next.startsWith("http")) {
//         nextUrl = data.next;
//       } else if (data.next.startsWith("/")) {
//         nextUrl = `${BACKEND_API}${data.next}`;
//       } else {
//         nextUrl = `${BACKEND_API}/${data.next}`;
//       }
//     } else {
//       nextUrl = null;
//     }
//   }

//   return allRecipes;
// };

///////////////////////////////////////////////////////////////////////////////////////////////

// import { authFetch } from "@/utils/auth";
// import { getLanguage } from "@/contexts/TranslationContext";

// const BACKEND_API = (import.meta.env.VITE_API_BASE_URL || "https://api.mazzaly.uz/api").trim();

// export interface RecipeCard {
//   id: number;
//   name: string;
//   description: string;
//   image: string;
//   prep_time: number;
//   cook_time: number;
//   categories: { id: number; name: string }[];
//   subscription_plan: "standard" | "healthy" | "premium";
//   healthy?: boolean;
//   premium?: boolean;
//   author?: { id: number; name: string } | null;
//   ingredients?: string[] | { name?: string; ingredient?: string; amount?: string }[] | string;
//   instructions?: string[] | string;
// }

// export const fetchRecipeCards = async (): Promise<RecipeCard[]> => {
//   const lang = getLanguage();
//   const firstUrl = `${BACKEND_API}/recipes/?lang=${lang}`;

//   let allRecipes: RecipeCard[] = [];
//   let nextUrl: string | null = firstUrl;

//   while (nextUrl) {
//     const res = await authFetch(nextUrl);
//     if (!res.ok) throw new Error("Failed to fetch recipes");

//     const data = await res.json();
//     const pageItems = (data.results ?? data) as any[];

//     const newRecipes = pageItems.map((r: any) => ({
//       id: r.id,
//       name: r.name,
//       description: r.description || "",
//       image: r.image,
//       prep_time: r.prep_time,
//       cook_time: r.cook_time,
//       categories: r.categories || [],
//       subscription_plan: r.subscription_plan || "standard",
//       healthy: r.healthy ?? false,
//       premium: r.premium ?? false,
//       ingredients: (r.ingredients || []).map((i: any) => ({
//         name: i.name || "",
//         ingredient: i.ingredient || "",
//         amount: i.amount || "",
//       })),
//       author: r.author ? { id: r.author.id, name: r.author.name } : null,
//     }));

//     allRecipes = allRecipes.concat(newRecipes);

//     if (data.next) {
//       if (data.next.startsWith("http")) nextUrl = data.next;
//       else if (data.next.startsWith("/")) nextUrl = `${BACKEND_API}${data.next}`;
//       else nextUrl = `${BACKEND_API}/${data.next}`;
//     } else nextUrl = null;
//   }

//   return allRecipes;
// };

////////////////////////////////////////////////////////////////////////////////////////////////

import { authFetch } from "@/utils/auth";
import { getLanguage } from "@/contexts/TranslationContext";

const BACKEND_API = (import.meta.env.VITE_API_BASE_URL || "https://api.mazzaly.uz/api").trim();

export interface RecipeCard {
  id: number;
  name: string;
  description: string;
  image: string;
  prep_time: number;
  cook_time: number;
  categories: { id: number; name: string }[];
  subscription_plan: "standard" | "healthy" | "premium";
  healthy?: boolean;
  premium?: boolean;
  author?: { id: number; name: string } | null;
  ingredients?: string[] | { name?: string; ingredient?: string; amount?: string }[] | string;
  instructions?: string[] | string;
}

export const fetchRecipeCards = async (): Promise<RecipeCard[]> => {
  const lang = getLanguage();
  // ✅ Optimizatsiya: recipe-cards endpoint'ini ishlatish (ingredients/instructions yo'q)
  const firstUrl = `${BACKEND_API}/recipe-cards/?lang=${lang}`;

  let allRecipes: RecipeCard[] = [];
  let nextUrl: string | null = firstUrl;

  while (nextUrl) {
    const res = await authFetch(nextUrl);
    if (!res.ok) throw new Error("Failed to fetch recipes");

    const data = await res.json();
    const pageItems = (data.results ?? data) as any[];

    const newRecipes = pageItems.map((r: any) => ({
      id: r.id,
      name: r.name,
      description: r.description || "",
      image: r.image,
      prep_time: r.prep_time,
      cook_time: r.cook_time,
      categories: r.categories || [],
      subscription_plan: r.subscription_plan || "standard",
      healthy: r.healthy ?? false,
      premium: r.premium ?? false,
      // ✅ recipe-cards'da ingredients/instructions bo'lmaydi (faqat detail'da kerak)
      ingredients: [],
      instructions: [],
      author: r.author ? { id: r.author.id, name: r.author.name } : null,
    }));

    allRecipes = allRecipes.concat(newRecipes);

    if (data.next) {
      if (data.next.startsWith("http")) nextUrl = data.next;
      else if (data.next.startsWith("/")) nextUrl = `${BACKEND_API}${data.next}`;
      else nextUrl = `${BACKEND_API}/${data.next}`;
    } else nextUrl = null;
  }

  return allRecipes;
};
