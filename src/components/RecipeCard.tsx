// import { useNavigate } from "react-router-dom";
// import { Recipe } from "@/data/recipes";
// import { Card, CardContent, CardFooter } from "@/components/ui/card";
// import { Clock, Leaf, User, Lock } from "lucide-react";
// import { Badge } from "@/components/ui/badge";
// import { useTranslation } from "@/contexts/TranslationContext";
// import { getUserSubscriptionPlan } from "@/data/recipes";

// interface RecipeCardProps {
//   recipe: Recipe;
// }

// const RecipeCard = ({ recipe }: RecipeCardProps) => {
//   const {
//     id,
//     title,
//     description,
//     image,
//     prepTime,
//     cookTime,
//     categories,
//     nutrition,
//     servings,
//     subscription_plan,
//     healthy,

//     author
//   } = recipe;

//   const isHealthyRecipe = healthy;
//   const { t } = useTranslation();
//   const userSubscriptionPlan = getUserSubscriptionPlan();
//   const navigate = useNavigate();

//   const plan = subscription_plan.toLowerCase();
//   const showLock = (() => {
//     if (!userSubscriptionPlan) return false;
//     if (plan === "healthy")
//       return !(
//         userSubscriptionPlan === "healthy" || userSubscriptionPlan === "premium"
//       );
//     if (plan === "premium") return userSubscriptionPlan !== "premium";
//     return false;
//   })();

//   return (
//     <Card
//       className="overflow-hidden h-full min-h-[420px] md:min-h-[460px] flex flex-col justify-between cursor-pointer"
//       onClick={() => navigate(`/recipe/${id}`)}
//     >
//       <div className="w-full md:h-[300px] h-[250px] overflow-hidden flex-shrink-0 relative">
//         <img
//           src={image}
//           alt={title}
//           className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
//         />
//         {plan !== "standard" && (
//           <Badge
//             className={`absolute top-2 right-2 px-2 py-1 text-xs font-semibold rounded-full
//               ${
//                 plan === "healthy"
//                   ? "bg-green-500 text-white"
//                   : "bg-yellow-500 text-white"
//               }`}
//           >
//             {t(`common.${plan}`).toUpperCase()}
//             {showLock && <Lock className="ml-1 h-3 w-3 inline-block" />}
//           </Badge>
//         )}
//       </div>

//       <CardContent className="p-4 flex-1 flex flex-col justify-between">
//         <div className="space-y-2">
//           <div className="flex items-center justify-between">
//             <p className="font-serif font-bold text-[15px] md:text-lg pr-2 leading-snug">
//               <span className="block md:hidden">
//                 {title.length > 35 ? title.slice(0, 35) + "..." : title}
//               </span>
//               <span className="hidden md:block">{title}</span>
//             </p>
//             {isHealthyRecipe && (
//               <Badge
//                 variant="outline"
//                 className="bg-green-100 text-green-700 flex items-center gap-1"
//               >
//                 <Leaf className="h-3 w-3" />
//                 <span className="text-xs">{t("common.healthy")}</span>
//               </Badge>
//             )}
//           </div>
//           <p className="text-muted-foreground text-sm block md:hidden">
//             {description.length > 20
//               ? description.slice(0, 20) + "..."
//               : description}
//           </p>
//           <p className="text-muted-foreground text-sm hidden md:block">
//             {description.length > 50
//               ? description.slice(0, 50) + "..."
//               : description}
//           </p>
//           {isHealthyRecipe && nutrition && (
//             <div className="mt-2 text-xs text-muted-foreground grid grid-cols-2 gap-1">
//               <div>
//                 {t("recipe.calories")}: {nutrition.calories} {t("common.kcal")}
//               </div>
//               <div>
//                 {t("recipe.protein")}: {nutrition.protein}
//                 {t("common.g")}
//               </div>
//               <div>
//                 {t("recipe.fats")}: {nutrition.fats}
//                 {t("common.g")}
//               </div>
//               <div>
//                 {t("recipe.carbs")}: {nutrition.carbs}
//                 {t("common.g")}
//               </div>
//             </div>
//           )}
//         </div>
//       </CardContent>

