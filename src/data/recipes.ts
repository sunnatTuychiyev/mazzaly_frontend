import { stripHtml } from "string-strip-html";
import Cookies from "js-cookie";
import { authFetch, getAccessToken } from "@/utils/auth";

export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  prepTime: number;
  cookTime: number;
  servings: number;
  difficulty: "easy" | "medium" | "hard";
  categories: string[];
  ingredients: {
    amount: string;
    name: string;
  }[];
  instructions: string[];
  isFavorite: boolean;
  nutrition?: {
    calories: number;
    protein: number;
    fats: number;
    carbs: number;
  };
  subscription_plan: "standard" | "healthy" | "premium";
  healthy: boolean;
  premium: boolean;

  author?: { id: number; name: string } | null;
}

const BACKEND_API = import.meta.env.VITE_LOCAL_API_URL || "https://api.mazzaly.uz/api";

export const getLanguage = (): string => {
  const cookies = document.cookie.split(';').reduce((acc, cookie) => {
    const [name, value] = cookie.trim().split('=');
    acc[name] = value;
    return acc;
  }, {} as Record<string, string>);

  const lang = cookies['language'] || 'uz';
  return ['uz', 'ru'].includes(lang) ? lang : 'uz';
};

export const getUserSubscriptionPlan = (): "standard" | "healthy" | "premium" | null => {
  const userCookie = Cookies.get("user");
  if (userCookie) {
    try {
      const userData = JSON.parse(userCookie);
      const plan = (userData.subscription_plan || "").toLowerCase();
      if (plan === "standard" || plan === "healthy" || plan === "premium") {
        return plan;
      }
      return null;
    } catch (e) {
      console.error("Error parsing user cookie for subscription plan:", e);
      return null;
    }
  }
  return null;
};

