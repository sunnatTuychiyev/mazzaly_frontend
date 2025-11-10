import { authFetch } from "@/utils/auth";
import { getLanguage } from "@/contexts/TranslationContext";

const BACKEND_API = import.meta.env.VITE_API_URL || "https://api.mazzaly.uz/api";

if (import.meta.env.DEV) {
  console.log("📦 [RecipeCards] BACKEND_API:", BACKEND_API);
}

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

export const fetchRecipeCards = async (page?: number): Promise<{ recipes: RecipeCard[], next: string | null, hasNextPage: boolean }> => {
  const lang = getLanguage();
  const endpoint = page
    ? `recipe-cards/?lang=${lang}&page=${page}`
    : `recipe-cards/?lang=${lang}`;

  console.log(" fetchRecipeCards calling endpoint:", endpoint);

  const res = await authFetch(endpoint);
  console.log(" fetchRecipeCards response status:", res.status);

  if (!res.ok) {
    console.error(" fetchRecipeCards failed:", res.status, res.statusText);
    throw new Error("Failed to fetch recipes");
  }

  const data = await res.json();
  console.log("🌐 fetchRecipeCards raw data keys:", Object.keys(data));
  console.log("🌐 fetchRecipeCards has results:", 'results' in data, Array.isArray(data.results));

  const pageItems = (data.results ?? data) as any[];
  console.log("🌐 fetchRecipeCards pageItems length:", pageItems.length);

  return {
    recipes: pageItems.map((r: any) => ({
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
      ingredients: (r.ingredients || []).map((i: any) => ({
        name: i.name || "",
        ingredient: i.ingredient || "",
        amount: i.amount || "",
      })),
      author: r.author ? { id: r.author.id, name: r.author.name } : null,
    })),
    next: data.next || null,
    hasNextPage: !!data.next
  };
};

// Backward compatibility function that fetches all pages
export const fetchAllRecipeCards = async (): Promise<RecipeCard[]> => {
  let allRecipes: RecipeCard[] = [];
  let page = 1;

  while (true) {
    const { recipes, hasNextPage } = await fetchRecipeCards(page);
    allRecipes = allRecipes.concat(recipes);

    if (!hasNextPage) break;
    page++;
  }

  return allRecipes;
};
