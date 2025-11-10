import { authFetch } from "@/utils/auth";
import { getLanguage } from "@/contexts/TranslationContext";

const BACKEND_API = (import.meta.env.VITE_LOCAL_API_URL || "https://api.mazzaly.uz/api").trim();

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
  const url = page
    ? `${BACKEND_API}/recipe-cards/?lang=${lang}&page=${page}`
    : `${BACKEND_API}/recipe-cards/?lang=${lang}`;

  const res = await authFetch(url);
  if (!res.ok) throw new Error("Failed to fetch recipes");

  const data = await res.json();
  const pageItems = (data.results ?? data) as any[];

  const recipes = pageItems.map((r: any) => ({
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
  }));

  return {
    recipes,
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