//       <CardFooter className="px-4 py-3 border-t flex justify-between items-center">
//         <div className="flex items-center space-x-1 text-sm text-muted-foreground">
//           <Clock className="h-3 w-3" />
//           <span>
//             {prepTime + cookTime} {t("common.min")}
//           </span>
//         </div>
//         <div className="flex items-center space-x-1 text-sm text-muted-foreground md:hidden">
//           <User className="h-4 w-4" />
//           <span>{servings}</span>
//         </div>
//         <div className="md:flex hidden flex-wrap gap-1 justify-end h-16 justify-center items-center">
//           {categories.slice(0, 2).map((category, index) => (
//             <span
//               key={index}
//               className={`category-pill h-6 ${
//                 category === "Vegetarian" || category === "Vegan"
//                   ? "bg-recipe-accent/10 text-recipe-accent"
//                   : category === "Quick & Easy"
//                   ? "bg-recipe-secondary/10 text-recipe-secondary"
//                   : category === "Healthy Food"
//                   ? "bg-green-100 text-green-600"
//                   : "bg-recipe-primary/10 text-recipe-primary"
//               }`}
//             >
//               {category}
//             </span>
//           ))}
//           {categories.length > 2 && (
//             <span className="category-pill bg-muted text-muted-foreground h-6">
//               +{categories.length - 2}
//             </span>
//           )}
//         </div>
//       </CardFooter>
//     </Card>
//   );
// };

// export default RecipeCard;

//////////////////////////////////////////////////////////////////////////////////

import { memo, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Recipe, getUserSubscriptionPlan } from "@/data/recipes";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Clock, Leaf, User, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "@/contexts/TranslationContext";

interface RecipeCardProps {
  recipe: Recipe;
}

