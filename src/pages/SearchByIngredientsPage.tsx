// import {
//   useState,
//   useEffect,
//   useCallback,
//   createContext,
//   useContext,
//   useLayoutEffect,
//   useRef,
// } from "react";
// import Cookies from "js-cookie";
// import Navbar from "@/components/Navbar";
// import RecipeCard from "@/components/RecipeCard";
// import { Button } from "@/components/ui/button";
// import { Search } from "lucide-react";
// import { Badge } from "@/components/ui/badge";
// import { Input } from "@/components/ui/input";
// import { Recipe } from "@/data/recipes";
// import MobileBottomNavbar from "@/components/MobileBottomNavbar";
// import { Link } from "react-router-dom";
// import { useRecipeCards } from "@/hooks/useRecipeCards";

// const ITEMS_PER_LOAD = 12;

// interface LanguageContextType {
//   language: string;
//   setLanguage: (lang: string) => void;
// }

// const LanguageContext = createContext<LanguageContextType | undefined>(
//   undefined
// );

// const translations = {
//   en: {
//     title: "Search Recipes by Ingredients",
//     description:
//       "Enter ingredients you have on hand and discover delicious recipes you can make.",
//     placeholder: "e.g. chicken, tomato, garlic",
//     addButton: "Add",
//     clearAll: "Clear All",
//     searchButton: "Search Recipes",
//     loading: "Loading...",
//     showMore: "Show more",
//     recipesFound: (count: number) =>
//       `${count} recipe${count !== 1 ? "s" : ""} found`,
//     noRecipes: "No recipes found",
//     noRecipesDescription:
//       "Try different ingredients or remove some from your list.",
//   },
//   uz: {
//     title: "Ingridientlar bo'yicha retseptlarni qidirish",
//     description:
//       "Qo'lingizdagi ingredientlarni kiriting va mazali retseptlarni kashf eting.",
//     placeholder: "masalan, tovuq, pomidor, sarimsoq",
//     addButton: "Qo‘shish",
//     clearAll: "Hammasini tozalash",
//     searchButton: "Retseptlarni qidirish",
//     loading: "Yuklanmoqda...",
//     showMore: "Ko‘proq ko‘rsatish",
//     recipesFound: (count: number) => `${count} ta retsept topildi`,
//     noRecipes: "Retseptlar topilmadi",
//     noRecipesDescription:
//       "Boshqa ingredientlarni sinab ko‘ring yoki ro‘yxatdan ba’zilarini o‘chiring.",
//   },
//   ru: {
//     title: "Поиск рецептов по ингредиентам",
//     description:
//       "Введите имеющиеся у вас ингредиенты и найдите вкусные рецепты.",
//     placeholder: "например, курица, помидор, чеснок",
//     addButton: "Добавить",
//     clearAll: "Очистить все",
//     searchButton: "Искать рецепты",
//     loading: "Загрузка...",
//     showMore: "Показать ещё",
//     recipesFound: (count: number) =>
//       `Найдено ${count} рецепт${
//         count % 10 === 1 && count % 100 !== 11 ? "" : "ов"
//       }`,
//     noRecipes: "Рецепты не найдены",
//     noRecipesDescription:
//       "Попробуйте другие ингредиенты или удалите некоторые из списка.",
//   },
// };

// const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
//   children,
// }) => {
//   const [language, setLanguage] = useState<string>(
//     Cookies.get("language") || "en"
//   );

//   useEffect(() => {
//     Cookies.set("language", language, { expires: 365 });
//   }, [language]);

//   return (
//     <LanguageContext.Provider value={{ language, setLanguage }}>
//       {children}
//     </LanguageContext.Provider>
//   );
// };

// const useLanguage = () => {
//   const context = useContext(LanguageContext);
//   if (!context) {
//     throw new Error("useLanguage must be used within a LanguageProvider");
//   }
//   return context;
// };

// // ---
// // ## Main Component: SearchByIngredientsPage
// // ---

// const SCROLL_POSITION_KEY = "search-by-ingredients-scroll-position";
// const INGREDIENTS_STATE_KEY = "search-by-ingredients-state";
// const VISIBLE_RECIPES_COUNT_KEY = "search-by-ingredients-visible-count";

// const SearchByIngredientsPage = () => {
//   const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
//   const [ingredientInput, setIngredientInput] = useState("");
//   const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>([]);
//   const [visibleRecipes, setVisibleRecipes] = useState<Recipe[]>([]);
//   const [isFetchingMore, setIsFetchingMore] = useState(false);
//   const { language } = useLanguage();
//   const t = translations[language as keyof typeof translations];
//   const { data: allRecipes = [], isLoading } = useRecipeCards();
//   const isInitialLoad = useRef(true); // Сохраняем позицию скролла и количество рецептов перед уходом со страницы

