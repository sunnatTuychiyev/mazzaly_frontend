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

import { useEffect, useState } from "react";
import { fetchAllRecipeCards, fetchRecipeCards, type RecipeCard as APIRecipeCard } from "@/data/recipeCards";
import type { Recipe } from "@/data/recipes";

type State = {
  data: Recipe[];
  isLoading: boolean;
  error: Error | null;
};

export const useRecipeCards = (): State => {
  const [state, setState] = useState<State>({ data: [], isLoading: true, error: null });

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      try {
        const apiCards: APIRecipeCard[] = await fetchAllRecipeCards();

        const mapped: Recipe[] = apiCards.map((r) => ({
          id: String(r.id),
          title: r.name,
          description: r.description,
          image: r.image,
          prepTime: r.prep_time,
          cookTime: r.cook_time,
          servings: 1,
          difficulty: "medium",
          categories: (r.categories || []).map((c) => c.name),

          ingredients: Array.isArray(r.ingredients)
            ? r.ingredients.map((ing: any) =>
                typeof ing === "string"
                  ? { name: ing.trim(), amount: "" }
                  : {
                      name: ing.name || ing.ingredient || "",
                      amount: ing.amount || "",
                    }
              )
            : typeof r.ingredients === "string"
            ? r.ingredients
                .split(",")
                .map((i) => ({ name: i.trim(), amount: "" }))
            : [],

          instructions: Array.isArray(r.instructions)
            ? r.instructions
            : typeof r.instructions === "string"
            ? r.instructions
                .split(".")
                .map((i) => i.trim())
                .filter(Boolean)
            : [],

          isFavorite: false,
          subscription_plan: r.subscription_plan,
          healthy: !!r.healthy,
          premium: !!r.premium,
          author: r.author ?? null,
        }));

        if (!cancelled) setState({ data: mapped, isLoading: false, error: null });
      } catch (e: any) {
        if (!cancelled) setState({ data: [], isLoading: false, error: e });
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
};

///////////////////////////////////////////////////////////////////////////////////////////////
// Pagination hook for loading recipes page by page

type PaginationState = {
  data: Recipe[];
  isLoading: boolean;
  isLoadingMore: boolean;
  error: Error | null;
  hasNextPage: boolean;
  currentPage: number;
};

export const useRecipeCardsPagination = (): PaginationState & {
  loadNextPage: () => Promise<void>;
} => {
  const [state, setState] = useState<PaginationState>({
    data: [],
    isLoading: true,
    isLoadingMore: false,
    error: null,
    hasNextPage: false,
    currentPage: 0,
  });

  const loadPage = async (page: number, append: boolean = false) => {
    console.log(`📡 loadPage called: page=${page}, append=${append}`);
    try {
      if (append) {
        setState(prev => ({ ...prev, isLoadingMore: true }));
      } else {
        setState(prev => ({ ...prev, isLoading: true, error: null }));
      }

      console.log("🔍 Calling fetchRecipeCards...");
      const { recipes, hasNextPage } = await fetchRecipeCards(page);
      console.log("✅ fetchRecipeCards returned:", { recipesCount: recipes.length, hasNextPage });

      const mapped: Recipe[] = recipes.map((r: APIRecipeCard) => ({
        id: String(r.id),
        title: r.name,
        description: r.description,
        image: r.image,
        prepTime: r.prep_time,
        cookTime: r.cook_time,
        servings: 1,
        difficulty: "medium",
        categories: (r.categories || []).map((c) => c.name),
        // Simplify ingredients processing for performance
        ingredients: [],
        instructions: [],
        isFavorite: false,
        subscription_plan: r.subscription_plan,
        healthy: !!r.healthy,
        premium: !!r.premium,
        author: r.author ?? null,
      }));

      console.log("🔄 Mapped recipes:", mapped.length);

      setState(prev => ({
        data: append ? [...prev.data, ...mapped] : mapped,
        isLoading: false,
        isLoadingMore: false,
        error: null,
        hasNextPage,
        currentPage: page,
      }));

      console.log("✅ State updated successfully");
    } catch (e: any) {
      console.error("❌ loadPage error:", e);
      setState(prev => ({
        ...prev,
        isLoading: false,
        isLoadingMore: false,
        error: e,
      }));
    }
  };

  const loadNextPage = async () => {
    if (state.isLoadingMore || !state.hasNextPage) return;
    const nextPage = state.currentPage + 1;
    await loadPage(nextPage, true);
  };

  useEffect(() => {
    console.log("🔄 useRecipeCardsPagination: Initial load starting");
    loadPage(1, false);
  }, []);

  return {
    ...state,
    loadNextPage,
  };
};