export const fetchUserProfile = async (access: string): Promise<{ email: string; subscription_plan: "standard" | "healthy" | "premium" } | null> => {
  try {
    const response = await authFetch(`${BACKEND_API}/profile/`, {
      method: "GET",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${access}` },
    });

    if (response.ok) {
      const data = await response.json();
      const plan = data.subscription_plan;
      return {
        email: data.email,
        subscription_plan: (plan === "standard" || plan === "healthy" || plan === "premium") ? plan : "standard",
      };
    } else {
      console.error("Failed to fetch user profile:", response.status, await response.text());
      return null;
    }
  } catch (error) {
    console.error("Error fetching user profile:", error);
    return null;
  }
};

// ⚠️ DEPRECATED: This function loads ALL recipes at once and is very slow
// Use fetchRecipeCards() with pagination instead
export const getAllRecipes = async (page: number = 1, pageSize: number = 20): Promise<Recipe[]> => {
  const lang = getLanguage();
  const access = getAccessToken();
  const backendBaseUrl = `${BACKEND_API}/recipes/?lang=${lang}&page=${page}&page_size=${pageSize}`;

  try {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
    };
    if (access) {
      headers["Authorization"] = `Bearer ${access}`;
    }

    const backendRes = await authFetch(backendBaseUrl, { headers });

    if (backendRes.ok) {
      const data = await backendRes.json();

      const recipes = data.results.map((r: any): Recipe => ({
        id: r.id.toString(),
        title: r.name,
        description: stripHtml(r.description || "").result,
        image: r.image,
        prepTime: r.prep_time,
        cookTime: r.cook_time,
        servings: r.servings,
        difficulty: "medium",
        categories: (r.categories || []).map((c: any) => c.name),
        ingredients: (r.ingredients || []).map((i: any) => ({
          amount: `${i.amount || ""} ${i.unit || ""}`.trim(),
          name: i.name || "Unknown ingredient",
        })),
        instructions: (r.instructions || []).map((step: any) => step.description),
        isFavorite: false,
        nutrition: {
          calories: r.calories || 0,
          protein: r.protein || 0,
          fats: r.fats || 0,
          carbs: r.carbs || 0,
        },
        subscription_plan: (() => {
          const plan = (r.subscription_plan || "standard").toLowerCase();
          return plan === "standard" || plan === "healthy" || plan === "premium"
            ? plan
            : "standard";
        })(),
        healthy: r.healthy || false,
        premium: r.premium || false,
        author: r.author ? { id: r.author.id, name: r.author.name } : null,
      }));

      return recipes;
    } else {
      console.error("Failed to fetch recipes:", backendRes.status, await backendRes.text());
      return [];
    }
  } catch (error) {
    console.error("getAllRecipes error:", error);
    return [];
  }
};

// Recipe detail cache to prevent repeated API calls
const recipeDetailCache = new Map<string, {recipe: Recipe, timestamp: number}>();
const RECIPE_CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

// Request debouncing to prevent multiple simultaneous requests for same recipe
const pendingRequests = new Map<string, Promise<Recipe | { error: number } | undefined>>();

export const getRecipeById = async (
  id: string,
): Promise<Recipe | { error: number } | undefined> => {
  try {
    const lang = getLanguage();
    const cacheKey = `${id}-${lang}`;
    
    // Check cache first to prevent double API calls
    const cached = recipeDetailCache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < RECIPE_CACHE_DURATION) {
      console.log(`✅ Using cached recipe ${id}`);
      return cached.recipe;
    }

    // Check if there's already a pending request for this recipe
    const pendingRequest = pendingRequests.get(cacheKey);
    if (pendingRequest) {
      console.log(`⏳ Waiting for pending request for recipe ${id}`);
      return await pendingRequest;
    }

    console.log(`🔄 Fetching recipe ${id} from backend`);
    
    // Create the request promise and store it to prevent duplicate requests
    const requestPromise = (async () => {
      try {
        const access = getAccessToken();

        const headers: HeadersInit = {
          "Content-Type": "application/json",
        };
        if (access) {
          headers["Authorization"] = access;
        }

        const backendRes = await authFetch(`${BACKEND_API}/recipes/${id}/?lang=${lang}`, {
          headers,
        });

        if (backendRes.ok) {
          const r = await backendRes.json();

          const recipe: Recipe = {
            id: r.id.toString(),
            title: r.name,
            description: stripHtml(r.description || "").result,
            image: r.image,
            prepTime: r.prep_time,
            cookTime: r.cook_time,
            servings: r.servings,
            difficulty: "medium",
            categories: (r.categories || []).map((c: any) => c.name),
            ingredients: (r.ingredients || []).map((i: any) => ({
              amount: `${i.amount || ""} ${i.unit || ""}`.trim(),
              name: i.name || "Unknown ingredient",
            })),
            instructions: (r.instructions || []).map((step: any) => step.description),
            isFavorite: false,
            nutrition: {
              calories: r.calories || 0,
              protein: r.protein || 0,
              fats: r.fats || 0,
              carbs: r.carbs || 0,
            },
            subscription_plan: (() => {
              const plan = (r.subscription_plan || "standard").toLowerCase();
              return plan === "standard" || plan === "healthy" || plan === "premium"
                ? plan
                : "standard";
            })(),
            healthy: r.healthy || false,
            premium: r.premium || false,
            author: r.author ? { id: r.author.id, name: r.author.name } : null,
          };
          
          // Cache the recipe to prevent double API calls
          recipeDetailCache.set(cacheKey, {
            recipe,
            timestamp: Date.now()
          });
          
          return recipe;
        } else {
          if (backendRes.status === 403) {
            return { error: 403 };
          }
          return { error: backendRes.status };
        }
      } catch {
        return { error: 0 };
      } finally {
        // Remove the request from pending requests
        pendingRequests.delete(cacheKey);
      }
    })();

    // Store the promise to prevent duplicate requests
    pendingRequests.set(cacheKey, requestPromise);
    
    return await requestPromise;
  } catch (error) {
    console.error("getRecipeById error:", error);
    const lang = getLanguage();
    const cacheKey = `${id}-${lang}`;
    pendingRequests.delete(cacheKey);
    return undefined;
  }
};

// Clear recipe cache (useful for testing)
export const clearRecipeCache = () => {
  recipeDetailCache.clear();
  console.log('🗑️ Recipe cache cleared');
};