const RecipeCard = memo(({ recipe }: RecipeCardProps) => {
  const {
    id,
    title,
    description,
    image,
    prepTime,
    cookTime,
    categories,
    nutrition,
    servings,
    subscription_plan,
    healthy,
    author,
  } = recipe;

  const { t } = useTranslation();
  const navigate = useNavigate();

  // Memoize expensive calculations
  const isHealthyRecipe = healthy;
  const userSubscriptionPlan = useMemo(() => getUserSubscriptionPlan(), []);
  const plan = useMemo(() => subscription_plan.toLowerCase(), [subscription_plan]);

  const showLock = useMemo(() => {
    if (!userSubscriptionPlan) return false;
    if (plan === "healthy")
      return !(userSubscriptionPlan === "healthy" || userSubscriptionPlan === "premium");
    if (plan === "premium") return userSubscriptionPlan !== "premium";
    return false;
  }, [plan, userSubscriptionPlan]);

  // Memoize truncated text
  const truncatedTitleMobile = useMemo(() =>
    title.length > 35 ? title.slice(0, 35) + "..." : title, [title]);

  const truncatedTitleDesktop = useMemo(() =>
    title, [title]); // No truncation for desktop

  const truncatedDescMobile = useMemo(() =>
    description.length > 20 ? description.slice(0, 20) + "..." : description, [description]);

  const truncatedDescDesktop = useMemo(() =>
    description.length > 50 ? description.slice(0, 50) + "..." : description, [description]);

  const totalTime = useMemo(() => prepTime + cookTime, [prepTime, cookTime]);

  const visibleCategories = useMemo(() => categories.slice(0, 2), [categories]);
  const remainingCategories = useMemo(() => categories.length - 2, [categories]);

  const handleCardClick = useMemo(() => () => navigate(`/recipe/${id}`), [navigate, id]);

  return (
    <Card
      className="overflow-hidden h-full min-h-[420px] md:min-h-[460px] flex flex-col justify-between cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="w-full md:h-[300px] h-[250px] overflow-hidden flex-shrink-0 relative">
        {/* AUTHOR BADGE — TOP-LEFT */}
        {author?.name && (
          <div className="absolute left-2 top-2 z-20">
            <span
              className="inline-block rounded-full bg-white/90 px-3 py-1 text-xs font-medium shadow-sm max-w-[160px] truncate dark:bg-neutral-900/85 dark:text-white"
              title={`Muallif: ${author.name}`}
            >
              {author.name}
            </span>
          </div>
        )}

        {/* TOP-RIGHT plan badge */}
        {plan !== "standard" && (
          <Badge
            className={`absolute top-2 right-2 px-2 py-1 text-xs font-semibold rounded-full
              ${
                plan === "healthy"
                  ? "bg-green-500 text-white"
                  : "bg-yellow-500 text-white"
              }`}
          >
            {t(`common.${plan}`).toUpperCase()}
            {showLock && <Lock className="ml-1 h-3 w-3 inline-block" />}
          </Badge>
        )}

        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          loading="lazy"
        />
      </div>

      <CardContent className="p-4 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="font-serif font-bold text-[15px] md:text-lg pr-2 leading-snug">
              <span className="block md:hidden">
                {truncatedTitleMobile}
              </span>
              <span className="hidden md:block">{truncatedTitleDesktop}</span>
            </p>
            {isHealthyRecipe && (
              <Badge
                variant="outline"
                className="bg-green-100 text-green-700 flex items-center gap-1"
              >
                <Leaf className="h-3 w-3" />
                <span className="text-xs">{t("common.healthy")}</span>
              </Badge>
            )}
          </div>

          <p className="text-muted-foreground text-sm block md:hidden">
            {truncatedDescMobile}
          </p>
          <p className="text-muted-foreground text-sm hidden md:block">
            {truncatedDescDesktop}
          </p>

          {isHealthyRecipe && nutrition && (
            <div className="mt-2 text-xs text-muted-foreground grid grid-cols-2 gap-1">
              <div>
                {t("recipe.calories")}: {nutrition.calories} {t("common.kcal")}
              </div>
              <div>
                {t("recipe.protein")}: {nutrition.protein}
                {t("common.g")}
              </div>
              <div>
                {t("recipe.fats")}: {nutrition.fats}
                {t("common.g")}
              </div>
              <div>
                {t("recipe.carbs")}: {nutrition.carbs}
                {t("common.g")}
              </div>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="px-4 py-3 border-t flex justify-between items-center">
        <div className="flex items-center space-x-1 text-sm text-muted-foreground">
          <Clock className="h-3 w-3" />
          <span>
            {totalTime} {t("common.min")}
          </span>
        </div>
        <div className="flex items-center space-x-1 text-sm text-muted-foreground md:hidden">
          <User className="h-4 w-4" />
          <span>{servings}</span>
        </div>
        <div className="md:flex hidden flex-wrap gap-1 justify-end h-16 justify-center items-center">
          {visibleCategories.map((category, index) => (
            <span
              key={index}
              className={`category-pill h-6 ${
                category === "Vegetarian" || category === "Vegan"
                  ? "bg-recipe-accent/10 text-recipe-accent"
                  : category === "Quick & Easy"
                  ? "bg-recipe-secondary/10 text-recipe-secondary"
                  : category === "Healthy Food"
                  ? "bg-green-100 text-green-600"
                  : "bg-recipe-primary/10 text-recipe-primary"
              }`}
            >
              {category}
            </span>
          ))}
          {remainingCategories > 0 && (
            <span className="category-pill bg-muted text-muted-foreground h-6">
              +{remainingCategories}
            </span>
          )}
        </div>
      </CardFooter>
    </Card>
  );
});

export default RecipeCard;