//   useLayoutEffect(() => {
//     return () => {
//       sessionStorage.setItem(SCROLL_POSITION_KEY, window.scrollY.toString());
//       sessionStorage.setItem(
//         VISIBLE_RECIPES_COUNT_KEY,
//         visibleRecipes.length.toString()
//       );
//     };
//   }, [visibleRecipes]); // Восстановление состояния и фильтрация при первой загрузке

//   useEffect(() => {
//     if (isLoading || allRecipes.length === 0) return;
//     if (!isInitialLoad.current) return;

//     let restoredIngredients: string[] = [];
//     const savedState = sessionStorage.getItem(INGREDIENTS_STATE_KEY);
//     if (savedState) {
//       try {
//         const { ingredients } = JSON.parse(savedState);
//         restoredIngredients = ingredients;
//       } catch (e) {
//         console.error("Failed to parse saved ingredients state:", e);
//       }
//     }
//     setSelectedIngredients(restoredIngredients);

//     const results =
//       restoredIngredients.length > 0
//         ? allRecipes.filter((recipe) =>
//             restoredIngredients.every((ingredient) =>
//               recipe.ingredients.some((ing) =>
//                 ing.name.toLowerCase().includes(ingredient.toLowerCase())
//               )
//             )
//           )
//         : allRecipes;

//     setFilteredRecipes(results);

//     const savedVisibleCount = parseInt(
//       sessionStorage.getItem(VISIBLE_RECIPES_COUNT_KEY) || "0",
//       10
//     );
//     const visibleCount =
//       savedVisibleCount > 0 ? savedVisibleCount : ITEMS_PER_LOAD;
//     setVisibleRecipes(results.slice(0, visibleCount));
//     const savedScrollY = sessionStorage.getItem(SCROLL_POSITION_KEY);
//     if (savedScrollY && visibleCount > 0) {
//       setTimeout(() => {
//         window.scrollTo(0, parseInt(savedScrollY, 10));
//       }, 50);
//     }

//     isInitialLoad.current = false;
//   }, [isLoading, allRecipes]); // Эффект для фильтрации, запускается только при изменении ингредиентов

//   useEffect(() => {
//     if (isLoading || allRecipes.length === 0 || isInitialLoad.current) return;

//     const results =
//       selectedIngredients.length > 0
//         ? allRecipes.filter((recipe) =>
//             selectedIngredients.every((ingredient) =>
//               recipe.ingredients.some((ing) =>
//                 ing.name.toLowerCase().includes(ingredient.toLowerCase())
//               )
//             )
//           )
//         : allRecipes;

//     setFilteredRecipes(results); // Устанавливаем количество видимых рецептов, сохраняя текущее количество, // но не превышая количество в новом отфильтрованном списке. // Это предотвратит сброс "показать ещё"
//     setVisibleRecipes((prevVisibleRecipes) =>
//       results.slice(
//         0,
//         Math.min(prevVisibleRecipes.length, results.length) || ITEMS_PER_LOAD
//       )
//     ); // Сбрасываем скролл, только если список ингредиентов пуст
//     if (selectedIngredients.length === 0) {
//       window.scrollTo(0, 0);
//     }
//   }, [selectedIngredients, allRecipes, isLoading]); // Сохранение ингредиентов в sessionStorage при их изменении

//   useEffect(() => {
//     sessionStorage.setItem(
//       INGREDIENTS_STATE_KEY,
//       JSON.stringify({ ingredients: selectedIngredients })
//     );
//   }, [selectedIngredients]);

//   const handleAddIngredient = () => {
//     const trimmed = ingredientInput.trim();
//     if (trimmed && !selectedIngredients.includes(trimmed.toLowerCase())) {
//       setSelectedIngredients((prev) => [...prev, trimmed.toLowerCase()]);
//     }
//     setIngredientInput("");
//   };

//   const handleRemoveIngredient = (ingredient: string) => {
//     setSelectedIngredients((prev) => prev.filter((ing) => ing !== ingredient));
//   };
//   const loadMoreRecipes = useCallback(() => {
//     if (visibleRecipes.length >= filteredRecipes.length || isFetchingMore) {
//       return;
//     }

