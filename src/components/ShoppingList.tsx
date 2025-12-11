import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash } from "lucide-react";
import { toast } from "sonner";
import { useTranslation } from "@/contexts/TranslationContext";
import {
  createShoppingListItem,
  updateShoppingListItem,
  deleteShoppingListItem,
} from "@/data/shoppingList";

interface ShoppingItem {
  id: string;
  name: string;
  checked: boolean;
  amount?: string | number | null;
  unit?: string | null;
}

interface ShoppingListProps {
  shoppingList: ShoppingItem[];
  onUpdateShoppingList: (list: ShoppingItem[]) => void;
}

const ShoppingList = ({
  shoppingList,
  onUpdateShoppingList,
}: ShoppingListProps) => {
  const [newItemText, setNewItemText] = useState<string>("");
  const { t, language } = useTranslation();

  const addItem = async (): Promise<void> => {
    if (newItemText.trim() === "") {
      toast.error(t("shopping.emptyInputError"));
      return;
    }
    const created = await createShoppingListItem({
      name: newItemText.trim(),
      checked: false,
    });
    if (created) {
      const newItem: ShoppingItem = {
        id: created.id.toString(),
        name: `${created.name}`.trim(),
        checked: created.checked,
      };
      onUpdateShoppingList([...shoppingList, newItem]);
      setNewItemText("");
      toast.success(t("shopping.itemAdded"));
    }
  };

  const toggleItem = async (id: string): Promise<void> => {
    const item = shoppingList.find((i) => i.id === id);
    if (!item) return;
    const updated = await updateShoppingListItem(Number(id), {
      checked: !item.checked,
    });
    if (updated) {
      onUpdateShoppingList(
        shoppingList.map((it) =>
          it.id === id ? { ...it, checked: updated.checked } : it
        )
      );
    }
  };

  const removeItem = async (id: string): Promise<void> => {
    const success = await deleteShoppingListItem(Number(id));
    if (success) {
      const updated = shoppingList.filter((item) => item.id !== id);
      onUpdateShoppingList(updated);
      toast.success(t("shopping.itemRemoved"));
    }
  };

  const clearCheckedItems = async (): Promise<void> => {
    const toRemove = shoppingList.filter((item) => item.checked);
    await Promise.all(
      toRemove.map((i) => deleteShoppingListItem(Number(i.id)))
    );
    const updated = shoppingList.filter((item) => !item.checked);
    onUpdateShoppingList(updated);
    toast.success(t("shopping.checkedCleared"));
  };

  const clearAllItems = async (): Promise<void> => {
    await Promise.all(
      shoppingList.map((i) => deleteShoppingListItem(Number(i.id)))
    );
    onUpdateShoppingList([]);
    toast.success(t("shopping.allCleared"));
  };

  const normalize = (s: string) =>
    s
      .toLowerCase()
      .replace(/[\u2018\u2019\u02BB]/g, "'")
      .trim();
  const UNIT_MAP: Record<string, { uz: string; ru: string }> = {
    "bo'lak": { uz: "bo‘lak", ru: "ломтик" },
    hovuch: { uz: "hovuch", ru: "горсть" },
    "choy qoshiq": { uz: "choy qoshiq", ru: "чайная ложка" },
    dona: { uz: "dona", ru: "шт" },
    chimdim: { uz: "chimdim", ru: "щепотка" },
    // RU originals mapped back to ensure both directions
    ломтик: { uz: "bo‘lak", ru: "ломтик" },
    горсть: { uz: "hovuch", ru: "горсть" },
    "чайная ложка": { uz: "choy qoshiq", ru: "чайная ложка" },
    шт: { uz: "dona", ru: "шт" },
    щепотка: { uz: "chimdim", ru: "щепотка" },
  };
  const localizeUnit = (raw: string): string => {
    const key = normalize(raw);
    const mapped = UNIT_MAP[key as keyof typeof UNIT_MAP];
    if (!mapped) return raw;
    return language === "ru" ? mapped.ru : mapped.uz;
  };
  const formatItemName = (item: ShoppingItem) => {
    const amount =
      item.amount !== undefined &&
      item.amount !== null &&
      String(item.amount).trim() !== ""
        ? String(item.amount)
        : "";
    const unit = item.unit ? localizeUnit(String(item.unit).trim()) : "";
    const head = [amount, unit].filter(Boolean).join(" ");
    return head ? `${head} ${item.name}` : item.name;
  };

  return (
    <div className="space-y-6 px-4 sm:px-0">
      <Card className="shadow-sm border-recipe-primary/20">
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle className="text-2xl font-serif font-medium">
              {t("shopping.title") || "Xaridlar ro'yxati"}
            </CardTitle>
            <div className="flex flex-col sm:flex-row sm:space-x-2 space-y-2 sm:space-y-0">
              <Button
                variant="outline"
                size="sm"
                onClick={clearCheckedItems}
                className="border-recipe-primary text-recipe-primary hover:bg-recipe-primary/10 text-sm px-4 py-2"
              >
                {t("shopping.clearChecked") || "Belgilanganlarni tozalash"}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={clearAllItems}
                className="border-recipe-primary text-recipe-primary hover:bg-recipe-primary/10 text-sm px-4 py-2"
              >
                {t("shopping.clearAll") || "Barchasini tozalash"}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row sm:space-x-2 space-y-2 sm:space-y-0 mb-6">
            <Input
              placeholder={t("shopping.addItem") || "Mahsulot qo'shish..."}
              value={newItemText}
              onChange={(e) => setNewItemText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addItem()}
              className="border-recipe-primary focus:ring-recipe-primary text-base h-12 sm:h-10"
            />
            <Button
              onClick={addItem}
              className="bg-recipe-primary hover:bg-recipe-primary/90 h-12 sm:h-10 text-base"
            >
              {t("shopping.add") || "Qo'shish"}
            </Button>
          </div>

          <div className="space-y-3">
            {shoppingList.length === 0 ? (
              <p className="text-center text-muted-foreground py-6 text-base">
                {t("shopping.empty") || "Xaridlar ro'yxatingiz bo'sh"}
              </p>
            ) : (
              shoppingList.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 rounded-md bg-gray-50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      checked={item.checked}
                      onCheckedChange={() => toggleItem(item.id)}
                      id={`check-${item.id}`}
                      className="h-5 w-5 text-recipe-primary border-recipe-primary data-[state=checked]:bg-recipe-primary data-[state=checked]:text-white"
                    />
                    <label
                      htmlFor={`check-${item.id}`}
                      className={`text-base ${
                        item.checked ? "line-through text-muted-foreground" : ""
                      }`}
                    >
                      {formatItemName(item)}
                    </label>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeItem(item.id)}
                    className="text-recipe-primary h-10 w-10 hover:bg-recipe-primary/10 hover:text-recipe-primary/90"
                  >
                    <Trash className="h-5 w-5" />
                  </Button>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ShoppingList;
