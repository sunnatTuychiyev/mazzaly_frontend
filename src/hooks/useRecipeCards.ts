// import { useQuery } from "@tanstack/react-query";
// import { fetchRecipeCards, RecipeCard } from "@/data/recipeCards";
// import type { Recipe } from "@/data/recipes";

// const mapCardToRecipe = (card: RecipeCard): Recipe => ({
//   id: card.id.toString(),
//   title: card.name,
//   description: card.description || "",
//   image: card.image,
//   prepTime: card.prep_time,
//   cookTime: card.cook_time,
//   servings: 0,
//   difficulty: "medium",
//   categories: (card.categories || []).map((c) => c.name),
//   ingredients: [],
//   instructions: [],
//   isFavorite: false,
//   nutrition: undefined,
//   subscription_plan: card.subscription_plan || "standard",
//   healthy: card.healthy ?? false,
//   premium: card.premium ?? false,
// });

// export const useRecipeCards = () => {
//   return useQuery({
//     queryKey: ["recipe-cards"],
//     queryFn: async (): Promise<Recipe[]> => {
//       const data = await fetchRecipeCards();
//       return data.map(mapCardToRecipe);
//     },
//     staleTime: 1000 * 60 * 10,
//   });
// };

// export default useRecipeCards;

///////////////////////////////////////////////////////////////////////////////////////////////

// src/hooks/useRecipeCards.ts
// import { useEffect, useState } from "react";
// import { fetchRecipeCards, type RecipeCard as APIRecipeCard } from "@/data/recipeCards";
// import type { Recipe } from "@/data/recipes";

// type State = {
//   data: Recipe[];
//   isLoading: boolean;
//   error: Error | null;
// };

// export const useRecipeCards = (): State => {
//   const [state, setState] = useState<State>({ data: [], isLoading: true, error: null });

//   useEffect(() => {
//     let cancelled = false;

//     const run = async () => {
//       try {
//         const apiCards: APIRecipeCard[] = await fetchRecipeCards();

//         const mapped: Recipe[] = apiCards.map((r) => ({
//           id: String(r.id),
//           title: r.name,
//           description: r.description,
//           image: r.image,
//           prepTime: r.prep_time,
//           cookTime: r.cook_time,
//           servings: 1,               // backendda bo'lmasa, 1 bilan to'ldiramiz
//           difficulty: "medium",
//           categories: (r.categories || []).map((c) => c.name),
//           ingredients: [],
//           instructions: [],
//           isFavorite: false,
//           subscription_plan: r.subscription_plan,
//           healthy: !!r.healthy,
//           premium: !!r.premium,

//           // MUHIM: author'ni yo'qotmaymiz
//           author: r.author ?? null,
//         }));

//         if (!cancelled) setState({ data: mapped, isLoading: false, error: null });
//       } catch (e: any) {
//         if (!cancelled) setState({ data: [], isLoading: false, error: e });
//       }
//     };

//     run();
//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   return state;
// };

///////////////////////////////////////////////////////////////////////////////////////////////

// import { useEffect, useState } from "react";
// import { fetchRecipeCards, type RecipeCard as APIRecipeCard } from "@/data/recipeCards";
// import type { Recipe } from "@/data/recipes";

// type State = {
//   data: Recipe[];
//   isLoading: boolean;
//   error: Error | null;
// };

// export const useRecipeCards = (): State => {
//   const [state, setState] = useState<State>({ data: [], isLoading: true, error: null });

//   useEffect(() => {
//     let cancelled = false;

//     const run = async () => {
//       try {
//         const apiCards: APIRecipeCard[] = await fetchRecipeCards();

//         const mapped: Recipe[] = apiCards.map((r) => ({
//           id: String(r.id),
//           title: r.name,
//           description: r.description,
//           image: r.image,
//           prepTime: r.prep_time,
//           cookTime: r.cook_time,
//           servings: 1,
//           difficulty: "medium",
//           categories: (r.categories || []).map((c) => c.name),

//           ingredients: Array.isArray(r.ingredients)
//             ? r.ingredients.map((ing: any) =>
//                 typeof ing === "string"
//                   ? { name: ing.trim(), amount: "" }
//                   : {
//                       name: ing.name || ing.ingredient || "",
//                       amount: ing.amount || "",
//                     }
//               )
//             : typeof r.ingredients === "string"
//             ? r.ingredients
//                 .split(",")
//                 .map((i) => ({ name: i.trim(), amount: "" }))
//             : [],

//           instructions: Array.isArray(r.instructions)
//             ? r.instructions
//             : typeof r.instructions === "string"
//             ? r.instructions
//                 .split(".")
//                 .map((i) => i.trim())
//                 .filter(Boolean)
//             : [],

//           isFavorite: false,
//           subscription_plan: r.subscription_plan,
//           healthy: !!r.healthy,
//           premium: !!r.premium,
//           author: r.author ?? null,
//         }));

//         if (!cancelled) setState({ data: mapped, isLoading: false, error: null });
//       } catch (e: any) {
//         if (!cancelled) setState({ data: [], isLoading: false, error: e });
//       }
//     };

//     run();
//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   return state;
// };

///////////////////////////////////////////////////////////////////////////////////////////////

import { useEffect, useState, useCallback } from "react";
import { fetchRecipeCards, type RecipeCard as APIRecipeCard } from "@/data/recipeCards";
import type { Recipe } from "@/data/recipes";
import { useTranslation } from "@/contexts/TranslationContext";

type State = {
  data: Recipe[];
  isLoading: boolean;
  error: Error | null;
  hasNext: boolean;
  totalCount: number;
  currentPage: number;
  isLoadingMore: boolean;
};

type Actions = {
  loadMore: () => Promise<void>;
  reset: () => void;
};

