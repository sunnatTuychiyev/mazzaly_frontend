// import { useState } from "react";
// import { Recipe } from "@/data/recipes";
// import { Clock, User, Book, CheckSquare } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Checkbox } from "@/components/ui/checkbox";
// import { toast } from "sonner";

// import { useTranslation } from "@/contexts/TranslationContext";

// interface RecipeDetailProps {
//   recipe: Recipe;
//   onAddToShoppingList: (recipeId: string) => void;
//   onAddToMealPlan: () => void;
// }

// const RecipeDetail: React.FC<RecipeDetailProps> = ({
//   recipe,
//   onAddToShoppingList,
//   onAddToMealPlan,
// }) => {
//   const { t } = useTranslation();
//   const [checkedIngredients, setCheckedIngredients] = useState<number[]>([]);
//   const [checkedInstructions, setCheckedInstructions] = useState<number[]>([]);
//   const toggleChecked = (index: number, setter: React.Dispatch<React.SetStateAction<number[]>>, current: number[]) => {
//     setter(current.includes(index) ? current.filter((i) => i !== index) : [...current, index]);
//   };



//   const handleAddToShoppingList = () => {
//     onAddToShoppingList(recipe.id);
//     toast.success(t("recipe.ingredientsAddedToShoppingList"));
//   };
//   return (
//     <div className="space-y-6">
//       <div className="relative w-full h-[300px] md:h-[400px] rounded-lg overflow-hidden">
//         <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
//         <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
//           <div className="flex flex-wrap gap-2 mb-2">
//             {recipe.categories.map((category, i) => (
//               <span
//                 key={i}
//                 className={`category-pill ${
//                   category === "Vegetarian" || category === "Vegan"
//                     ? "bg-recipe-accent/10"
//                     : category === "Quick & Easy"
//                     ? "bg-recipe-secondary/20"
//                     : "bg-recipe-primary/20"
//                 } text-white`}
//               >
//                 {category}
//               </span>
//             ))}
//           </div>
//           <h1 className="text-2xl md:text-3xl font-serif font-bold text-white">{recipe.title}</h1>
//         </div>
//       </div>

//       <p className="text-muted-foreground">{recipe.description}</p>

//       <div className="grid grid-cols-3 gap-4">
//         {[
//           { icon: <Clock />, label: t("recipe.prepTime"), value: `${recipe.prepTime} ${t("common.min")}` },
//           { icon: <Clock />, label: t("recipe.cookTime"), value: `${recipe.cookTime} ${t("common.min")}` },
//           { icon: <User />, label: t("recipe.servings"), value: recipe.servings },
//         ].map(({ icon, label, value }, i) => (
//           <div key={i} className="flex flex-col items-center justify-center p-4 bg-muted rounded-lg">
//             <div className="mb-1 text-recipe-primary">{icon}</div>
//             <span className="text-xs text-muted-foreground">{label}</span>
//             <span className="font-medium">{value}</span>
//           </div>
//         ))}
//       </div>

//       <div className="flex gap-4 flex-wrap">
//         <Button
//           onClick={handleAddToShoppingList}
//           variant="outline"
//           className="border-recipe-secondary text-recipe-secondary"
//         >
//           {t("recipe.addToShoppingList")}
//         </Button>
//         <Button
//           onClick={onAddToMealPlan}
//           variant="outline"
//           className="border-recipe-primary text-recipe-primary"
//         >
//           {t("recipe.addToMealPlan")}
//         </Button>
//       </div>


//       <div className="grid md:grid-cols-2 gap-8">
//         <Card>
//           <CardContent className="pt-6">
//             <div className="flex items-center gap-2 mb-4">
//               <CheckSquare className="h-5 w-5 text-recipe-primary" />
//               <h2 className="text-xl font-serif font-bold">{t("recipe.ingredients")}</h2>
//             </div>
//             <ul className="space-y-2">
//               {recipe.ingredients.map((ing, i) => (
//                 <li key={i} className="flex items-start gap-2">
//                   <Checkbox
//                     id={`ingredient-${i}`}
//                     checked={checkedIngredients.includes(i)}
//                     onCheckedChange={() => toggleChecked(i, setCheckedIngredients, checkedIngredients)}
//                     className="mt-1"
//                   />
//                   <label
//                     htmlFor={`ingredient-${i}`}
//                     className={checkedIngredients.includes(i) ? "line-through text-muted-foreground" : ""}
//                   >
//                     <span className="font-medium">{ing.amount}</span> {ing.name}
//                   </label>
//                 </li>
//               ))}
//             </ul>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardContent className="pt-6">
//             <div className="flex items-center gap-2 mb-4">
//               <Book className="h-5 w-5 text-recipe-primary" />
//               <h2 className="text-xl font-serif font-bold">{t("recipe.instructions")}</h2>
//             </div>
//             <ol className="space-y-4">
//               {recipe.instructions.map((step, i) => (
//                 <li key={i} className="flex items-start gap-2">
//                   <Checkbox
//                     id={`instruction-${i}`}
//                     checked={checkedInstructions.includes(i)}
//                     onCheckedChange={() => toggleChecked(i, setCheckedInstructions, checkedInstructions)}
//                     className="mt-1"
//                   />
//                   <label
//                     htmlFor={`instruction-${i}`}
//                     className={checkedInstructions.includes(i) ? "line-through text-muted-foreground" : ""}
//                   >
//                     <div className="flex gap-2">
//                       <span className="font-medium bg-muted rounded-full h-6 w-6 flex items-center justify-center text-sm">
//                         {i + 1}
//                       </span>
//                       <span>{step}</span>
//                     </div>
//                   </label>
//                 </li>
//               ))}
//             </ol>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// };

