import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import Navbar from "@/components/Navbar";
import RecipeDetail from "@/components/RecipeDetail";
import { useSEO } from "@/hooks/useSEO";
import { getRecipeById, type Recipe } from "@/data/recipes";
import { createMealPlan } from "@/data/mealPlans";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft, Leaf } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import MobileBottomNavbar from "@/components/MobileBottomNavbar";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "@/contexts/TranslationContext";
import { requireAuth } from "@/utils/auth";

const RecipePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { toast } = useToast();

  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);

  // SEO Setup - update when recipe is loaded
  useSEO(
    recipe
      ? {
          title: recipe.title,
          description:
            recipe.description ||
            `Learn how to make ${recipe.title}. Easy recipe with step-by-step instructions.`,
          keywords: [recipe.title, ...recipe.categories, "recipe", "cooking"],
          image: recipe.image,
          url: `https://mazzaly.uz/recipe/${id}`,
          canonicalUrl: `https://mazzaly.uz/recipe/${id}`,
          type: "recipe",
          structuredData: {
            "@context": "https://schema.org/",
            "@type": "Recipe",
            name: recipe.title,
            description:
              recipe.description || `Learn how to make ${recipe.title}`,
            image: recipe.image,
            recipeIngredient: recipe.ingredients?.map((ing) => ing.name) || [],
            recipeInstructions:
              recipe.instructions?.map((inst, i) => ({
                "@type": "HowToStep",
                position: i + 1,
                text: inst,
              })) || [],
            prepTime: `PT${recipe.prepTime}M`,
            cookTime: `PT${recipe.cookTime}M`,
            totalTime: `PT${recipe.prepTime + recipe.cookTime}M`,
            recipeYield: recipe.servings,
            calories: recipe.nutrition?.calories || 0,
            author: {
              "@type": "Organization",
              name: "Mazzaly",
            },
          },
        }
      : {
          title: "Recipe",
          description: "Loading recipe...",
          url: `https://mazzaly.uz/recipe/${id}`,
        }
  );

  const [dialogOpen, setDialogOpen] = useState(false);
  const [planDate, setPlanDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [mealType, setMealType] = useState<"breakfast" | "lunch" | "dinner">(
    "dinner"
  );
  const [mealTime, setMealTime] = useState("19:00");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!id) return;

    let cancelled = false;

    const fetchRecipe = async () => {
      try {
        console.log(`🔍 RecipePage: Fetching recipe ${id}`);
        const data = await getRecipeById(id);

        if (cancelled) {
          console.log(`❌ RecipePage: Request cancelled for recipe ${id}`);
          return;
        }

        if (!data) return;

        if ("error" in data) {
          if (data.error === 403) {
            navigate("/profile", {
              state: { subscriptionError: true },
              replace: true,
            });
          } else {
            toast({
              variant: "destructive",
              title: t("profile.invalidSubscription"),
            });
            navigate(-1);
          }
          return;
        }

        console.log(`✅ RecipePage: Recipe ${id} loaded successfully`);
        setRecipe(data);
      } catch (error) {
        if (!cancelled) {
          console.error(`❌ RecipePage: Error fetching recipe ${id}:`, error);
          toast({
            variant: "destructive",
            title: t("profile.invalidSubscription"),
          });
          navigate(-1);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchRecipe();

    return () => {
      cancelled = true;
      console.log(`🚫 RecipePage: Cleanup for recipe ${id}`);
    };
  }, [id]); // Remove navigate, t, toast to prevent unnecessary re-renders

  const handleAddToShoppingList = (recipeId: string) => {
    navigate(`/shopping-list?recipe=${recipeId}`);
  };

  const openMealPlanDialog = () => {
    if (!requireAuth("/login")) return;
    setDialogOpen(true);
  };

  const handleAddMealPlan = async () => {
    if (!recipe) return;
    if (!requireAuth("/login")) return;

    try {
      setIsSaving(true);
      const newPlan = await createMealPlan({
        date: planDate,
        type: mealType,
        time: mealTime,
        recipe_id: Number(recipe.id),
        custom_meal: null,
      });

      if (newPlan) {
        toast({ title: "✅ Reja saqlandi" });
        setDialogOpen(false);
        navigate(`/planner?date=${planDate}`);
      } else {
        toast({
          variant: "destructive",
          title: "❌ Xatolik",
          description: "Reja saqlanmadi",
        });
      }
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Ruxsat berilmagan",
        description:
          (err && err.message) || "Bu amal uchun obuna talab qilinadi.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSearchSimilarIngredients = () => {
    if (!recipe) return;
    const ingredientsToSearch = recipe.ingredients
      .slice(0, 3)
      .map((ing) => ing.name.split(" ").pop() || ing.name)
      .join(", ");
    navigate(`/?ingredients=${encodeURIComponent(ingredientsToSearch)}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="container px-4 py-8 text-center">
          {t("recipe.loading")}
        </div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="container px-4 py-8 text-center">
          <h1 className="text-2xl font-bold mb-4">{t("recipe.notFound")}</h1>
          <p className="mb-6">{t("recipe.notFoundDesc")}</p>
          <Button onClick={() => navigate("/")}>
            {t("recipe.backToCollection")}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="container px-4 py-8">
        <Button
          variant="ghost"
          className="mb-4 flex items-center gap-1"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="h-4 w-4" />
          {t("recipe.back")}
        </Button>

        {recipe.nutrition && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <Badge
                variant="outline"
                className="bg-green-50 text-green-700 flex items-center gap-1 px-3 py-1"
              >
                <Leaf className="h-4 w-4" />
                <span>{t("common.healthy")}</span>
              </Badge>
            </div>

            <div className="bg-green-50 rounded-lg p-4">
              <h3 className="font-medium text-green-800 mb-2">
                {t("recipe.nutrition")}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="bg-white p-2 rounded shadow-sm">
                  <p className="text-sm text-muted-foreground">
                    {t("recipe.calories")}
                  </p>
                  <p className="font-bold">
                    {recipe.nutrition.calories} {t("common.kcal")}
                  </p>
                </div>
                <div className="bg-white p-2 rounded shadow-sm">
                  <p className="text-sm text-muted-foreground">
                    {t("recipe.protein")}
                  </p>
                  <p className="font-bold ">
                    {recipe.nutrition.protein}
                    {t("common.g")}
                  </p>
                </div>
                <div className="bg-white p-2 rounded shadow-sm">
                  <p className="text-sm text-muted-foreground">
                    {t("recipe.fats")}
                  </p>
                  <p className="font-bold ">
                    {recipe.nutrition.fats}
                    {t("common.g")}
                  </p>
                </div>
                <div className="bg-white p-2 rounded shadow-sm">
                  <p className="text-sm text-muted-foreground">
                    {t("recipe.carbs")}
                  </p>
                  <p className="font-bold ">
                    {recipe.nutrition.carbs}
                    {t("common.g")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        <RecipeDetail
          recipe={recipe}
          onAddToShoppingList={handleAddToShoppingList}
          onAddToMealPlan={openMealPlanDialog}
        />

        <div className="mt-8 text-center mb-12">
          <Button variant="outline" onClick={handleSearchSimilarIngredients}>
            {t("recipe.similar")}
          </Button>
        </div>
      </div>

      <MobileBottomNavbar />

      {/* Meal Plan modal */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="space-y-4">
          <DialogHeader>
            <DialogTitle>{t("recipe.addToMealPlan")}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-sm font-medium" htmlFor="plan-date">
                {t("planner.date")}
              </label>
              <Input
                id="plan-date"
                type="date"
                value={planDate}
                onChange={(e) => setPlanDate(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">
                {t("planner.whichMeal")}
              </label>
              <RadioGroup
                value={mealType}
                onValueChange={(v) =>
                  setMealType(v as "breakfast" | "lunch" | "dinner")
                }
                className="flex gap-4"
              >
                <div className="flex items-center gap-1">
                  <RadioGroupItem value="breakfast" id="meal-breakfast" />
                  <label htmlFor="meal-breakfast">
                    {t("planner.breakfast")}
                  </label>
                </div>
                <div className="flex items-center gap-1">
                  <RadioGroupItem value="lunch" id="meal-lunch" />
                  <label htmlFor="meal-lunch">{t("planner.lunch")}</label>
                </div>
                <div className="flex items-center gap-1">
                  <RadioGroupItem value="dinner" id="meal-dinner" />
                  <label htmlFor="meal-dinner">{t("planner.dinner")}</label>
                </div>
              </RadioGroup>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium" htmlFor="meal-time">
                {t("planner.setTime")}
              </label>
              <Input
                id="meal-time"
                type="time"
                value={mealTime}
                onChange={(e) => setMealTime(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter className="flex flex-col sm:flex-row gap-2">
            <Button onClick={handleAddMealPlan} disabled={isSaving}>
              {isSaving ? t("planner.saving") : t("planner.save")}
            </Button>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              {t("planner.cancel")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default RecipePage;