// ⚡ OPTIMIZED: Pagination + Caching Hook
export const useRecipeCards = (): State & Actions => {
  const { language } = useTranslation();
  const [state, setState] = useState<State>({
    data: [],
    isLoading: true,
    error: null,
    hasNext: false,
    totalCount: 0,
    currentPage: 1,
    isLoadingMore: false
  });

  // isLoadingMore is now part of state object

  const cacheKey = `recipes-cache-${language}`;
  const cacheDuration = 5 * 60 * 1000; // 5 minutes
  
  // Keep track of loaded pages to prevent re-fetching
  const [loadedPages, setLoadedPages] = useState(new Set<number>());

  const loadRecipes = useCallback(async (page: number = 1, append: boolean = false) => {
    try {
      if (!append) setState(prev => ({ ...prev, isLoading: true, error: null }));
      else setState(prev => ({ ...prev, isLoadingMore: true }));

      // Check cache for first page
      if (page === 1 && !append) {
        const cached = sessionStorage.getItem(cacheKey);
        if (cached) {
          try {
            const { data: cachedData, timestamp } = JSON.parse(cached);
            if (Date.now() - timestamp < cacheDuration) {
              const mapped: Recipe[] = cachedData.recipes.map((r: APIRecipeCard) => ({
                id: String(r.id),
                title: r.name,
                description: r.description,
                image: r.image,
                prepTime: r.prep_time,
                cookTime: r.cook_time,
                servings: 1,
                difficulty: "medium" as const,
                categories: (r.categories || []).map((c) => c.name),
                ingredients: [],
                instructions: [],
                isFavorite: false,
                subscription_plan: r.subscription_plan,
                healthy: !!r.healthy,
                premium: !!r.premium,
                author: r.author ?? null,
              }));
              
              console.log(`💾 Loading from cache: ${mapped.length} recipes`);
              setState({
                data: mapped,
                isLoading: false,
                error: null,
                hasNext: cachedData.hasNext,
                totalCount: cachedData.totalCount,
                currentPage: 1, // Cache is always for first page
                isLoadingMore: false
              });
              return;
            }
          } catch (e) {
            sessionStorage.removeItem(cacheKey);
          }
        }
      }

      const result = await fetchRecipeCards(page, 20, language);
      
      const mapped: Recipe[] = result.recipes.map((r) => {
        console.log(`📦 Recipe ${r.id}:`, {
          title: r.name,
          image: r.image,
          categories: r.categories,
          categoriesCount: r.categories?.length || 0
        });
        
        return {
          id: String(r.id),
          title: r.name,
          description: r.description,
          image: r.image,
          prepTime: r.prep_time,
          cookTime: r.cook_time,
          servings: 1,
          difficulty: "medium" as const,
          categories: (r.categories || []).map((c) => c.name),
          ingredients: [],
          instructions: [],
          isFavorite: false,
          subscription_plan: r.subscription_plan,
          healthy: !!r.healthy,
          premium: !!r.premium,
          author: r.author ?? null,
        };
      });

      // Cache first page
      if (page === 1) {
        sessionStorage.setItem(cacheKey, JSON.stringify({
          data: result,
          timestamp: Date.now()
        }));
      }

      setState(prev => {
        const prevDataLength = prev.data.length;
        const newData = append ? [...prev.data, ...mapped] : mapped;
        console.log(`📊 State update: page=${page}, append=${append}`);
        console.log(`   📦 Previous data: ${prevDataLength} recipes`);
        console.log(`   📦 New recipes: ${mapped.length} recipes`);
        console.log(`   📦 Total after update: ${newData.length} recipes`);
        console.log(`   🔗 hasNext: ${result.hasNext}`);
        
        return {
          data: newData,
          isLoading: false,
          error: null,
          hasNext: result.hasNext,
          totalCount: result.totalCount,
          currentPage: page,
          isLoadingMore: false // Reset loadingMore after successful fetch
        };
      });
      
      // Mark this page as loaded
      setLoadedPages(prev => new Set([...prev, page]));
    } catch (e: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: e,
        data: append ? prev.data : []
      }));
    } finally {
      if (append) setState(prev => ({ ...prev, isLoadingMore: false }));
    }
  }, [cacheKey, cacheDuration, language]);

  const loadMore = useCallback(async () => {
    if (state.isLoadingMore || !state.hasNext) {
      console.log(`⚠️ LoadMore blocked: isLoadingMore=${state.isLoadingMore}, hasNext=${state.hasNext}`);
      return;
    }
    
    const nextPage = state.currentPage + 1;
    console.log(`📄 Loading page ${nextPage} (current: ${state.currentPage})`);
    await loadRecipes(nextPage, true);
  }, [state.isLoadingMore, state.hasNext, state.currentPage, loadRecipes]);

  const reset = useCallback(() => {
    sessionStorage.removeItem(cacheKey);
    setLoadedPages(new Set());
    setState({
      data: [],
      isLoading: true,
      error: null,
      hasNext: false,
      totalCount: 0,
      currentPage: 1,
      isLoadingMore: false
    });
    loadRecipes(1, false);
  }, [cacheKey, loadRecipes]);

  useEffect(() => {
    loadRecipes(1, false);
  }, [loadRecipes]);

  // Reset loaded pages when language (cacheKey) changes
  useEffect(() => {
    setLoadedPages(new Set());
  }, [cacheKey]);

  return {
    ...state,
    loadMore,
    reset
  };
};

// Legacy hook for compatibility
export const useAllRecipeCards = (): { data: Recipe[]; isLoading: boolean; error: Error | null } => {
  const { data, isLoading, error } = useRecipeCards();
  return { data, isLoading, error };
};