//     setIsFetchingMore(true);
//     setTimeout(() => {
//       setVisibleRecipes((prev) => [
//         ...prev,
//         ...filteredRecipes.slice(prev.length, prev.length + ITEMS_PER_LOAD),
//       ]);
//       setIsFetchingMore(false);
//     }, 400);
//   }, [filteredRecipes, visibleRecipes, isFetchingMore]);

//   return (
//     <div className="min-h-screen bg-white">
//       <Navbar />
//       <div className="container px-4 py-8">
//         <div className="mb-10 text-center">
//           <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">
//             {t.title}
//           </h1>
//           <p className="text-muted-foreground max-w-2xl mx-auto">
//             {t.description}
//           </p>
//         </div>
//         <div className="mb-8 max-w-3xl mx-auto">
//           <div className="flex gap-2 mb-4">
//             <Input
//               type="text"
//               placeholder={t.placeholder}
//               value={ingredientInput}
//               onChange={(e) => setIngredientInput(e.target.value)}
//               onKeyDown={(e) => {
//                 if (e.key === "Enter") {
//                   e.preventDefault();
//                   handleAddIngredient();
//                 }
//               }}
//               className="flex-1"
//               list="ingredient-options"
//             />
//             <Button
//               onClick={handleAddIngredient}
//               disabled={!ingredientInput.trim()}
//             >
//               {t.addButton}
//             </Button>
//           </div>
//           {selectedIngredients.length > 0 && (
//             <div className="flex flex-wrap gap-2 mb-4">
//               {selectedIngredients.map((ing) => (
//                 <Badge
//                   key={ing}
//                   variant="secondary"
//                   className="px-3 py-2 text-sm cursor-pointer"
//                   onClick={() => handleRemoveIngredient(ing)}
//                 >
//                   {ing}
//                   <span className="ml-1 text-xs">&times;</span>
//                 </Badge>
//               ))}
//               <Button
//                 variant="ghost"
//                 size="sm"
//                 onClick={() => {
//                   setSelectedIngredients([]);
//                   window.scrollTo(0, 0); // Прокручиваем вверх при очистке
//                 }}
//                 className="text-xs"
//               >
//                 {t.clearAll}
//               </Button>
//             </div>
//           )}
//           <Button
//             onClick={() => {}}
//             className="w-full flex items-center justify-center gap-2"
//             disabled={isLoading}
//           >
//             <Search className="h-4 w-4" />
//             {t.searchButton}
//           </Button>
//         </div>
//         <div className="mt-10">
//           <h2 className="text-2xl font-serif font-bold mb-6 text-center">
//             {isLoading ? (
//               <div role="status" className="flex justify-center items-center">
//                 <svg
//                   aria-hidden="true"
//                   className="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
//                   viewBox="0 0 100 101"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
//                     fill="currentColor"
//                   />
//                   <path
//                     d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
//                     fill="currentFill"
//                   />
//                 </svg>
//                 <span className="sr-only">{t.loading}</span>
//               </div>
//             ) : (
//               t.recipesFound(filteredRecipes.length)
//             )}
//           </h2>
//           {!isLoading && visibleRecipes.length > 0 ? (
//             <>
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//                 {visibleRecipes.map((recipe) => (
//                   <Link to={`/recipe/${recipe.id}`} key={recipe.id}>
//                     <RecipeCard recipe={recipe} />
//                   </Link>
//                 ))}
//               </div>
//               {visibleRecipes.length < filteredRecipes.length && (
//                 <div className="text-center py-10">
//                   <Button
//                     onClick={loadMoreRecipes}
//                     disabled={isFetchingMore}
//                     className="w-1/2 md:w-1/3"
//                   >
//                     {isFetchingMore ? "Загрузка..." : t.showMore}
//                   </Button>
//                 </div>
//               )}
//             </>
//           ) : !isLoading ? (
//             <div className="text-center py-16">
//               <h3 className="text-xl font-medium mb-2">{t.noRecipes}</h3>
//               <p className="text-muted-foreground">{t.noRecipesDescription}</p>
//             </div>
//           ) : null}
//         </div>
//       </div>
//     </div>
//   );
// };

// const WrappedSearchByIngredientsPage = () => (
//   <LanguageProvider>
//     <SearchByIngredientsPage />
//     <MobileBottomNavbar />
//   </LanguageProvider>
// );

// export default WrappedSearchByIngredientsPage;

///////////////////////////////////////////////////////////////////////////////////

