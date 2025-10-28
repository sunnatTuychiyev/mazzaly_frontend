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

import { authFetch } from "@/utils/auth";
import { getLanguage } from "@/data/recipes";

// src/data/recipeCards.ts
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

  // MUHIM:
  author?: { id: number; name: string } | null;

  // 🧩 Yangi qo‘shilgan maydonlar:
  ingredients?: string[] | { name?: string; ingredient?: string; amount?: string }[] | string;
  instructions?: string[] | string;
}

export const fetchRecipeCards = async (): Promise<RecipeCard[]> => {
  const lang = getLanguage();
  // const firstUrl = `recipe-cards/?lang=${lang}`;
  const firstUrl = `recipes/?lang=${lang}`;
  // const firstUrl = `recipe-cards/?lang=${lang}&include=ingredients`;

  let allRecipes: RecipeCard[] = [];
  let nextUrl: string | null = firstUrl;

  while (nextUrl) {
    const res = await authFetch(nextUrl);
    if (!res.ok) throw new Error("Failed to fetch recipes");
    const data = await res.json();
    const pageItems = (data.results ?? data) as any[];

    // const newRecipes = pageItems.map((r: any) => ({
    //   id: r.id,
    //   name: r.name,
    //   description: r.description || "",
    //   image: r.image,
    //   prep_time: r.prep_time,
    //   cook_time: r.cook_time,
    //   categories: r.categories || [],
    //   subscription_plan: r.subscription_plan || "standard",
    //   healthy: r.healthy ?? false,
    //   premium: r.premium ?? false,

    //   // MUHIM:
    //   author: r.author ? { id: r.author.id, name: r.author.name } : null,
    // }));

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

      // 🧩 ingredients maydonini qo‘shamiz:
      ingredients:
        (r.ingredients || []).map((i: any) => ({
          name: i.name || "",
          ingredient: i.ingredient || "",
          amount: i.amount || "",
        })),

      author: r.author ? { id: r.author.id, name: r.author.name } : null,
    }));

    allRecipes = allRecipes.concat(newRecipes);
    nextUrl = data.next ?? null;
  }

  return allRecipes;
};

