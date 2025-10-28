import { categories } from "@/data/categories";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { useTranslation } from "@/contexts/TranslationContext";

interface CategoryFilterProps {
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
}

const CategoryFilter = ({
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) => {
  const { t, language } = useTranslation();

  const localizedCategories = categories[language] || categories.en;

  return (
    <div className="mb-6">
      <h2 className="text-2xl font-serif font-medium mb-4">
        {t("home.categories")}
      </h2>

      <ScrollArea>
        <div className="flex space-x-3 w-max pb-2">
          <Button
            onClick={() => onSelectCategory(null)}
            variant={selectedCategory === null ? "default" : "outline"}
            size="lg"
            className={`rounded-full px-6 capitalize ${
              selectedCategory === null
                ? "bg-recipe-primary hover:bg-recipe-primary/90 text-white"
                : "border-2 border-recipe-primary/50 hover:bg-recipe-primary/10"
            }`}
          >
            {t("home.all")}            
          </Button>
          

          {localizedCategories.map((category, idx) => (
            <Button
              key={`${category}-${idx}`} // ✅ теперь уникально
              onClick={() => onSelectCategory(category)}
              variant={selectedCategory === category ? "default" : "outline"}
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
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
};

export default CategoryFilter;