import {
  useState,
  useEffect,
  useCallback,
  createContext,
  useContext,
  useRef,
} from "react";
import Cookies from "js-cookie";
import Navbar from "@/components/Navbar";
import RecipeCard from "@/components/RecipeCard";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Recipe } from "@/data/recipes";
import { useSEO } from "@/hooks/useSEO";
import MobileBottomNavbar from "@/components/MobileBottomNavbar";
import { Link, useLocation } from "react-router-dom";
import { useRecipeCards } from "@/hooks/useRecipeCards";

const ITEMS_PER_LOAD = 12;

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

const translations = {
  uz: {
    title: "Ingridientlar bo'yicha retseptlarni qidirish",
    description:
      "Qo'lingizdagi ingredientlarni kiriting va mazali retseptlarni kashf eting.",
    placeholder: "masalan, tovuq, pomidor, sarimsoq",
    addButton: "Qo‘shish",
    clearAll: "Hammasini tozalash",
    searchButton: "Retseptlarni qidirish",
    loading: "Yuklanmoqda...",
    showMore: "Ko‘proq ko‘rsatish",
    recipesFound: (count: number) => `${count} ta retsept topildi`,
    noRecipes: "Retseptlar topilmadi",
    noRecipesDescription:
      "Boshqa ingredientlarni sinab ko‘ring yoki ro‘yxatdan ba’zilarini o‘chiring.",
  },
  ru: {
    title: "Поиск рецептов по ингредиентам",
    description:
      "Введите имеющиеся у вас ингредиенты и найдите вкусные рецепты.",
    placeholder: "например, курица, помидор, чеснок",
    addButton: "Добавить",
    clearAll: "Очистить все",
    searchButton: "Искать рецепты",
    loading: "Загрузка...",
    showMore: "Показать ещё",
    recipesFound: (count: number) =>
      `Найдено ${count} рецепт${
        count % 10 === 1 && count % 100 !== 11 ? "" : "ов"
      }`,
    noRecipes: "Рецепты не найдены",
    noRecipesDescription:
      "Попробуйте другие ингредиенты или удалите некоторые из списка.",
  },
};

const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguage] = useState<string>(
    Cookies.get("language") || "uz"
  );
  useEffect(() => {
    Cookies.set("language", language, { expires: 365 });
  }, [language]);
  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};

