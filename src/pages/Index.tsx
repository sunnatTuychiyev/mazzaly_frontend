import { useEffect, useState, useCallback, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import RecipeCard from "@/components/RecipeCard";
import CategoryFilter from "@/components/CategoryFilter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal, Leaf } from "lucide-react";
import { useTranslation } from "@/contexts/TranslationContext";
import { useRecipeCardsPagination } from "@/hooks/useRecipeCards";
import type { Recipe } from "@/data/recipes";
import { motion } from "framer-motion";
import MobileBottomNavbar from "@/components/MobileBottomNavbar";
import { useScrollWithVisibleCount } from "@/hooks/useScrollWithVisibleCount";
import { Dialog, DialogContent, DialogHeader, DialogTitle, } from "@/components/ui/dialog";
import { categories } from "@/data/categories";
import { getUserSubscriptionPlan } from "@/data/recipes";
import SimpleBannerCarousel from "./SimpleBannerCarousel";
// import { translations } from "@/pages/SearchByIngredientsPage"

const ITEMS_PER_LOAD = 12;

const Index = () => {
  console.log("🔄 Index component mounting");
  const { t, language } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { data: rawRecipes = [], isLoading, isLoadingMore, error, hasNextPage, loadNextPage } = useRecipeCardsPagination();

  console.log("📊 Index state:", { recipesCount: rawRecipes.length, isLoading, error, hasNextPage });

  const [visibleRecipes, setVisibleRecipes] = useState<Recipe[]>([]);
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { initialVisibleCount = ITEMS_PER_LOAD } = useScrollWithVisibleCount();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  const localizedCategories = categories[language as keyof typeof categories] || [];

  const userSubscriptionPlan = getUserSubscriptionPlan();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSearchText(params.get("search") || "");
  }, [location.search]);

  // Memoized filtering for better performance
  const filteredRecipes = useMemo(() => {
    if (rawRecipes.length === 0) return [];

    let filtered = rawRecipes;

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

    return filtered;
  }, [rawRecipes, searchText, selectedCategory]);

  useEffect(() => {
    setVisibleRecipes(filteredRecipes);
  }, [filteredRecipes]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchText(value);
    const params = new URLSearchParams(location.search);
    value ? params.set("search", value) : params.delete("search");
    navigate({ search: params.toString() }, { replace: true });
  };

  const loadMoreRecipes = useCallback(async () => {
    if (isLoadingMore || !hasNextPage) return;
    await loadNextPage();
  }, [isLoadingMore, hasNextPage, loadNextPage]);

  return (
    <div className="min-h-screen bg-white pb-20">
      <Navbar />
      <div className="container px-4 py-8">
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

        {/* Category filter - desktop */}
        <div className="md:block hidden">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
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
              {visibleRecipes.map((recipe, index) => (
                <motion.div
                  key={recipe.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.2,
                    delay: index < 12 ? index * 0.02 : 0 // Stagger only first 12 items
                  }}
                >
                  <RecipeCard recipe={recipe} />
                </motion.div>
              ))}
            </div>

            {hasNextPage && (
              <div className="text-center py-10">
                <Button
                  onClick={loadMoreRecipes}
                  disabled={isLoadingMore}
                  className="w-1/2 md:w-1/3"
                >
                  {isLoadingMore ? `${t('recipe.loading')}` : `${t("showMore")}`}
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
              {localizedCategories.map((category, idx) => (
                <Button
                  key={`${category}-${idx}`}
                  // onClick={() => onSelectCategory(category)}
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