// export default RecipeDetail;

//////////////////////////////////////////////////////////////////////////////

import { useState } from "react";
import { Recipe } from "@/data/recipes";
import { Clock, User, Book, CheckSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { useTranslation } from "@/contexts/TranslationContext";

interface RecipeDetailProps {
  recipe: Recipe;
  onAddToShoppingList: (recipeId: string) => void;
  onAddToMealPlan: () => void;
}

const RecipeDetail: React.FC<RecipeDetailProps> = ({
  recipe,
  onAddToShoppingList,
  onAddToMealPlan,
}) => {
  const { t } = useTranslation();
  const [checkedIngredients, setCheckedIngredients] = useState<number[]>([]);
  const [checkedInstructions, setCheckedInstructions] = useState<number[]>([]);

  const toggleChecked = (
    index: number,
    setter: React.Dispatch<React.SetStateAction<number[]>>,
    current: number[]
  ) => {
    setter(
      current.includes(index)
        ? current.filter((i) => i !== index)
        : [...current, index]
    );
  };

  const handleAddToShoppingList = () => {
    onAddToShoppingList(recipe.id);
    toast.success(t("recipe.ingredientsAddedToShoppingList"));
  };

  return (
    <div className="space-y-6">
      <div className="relative w-full h-[300px] md:h-[400px] rounded-lg overflow-hidden">
        {/* ⬇️ AUTHOR BADGE — TOP-LEFT */}
        {recipe.author?.name && (
          <div className="absolute left-3 top-3 z-20">
            <span
              className="rounded-full bg-white/90 px-3 py-1 text-xs font-medium shadow max-w-[200px] truncate dark:bg-neutral-900/85 dark:text-white"
              title={`Muallif: ${recipe.author.name}`}
            >
              {recipe.author.name}
            </span>
          </div>
        )}

        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover"
        />

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
          <div className="flex flex-wrap gap-2 mb-2">
            {recipe.categories.map((category, i) => (
              <span
                key={i}
                className={`category-pill ${
                  category === "Vegetarian" || category === "Vegan"
                    ? "bg-recipe-accent/10"
                    : category === "Quick & Easy"
                    ? "bg-recipe-secondary/20"
                    : "bg-recipe-primary/20"
                } text-white`}
              >
                {category}
              </span>
            ))}
          </div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-white">
            {recipe.title}
          </h1>
        </div>
      </div>

      <p className="text-muted-foreground">{recipe.description}</p>

      <div className="grid grid-cols-3 gap-4">
        {[
          {
            icon: <Clock />,
            label: t("recipe.prepTime"),
            value: `${recipe.prepTime} ${t("common.min")}`,
          },
          {
            icon: <Clock />,
            label: t("recipe.cookTime"),
            value: `${recipe.cookTime} ${t("common.min")}`,
          },
          { icon: <User />, label: t("recipe.servings"), value: recipe.servings },
        ].map(({ icon, label, value }, i) => (
          <div
            key={i}
            className="flex flex-col items-center justify-center p-4 bg-muted rounded-lg"
          >
            <div className="mb-1 text-recipe-primary">{icon}</div>
            <span className="text-xs text-muted-foreground">{label}</span>
            <span className="font-medium">{value}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-4 flex-wrap">
        <Button
          onClick={handleAddToShoppingList}
          variant="outline"
          className="border-recipe-secondary text-recipe-secondary"
        >
          {t("recipe.addToShoppingList")}
        </Button>
        <Button
          onClick={onAddToMealPlan}
          variant="outline"
          className="border-recipe-primary text-recipe-primary"
        >
          {t("recipe.addToMealPlan")}
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-4">
              <CheckSquare className="h-5 w-5 text-recipe-primary" />
              <h2 className="text-xl font-serif font-bold">
                {t("recipe.ingredients")}
              </h2>
            </div>
            <ul className="space-y-2">
              {recipe.ingredients.map((ing, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Checkbox
                    id={`ingredient-${i}`}
                    checked={checkedIngredients.includes(i)}
                    onCheckedChange={() =>
                      toggleChecked(i, setCheckedIngredients, checkedIngredients)
                    }
                    className="mt-1"
                  />
                  <label
                    htmlFor={`ingredient-${i}`}
                    className={
                      checkedIngredients.includes(i)
                        ? "line-through text-muted-foreground"
                        : ""
                    }
                  >
                    <span className="font-medium">{ing.amount}</span>{" "}
                    {ing.name}
                  </label>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-4">
              <Book className="h-5 w-5 text-recipe-primary" />
              <h2 className="text-xl font-serif font-bold">
                {t("recipe.instructions")}
              </h2>
            </div>
            <ol className="space-y-4">
              {recipe.instructions.map((step, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Checkbox
                    id={`instruction-${i}`}
                    checked={checkedInstructions.includes(i)}
                    onCheckedChange={() =>
                      toggleChecked(i, setCheckedInstructions, checkedInstructions)
                    }
                    className="mt-1"
                  />
                  <label
                    htmlFor={`instruction-${i}`}
                    className={
                      checkedInstructions.includes(i)
                        ? "line-through text-muted-foreground"
                        : ""
                    }
                  >
                    <div className="flex gap-2">
                      <span className="font-medium bg-muted rounded-full h-6 w-6 flex items-center justify-center text-sm">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  </label>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RecipeDetail;
