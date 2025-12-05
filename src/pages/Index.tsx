import { useEffect, useState, useCallback } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import RecipeCard from "@/components/RecipeCard";
import CategoryFilter from "@/components/CategoryFilter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal, Leaf } from "lucide-react";
import { useTranslation } from "@/contexts/TranslationContext";
import { useRecipeCards } from "@/hooks/useRecipeCards";
import { useSEO } from "@/hooks/useSEO";
import type { Recipe } from "@/data/recipes";
import "@/App.css"
import { motion } from "framer-motion";
import MobileBottomNavbar from "@/components/MobileBottomNavbar";
import { useScrollWithVisibleCount } from "@/hooks/useScrollWithVisibleCount";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getUserSubscriptionPlan } from "@/data/recipes";
import SimpleBannerCarousel from "./SimpleBannerCarousel";
import { useCategories } from "@/hooks/useCategories";
import type { Language } from "@/contexts/TranslationContext";
// import { translations } from "@/pages/SearchByIngredientsPage"

const STORAGE_KEY = "shuffled_recipes_ids";
const ITEMS_PER_LOAD = 12;

const Index = () => {
  const { t, language } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const {
    data: rawRecipes = [],
    isLoading,
    error,
    hasNext,
    isLoadingMore,
    loadMore: loadMoreFromAPI,
  } = useRecipeCards();

  // SEO Setup
  useSEO({
    title: "Healthy Recipes & Meal Planning",
    description:
      "Discover thousands of healthy recipes, personalized meal plans, and connect with certified nutrition experts. Start your culinary journey with Mazzaly.",
    keywords: [
      "recipes",
      "meal planning",
      "nutrition",
      "healthy eating",
      "diet plans",
      "cooking",
    ],
    image: "https://mazzaly.uz/og-image.jpg",
    url: "https://mazzaly.uz/",
    canonicalUrl: "https://mazzaly.uz/",
    type: "website",
  });

  const [shuffledRecipes, setShuffledRecipes] = useState<Recipe[]>([]);
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>([]);
  const [visibleRecipes, setVisibleRecipes] = useState<Recipe[]>([]);
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  // isFetchingMore removed - using isLoadingMore from hook
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { initialVisibleCount = ITEMS_PER_LOAD } = useScrollWithVisibleCount();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  const {
    categories: availableCategories,
    isLoading: isCategoriesLoading,
    error: categoriesError,
  } = useCategories(language as Language);

  const userSubscriptionPlan = getUserSubscriptionPlan();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (rawRecipes.length === 0) {
      setShuffledRecipes([]);
      return;
    }
    let finalList: Recipe[] = [];
    const savedIds = sessionStorage.getItem(STORAGE_KEY);
    if (savedIds) {
      try {
        const order = JSON.parse(savedIds) as string[];
        finalList = order
          .map((id) => rawRecipes.find((r) => r.id === id))
          .filter((r): r is Recipe => !!r);
      } catch {
        sessionStorage.removeItem(STORAGE_KEY);
      }
    }
    if (finalList.length === 0 || finalList.length !== rawRecipes.length) {
      finalList = [...rawRecipes].sort(() => Math.random() - 0.5);
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(finalList.map((r) => r.id))
      );
    }
    setShuffledRecipes(finalList);
  }, [rawRecipes]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSearchText(params.get("search") || "");
  }, [location.search]);

  useEffect(() => {
    if (shuffledRecipes.length === 0) {
      setFilteredRecipes([]);
      setVisibleRecipes([]);
      return;
    }
    let filtered = shuffledRecipes;

    if (searchText.trim()) {
      const q = searchText.toLowerCase();
      filtered = filtered.filter((r) => r.title.toLowerCase().includes(q));
    }

    if (selectedCategory) {
      filtered = filtered.filter((r) =>
        r.categories.some(
          (c) => c.toLowerCase() === selectedCategory.toLowerCase()
        )
      );
    }

    console.log(
      `🔍 Filtering: total=${shuffledRecipes.length}, filtered=${filtered.length}`
    );
    setFilteredRecipes(filtered);
    // ✅ Don't slice here - show all loaded recipes after filtering
    setVisibleRecipes(filtered);
  }, [shuffledRecipes, searchText, selectedCategory]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchText(value);
    const params = new URLSearchParams(location.search);
    value ? params.set("search", value) : params.delete("search");
    navigate({ search: params.toString() }, { replace: true });
  };

  const loadMoreRecipes = useCallback(async () => {
    console.log(
      `🔄 LoadMore clicked: visible=${visibleRecipes.length}, filtered=${filteredRecipes.length}, hasNext=${hasNext}`
    );

    if (isLoadingMore) {
      console.log(`⚠️ Already fetching, skipping...`);
      return;
    }

    // Simplified logic: always use backend pagination
    if (hasNext) {
      console.log(`📄 Loading next page from backend...`);
      try {
        await loadMoreFromAPI();
        console.log(`✅ Next page loaded successfully`);
      } catch (e) {
        console.error("❌ Failed to load more recipes:", e);
      }
      // Note: isLoadingMore is managed by the hook, no need to set it manually
    } else {
      console.log(`🏁 No more pages available`);
    }
  }, [
    isLoadingMore,
    hasNext,
    loadMoreFromAPI,
    visibleRecipes.length,
    filteredRecipes.length,
  ]);

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="test-mode-banner">
        <div className="test-mode-banner-content">
          <span>⚠️ The site is working in test mode ⚠️</span>
          <span>⚠️ Сайт работает в тестовом режиме ⚠️</span>
          <span>⚠️ Sayt sinov rejimida ishlamoqda ⚠️</span>
          <span>⚠️ The site is working in test mode ⚠️</span>
          <span>⚠️ Сайт работает в тестовом режиме ⚠️</span>
          <span>⚠️ Sayt sinov rejimida ishlamoqda ⚠️</span>
        </div>
      </div>
      <Navbar />
      <div className="container px-4 py-8">
        {/* SEO: Main heading */}
        <h1 className="sr-only">
          Mazzaly - Discover Healthy Recipes and Nutrition Experts
        </h1>

        {/* Search & Filter - mobile */}
        <div className="flex gap-2 max-w-md mx-auto mb-6 md:hidden">
          <Link
            to="/search-by-ingredients"
            className="text-primary p-2 rounded-md hover:bg-gray-100"
            title={t("home.advancedSearch")}
          >
            <SlidersHorizontal className="w-5 h-5" />
          </Link>
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              type="text"
              placeholder={t("home.searchPlaceholder")}
              value={searchText}
              onChange={handleSearchChange}
              className="pl-10"
            />
          </div>
          {isMobile && (
            <Button onClick={() => setIsModalOpen(true)} variant="outline">
              {t("home.filter")}
            </Button>
          )}
        </div>

        <SimpleBannerCarousel />

        {/* Category filter */}
        <div className="mb-6">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            categories={availableCategories}
            isLoading={isCategoriesLoading}
            error={categoriesError}
          />
        </div>

        {/* Healthy banner */}
        {selectedCategory?.toLowerCase() ===
          (language === "uz"
            ? "sog‘lom ovqat"
            : language === "ru"
            ? "здоровая еда"
            : "healthy food") && (
          <div className="mb-6 flex items-center justify-center gap-2 bg-green-50 py-3 px-4 rounded-lg">
            <Leaf className="h-5 w-5 text-green-600" />
            <p className="text-green-700">{t("home.healthyRecipes")}</p>
          </div>
        )}

        {/* Recipe grid */}
        {error ? (
          <div className="text-center py-16">
            <h2 className="text-xl font-medium mb-2">{t("home.noRecipes")}</h2>
            <p className="text-muted-foreground">{t("home.noRecipesDesc")}</p>
          </div>
        ) : isLoading ? (
          <div className="text-center py-16">
            <div className="animate-spin w-8 h-8 mx-auto border-4 border-blue-500 border-t-transparent rounded-full" />
          </div>
        ) : visibleRecipes.length > 0 ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4 md:gap-6">
              {visibleRecipes.map((recipe) => (
                <motion.div
                  key={recipe.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <RecipeCard recipe={recipe} />
                </motion.div>
              ))}
            </div>

            {hasNext && (
              <div className="text-center py-10">
                <Button
                  onClick={loadMoreRecipes}
                  disabled={isLoadingMore}
                  className="w-1/2 md:w-1/3"
                >
                  {isLoadingMore
                    ? `${t("recipe.loading")}...`
                    : `${t("showMore")}`}
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <h2 className="text-xl font-medium mb-2">{t("home.noRecipes")}</h2>
            <p className="text-muted-foreground">{t("home.noRecipesDesc")}</p>
          </div>
        )}
      </div>

      {/* Mobile filter modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle>{t("home.categories")}</DialogTitle>
          </DialogHeader>

          <div className="my-8 mx-4 h-[60vh] overflow-y-auto">
            <Button
              onClick={() => {
                setSelectedCategory(null);
                setIsModalOpen(false);
              }}
              className={`w-full mb-4 ${
                selectedCategory === null ? "bg-blue-500 text-white" : ""
              }`}
            >
              {t("home.all")}
            </Button>

            <div className="grid grid-cols-2 gap-2">
              {availableCategories.map((category, idx) => (
                <Button
                  key={`${category}-${idx}`}
                  onClick={() => {
                    setSelectedCategory(category);
                    setIsModalOpen(false);
                  }}
                  variant={
                    selectedCategory === category ? "default" : "outline"
                  }
                  size="lg"
                  className={`rounded-full px-6 capitalize ${
                    selectedCategory === category
                      ? "bg-recipe-primary hover:bg-recipe-primary/90 text-white"
                      : "border-2 border-recipe-primary/50 hover:bg-recipe-primary/10"
                  }`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <MobileBottomNavbar />
    </div>
  );
};

export default Index;