const SearchByIngredientsPage = () => {
  const location = useLocation();
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [ingredientInput, setIngredientInput] = useState("");
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>([]);
  const [visibleRecipes, setVisibleRecipes] = useState<Recipe[]>([]);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const { data: allRecipes = [], isLoading } = useRecipeCards();
  const { language } = useLanguage();
  const t = translations[language as keyof typeof translations];
  const isInitialLoad = useRef(true);

  // SEO Setup
  useSEO({
    title: "Search Recipes by Ingredients",
    description:
      "Search and discover recipes by the ingredients you have. Find delicious recipes based on what's in your kitchen.",
    keywords: [
      "recipe search",
      "search by ingredients",
      "ingredient search",
      "recipe finder",
      "cooking",
    ],
    image: "https://mazzaly.uz/og-image.jpg",
    url: "https://mazzaly.uz/search-by-ingredients",
    canonicalUrl: "https://mazzaly.uz/search-by-ingredients",
    type: "website",
  });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const ingParam = params.get("ingredients");
    if (ingParam) {
      const list = ingParam
        .split(",")
        .map((i) => i.trim().toLowerCase())
        .filter(Boolean);
      if (list.length > 0) setSelectedIngredients(list);
    }
  }, [location.search]);

  const filterRecipes = useCallback(
    (ingredients: string[]) => {
      if (isLoading || allRecipes.length === 0) return [];
      if (ingredients.length === 0) return allRecipes;

      // return allRecipes.filter((recipe) => {
      //   if (!recipe.ingredients) return false;

      //   if (Array.isArray(recipe.ingredients)) {
      //     return ingredients.some((ingredient) =>
      //       recipe.ingredients.some((ing: any) =>
      //         (ing.name || ing)
      //           .toString()
      //           .toLowerCase()
      //           .includes(ingredient.toLowerCase())
      //       )
      //     );
      //   }

      //   if (typeof recipe.ingredients === "string") {
      //     return ingredients.some((ingredient) =>
      //       recipe.ingredients
      //         .toLowerCase()
      //         .includes(ingredient.toLowerCase())
      //     );
      //   }

      //   return false;
      // });

      return allRecipes.filter((recipe) =>
        ingredients.some((ingredient) =>
          (recipe.ingredients || []).some((ing) =>
            (ing.name || ing.ingredient || "")
              .toLowerCase()
              .includes(ingredient.toLowerCase())
          )
        )
      );
    },
    [allRecipes, isLoading]
  );

  useEffect(() => {
    if (isLoading || allRecipes.length === 0) return;
    const results = filterRecipes(selectedIngredients);
    setFilteredRecipes(results);
    setVisibleRecipes(results.slice(0, ITEMS_PER_LOAD));
    isInitialLoad.current = false;
  }, [isLoading, allRecipes, selectedIngredients, filterRecipes]);

  const handleAddIngredient = () => {
    const trimmed = ingredientInput.trim().toLowerCase();
    if (trimmed && !selectedIngredients.includes(trimmed)) {
      const newList = [...selectedIngredients, trimmed];
      setSelectedIngredients(newList);
      const results = filterRecipes(newList);
      setFilteredRecipes(results);
      setVisibleRecipes(results.slice(0, ITEMS_PER_LOAD));
    }
    setIngredientInput("");
  };

  const handleRemoveIngredient = (ingredient: string) => {
    const newList = selectedIngredients.filter((i) => i !== ingredient);
    setSelectedIngredients(newList);
    const results = filterRecipes(newList);
    setFilteredRecipes(results);
    setVisibleRecipes(results.slice(0, ITEMS_PER_LOAD));
  };

  const handleSearch = () => {
    handleAddIngredient();
    window.scrollTo(0, 0);
  };

  const loadMoreRecipes = () => {
    if (visibleRecipes.length >= filteredRecipes.length || isFetchingMore)
      return;
    setIsFetchingMore(true);
    setTimeout(() => {
      setVisibleRecipes((prev) => [
        ...prev,
        ...filteredRecipes.slice(prev.length, prev.length + ITEMS_PER_LOAD),
      ]);
      setIsFetchingMore(false);
    }, 300);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="container px-4 py-8">
        <div className="mb-10 text-center">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">
            {t.title}
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t.description}
          </p>
        </div>

        <div className="mb-8 max-w-3xl mx-auto">
          <div className="flex gap-2 mb-4">
            <Input
              type="text"
              placeholder={t.placeholder}
              value={ingredientInput}
              onChange={(e) => setIngredientInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddIngredient();
                }
              }}
              className="flex-1"
            />
            <Button
              onClick={handleAddIngredient}
              disabled={!ingredientInput.trim()}
            >
              {t.addButton}
            </Button>
          </div>

          {selectedIngredients.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {selectedIngredients.map((ing) => (
                <Badge
                  key={ing}
                  variant="secondary"
                  className="px-3 py-2 text-sm cursor-pointer"
                  onClick={() => handleRemoveIngredient(ing)}
                >
                  {ing}
                  <span className="ml-1 text-xs">&times;</span>
                </Badge>
              ))}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedIngredients([])}
                className="text-xs"
              >
                {t.clearAll}
              </Button>
            </div>
          )}

          <Button
            onClick={handleSearch}
            className="w-full flex items-center justify-center gap-2"
            disabled={isLoading}
          >
            <Search className="h-4 w-4" />
            {t.searchButton}
          </Button>
        </div>

        <div className="mt-10">
          <h2 className="text-2xl font-serif font-bold mb-6 text-center">
            {/* {isLoading ? t.loading : t.recipesFound(filteredRecipes.length)} */}
            {isLoading && t.loading}
          </h2>

          {!isLoading && visibleRecipes.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {visibleRecipes.map((recipe) => (
                  <Link to={`/recipe/${recipe.id}`} key={recipe.id}>
                    <RecipeCard recipe={recipe} />
                  </Link>
                ))}
              </div>

              {visibleRecipes.length < filteredRecipes.length && (
                <div className="text-center py-10">
                  <Button
                    onClick={loadMoreRecipes}
                    disabled={isFetchingMore}
                    className="w-1/2 md:w-1/3"
                  >
                    {isFetchingMore ? t.loading : t.showMore}
                  </Button>
                </div>
              )}
            </>
          ) : !isLoading ? (
            <div className="text-center py-16">
              <h3 className="text-xl font-medium mb-2">{t.noRecipes}</h3>
              <p className="text-muted-foreground">{t.noRecipesDescription}</p>
            </div>
          ) : null}
        </div>
      </div>
      <MobileBottomNavbar />
    </div>
  );
};

const WrappedSearchByIngredientsPage = () => (
  <LanguageProvider>
    <SearchByIngredientsPage />
  </LanguageProvider>
);

export default WrappedSearchByIngredientsPage;
