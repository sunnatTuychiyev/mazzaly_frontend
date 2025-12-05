// import { useState, useEffect, useRef } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import Navbar from "@/components/Navbar";
// import ShoppingList from "@/components/ShoppingList";
// import { useTranslation } from "@/contexts/TranslationContext";
// import MobileBottomNavbar from "@/components/MobileBottomNavbar";
// import { fetchShoppingList, addRecipeIngredients } from "@/data/shoppingList";
// interface ShoppingItem {
//   name: string;
//   amount: string,
//   unit: string,
//   id: string;
//   checked: boolean;
// }


// const ShoppingListPage = () => {
//   const [shoppingItems, setShoppingItems] = useState<ShoppingItem[]>([]);
//   const addedRef = useRef(false);
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { t, language } = useTranslation();

//   const loadShoppingList = async () => {
//     const items = await fetchShoppingList();
//     setShoppingItems(items.map((i) => ({
//       id: i.id.toString(),
//       name: `${i.name}`.trim(),
//       amount: i.amount,
//       unit: i.unit,
//       checked: i.checked,
//     })));
//   };

//   useEffect(() => {
//     loadShoppingList();
//   }, []);

//   useEffect(() => {
//     const fetchIngredients = async () => {
//       const searchParams = new URLSearchParams(location.search);
//       const recipeId = searchParams.get("recipe");
//       if (!recipeId || addedRef.current) return;
//       addedRef.current = true;

//       const success = await addRecipeIngredients(Number(recipeId));
//       if (success) {
//         searchParams.delete("recipe");
//         navigate({ pathname: location.pathname, search: searchParams.toString() }, { replace: true });
//         await loadShoppingList();
//       } else {
//         addedRef.current = false;
//       }
//     };

//     fetchIngredients();
//   }, [location.search, navigate]);

//   const handleUpdateShoppingList = (list: ShoppingItem[]) => {
//     setShoppingItems(list);
//   };

//   return (
//     <div className="min-h-screen bg-white">
//       <Navbar />
//       <div className="container px-4 py-8">
//         <div className="mb-10 text-center">
//           <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">
//             {t("shopping.title")}
//           </h1>
//           <p className="text-muted-foreground max-w-2xl mx-auto">
//             {t("shopping.subtitle")}
//           </p>
//         </div>

//         <ShoppingList
//           shoppingList={shoppingItems}
//           onUpdateShoppingList={handleUpdateShoppingList}
//         />
//       </div>
//       <MobileBottomNavbar />
//     </div>
//   );
// };

// export default ShoppingListPage;

import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Navbar from "@/components/Navbar";
import ShoppingList from "@/components/ShoppingList";
import { useTranslation } from "@/contexts/TranslationContext";
import MobileBottomNavbar from "@/components/MobileBottomNavbar";
import { fetchShoppingList, addRecipeIngredients } from "@/data/shoppingList";
import { requireAuth } from "@/utils/auth";

interface ShoppingItem {
  id: string;
  name: string;
  checked: boolean;
  amount?: string | number | null;
  unit?: string | null;
}

const ShoppingListPage = () => {
  const [shoppingItems, setShoppingItems] = useState<ShoppingItem[]>([]);
  const addedRef = useRef(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { t, language } = useTranslation();

  const loadShoppingList = async () => {
    const items = await fetchShoppingList();
    setShoppingItems(
      (items || []).map((i) => ({
        id: String(i.id),
        name: `${i.name ?? ""}`.trim(),
        checked: Boolean(i.checked),
        amount: (i as any).amount ?? null,
        unit: (i as any).unit ?? null,
      }))
    );
  };

  useEffect(() => {
    if (!requireAuth("/auth")) return;
    loadShoppingList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 🔄 Re-fetch list when site language changes so server returns localized units/names
  useEffect(() => {
    if (!requireAuth("/auth")) return;
    loadShoppingList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  useEffect(() => {
    const run = async () => {
      if (!requireAuth("/auth")) return;

      const searchParams = new URLSearchParams(location.search);
      const recipeId = searchParams.get("recipe");
      if (!recipeId || addedRef.current) return;
      addedRef.current = true;

      const ok = await addRecipeIngredients(Number(recipeId));
      if (ok) {
        searchParams.delete("recipe");
        navigate(
          { pathname: location.pathname, search: searchParams.toString() },
          { replace: true }
        );
        await loadShoppingList();
      } else {
        addedRef.current = false;
      }
    };

    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  const handleUpdateShoppingList = (list: ShoppingItem[]) => {
    setShoppingItems(list);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="container px-4 py-8">
        <div className="mb-10 text-center">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">
            {t("shopping.title")}
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("shopping.subtitle")}
          </p>
        </div>

        <ShoppingList
          shoppingList={shoppingItems}
          onUpdateShoppingList={handleUpdateShoppingList}
        />
      </div>
      <MobileBottomNavbar />
    </div>
  );
};

export default ShoppingListPage;
