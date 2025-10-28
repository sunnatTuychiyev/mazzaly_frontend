// import { useParams, useNavigate } from "react-router-dom";
// import { useEffect, useState, createContext, useContext } from "react";
// import Cookies from "js-cookie";

// import Navbar from "@/components/Navbar";
// import RecipeDetail from "@/components/RecipeDetail";
// import { getRecipeById } from "@/data/recipes";
// import { createMealPlan } from "@/data/mealPlans";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogFooter,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import { ArrowLeft, Leaf } from "lucide-react";
// import { Badge } from "@/components/ui/badge";
// import MobileBottomNavbar from "@/components/MobileBottomNavbar";
// import type { Recipe } from "@/data/recipes";
// import { useToast } from "@/hooks/use-toast";
// import { requireAuth, getUserCookie } from "@/utils/auth"; // ⬅️ qo‘shildi

// // Language context
// interface LanguageContextType {
//   language: string;
//   setLanguage: (lang: string) => void;
// }

// const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// // Translation object
// const translations = {
//   en: {
//     recipe: {
//       loading: "Loading...",
//       notFound: "Recipe Not Found",
//       notFoundDesc: "The recipe you are looking for does not exist.",
//       backToCollection: "Back to Recipe Collection",
//       back: "Back",
//       healthy: "Healthy",
//       nutrition: "Nutrition Info",
//       calories: "Calories",
//       protein: "Protein",
//       fats: "Fats",
//       carbs: "Carbs",
//       similar: "Find Similar Recipes",
//       addToMealPlan: "Add to Meal Plan",
//       accessDenied: "Access Denied",
//       accessDeniedDesc:
//         "This feature is for Healthy subscribers only. Please subscribe to view.",
//     },
//     planner: {
//       date: "Date",
//       whichMeal: "Which Meal?",
//       time: "Time",
//       save: "Save",
//       cancel: "Cancel",
//     },
//     mealTypes: {
//       breakfast: "Breakfast",
//       lunch: "Lunch",
//       dinner: "Dinner",
//     },
//   },
//   uz: {
//     recipe: {
//       loading: "Yuklanmoqda...",
//       notFound: "Retsept topilmadi",
//       notFoundDesc: "Qidirayotgan retsept mavjud emas.",
//       backToCollection: "Retseptlar to‘plamiga qaytish",
//       back: "Orqaga",
//       healthy: "Sog‘lom",
//       nutrition: "Oziq-ovqat ma’lumotlari",
//       calories: "Kaloriya",
//       protein: "Protein",
//       fats: "Yog‘lar",
//       carbs: "Uglevodlar",
//       similar: "O‘xshash retsepltarni topish",
//       addToMealPlan: "Ovqat rejasiga qo‘shish",
//       accessDenied: "Ruxsat berilmagan",
//       accessDeniedDesc:
//         "Bu xususiyat faqat Sog‘lom obunachilar uchun. Iltimos, obuna sotib oling.",
//     },
//     planner: {
//       date: "Sana",
//       whichMeal: "Qaysi ovqat?",
//       time: "Vaqt",
//       save: "Saqlash",
//       cancel: "Bekor qilish",
//     },
//     mealTypes: {
//       breakfast: "Nonushta",
//       lunch: "Tushlik",
//       dinner: "Kechki ovqat",
//     },
//   },
//   ru: {
//     recipe: {
//       loading: "Загрузка...",
//       notFound: "Рецепт не найден",
//       notFoundDesc: "Рецепт, который вы ищете, не существует.",
//       backToCollection: "Вернуться к коллекции рецептов",
//       back: "Назад",
//       healthy: "Здоровый",
//       nutrition: "Информация о питании",
//       calories: "Калории",
//       protein: "Белки",
//       fats: "Жиры",
//       carbs: "Углеводы",
//       similar: "Найти похожие рецепты",
//       addToMealPlan: "Добавить в план питания",
//       accessDenied: "Доступ запрещен",
//       accessDeniedDesc:
//         "Эта функция доступна только для подписчиков Healthy. Пожалуйста, оформите подписку.",
//     },
//     planner: {
//       date: "Дата",
//       whichMeal: "Какое блюдо?",
//       time: "Время",
//       save: "Сохранить",
//       cancel: "Отмена",
//     },
//     mealTypes: {
//       breakfast: "Завтрак",
//       lunch: "Обед",
//       dinner: "Ужин",
//     },
//   },
// };

// // Language provider component
// const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const [language, setLanguage] = useState<string>(Cookies.get("language") || "en");

//   useEffect(() => {
//     Cookies.set("language", language, { expires: 365 });
//   }, [language]);

//   return (
//     <LanguageContext.Provider value={{ language, setLanguage }}>
//       {children}
//     </LanguageContext.Provider>
//   );
// };

// // Hook to use language context
// const useLanguage = () => {
//   const context = useContext(LanguageContext);
//   if (!context) {
//     throw new Error("useLanguage must be used within a LanguageProvider");
//   }
//   return context;
// };

// const RecipePage = () => {
//   const { id } = useParams<{ id: string }>();
//   const navigate = useNavigate();
//   const { language } = useLanguage();
//   const t = translations[language as keyof typeof translations];
//   const { toast } = useToast();

//   const [recipe, setRecipe] = useState<Recipe | null>(null);
//   const [loading, setLoading] = useState(true);

//   const [dialogOpen, setDialogOpen] = useState(false);
//   const [planDate, setPlanDate] = useState(() => new Date().toISOString().slice(0, 10));
//   const [mealType, setMealType] = useState("dinner");
//   const [mealTime, setMealTime] = useState("19:00");
//   const [isSaving, setIsSaving] = useState(false);

//   useEffect(() => {
//     if (id) {
//       getRecipeById(id)
//         .then((data) => {
//           if (data) {
//             if ("error" in data) {
//               if (data.error === 403) {
//                 navigate("/profile", {
//                   state: { subscriptionError: true },
//                   replace: true,
//                 });
//               } else {
//                 toast({
//                   variant: "destructive",
//                   title: t.recipe.accessDenied,
//                   description: t.recipe.accessDeniedDesc,
//                 });
//                 navigate(-1);
//               }
//             } else {
//               setRecipe(data);
//             }
//           }
//         })
//         .catch(() => {
//           toast({
//             variant: "destructive",
//             title: t.recipe.accessDenied,
//             description: t.recipe.accessDeniedDesc,
//           });
//           navigate(-1);
//         })
//         .finally(() => setLoading(false));
//     }
//   }, [id, navigate, toast, t]);

//   const handleAddToShoppingList = (recipeId: string) => {
//     navigate(`/shopping-list?recipe=${recipeId}`);
//   };

//   // Dialogni ochishdan OLDIN: login + subscription guard
//   const openMealPlanDialog = () => {
//     // login tekshiruvi
//     if (!requireAuth("/auth")) {
//       toast({
//         variant: "destructive",
//         title: t.recipe.accessDenied,
//         description: t.recipe.accessDeniedDesc,
//       });
//       return;
//     }
//     // subscription tekshiruvi
//     const plan = getUserCookie()?.subscription_plan as
//       | "standard"
//       | "healthy"
//       | "premium"
//       | undefined;

//     const allowed = plan === "healthy" || plan === "premium";
//     if (!allowed) {
//       toast({
//         variant: "destructive",
//         title: t.recipe.accessDenied,
//         description: t.recipe.accessDeniedDesc,
//       });
//       navigate("/profile", { state: { subscriptionError: true }, replace: true });
//       return;
//     }
//     setDialogOpen(true);
//   };

//   const handleAddMealPlan = async () => {
//     if (!recipe) return;

//     // qo‘shimcha guard (to‘g‘ridan-to‘g‘ri POST bosilsa ham)
//     if (!requireAuth("/auth")) {
//       toast({
//         variant: "destructive",
//         title: t.recipe.accessDenied,
//         description: t.recipe.accessDeniedDesc,
//       });
//       return;
//     }
//     const plan = getUserCookie()?.subscription_plan as
//       | "standard"
//       | "healthy"
//       | "premium"
//       | undefined;
//     const allowed = plan === "healthy" || plan === "premium";
//     if (!allowed) {
//       toast({
//         variant: "destructive",
//         title: t.recipe.accessDenied,
//         description: t.recipe.accessDeniedDesc,
//       });
//       return;
//     }

//     try {
//       setIsSaving(true);

//       const newPlan = await createMealPlan({
//         date: planDate,
//         type: mealType,
//         time: mealTime,
//         recipe_id: Number(recipe.id),
//         custom_meal: null,
//       });

//       if (newPlan) {
//         toast({ title: "✅ Reja saqlandi" });
//         setDialogOpen(false);
//       } else {
//         toast({
//           variant: "destructive",
//           title: "❌ Xatolik",
//           description: "Reja saqlanmadi",
//         });
//       }
//     } catch (err: any) {
//       const msg = String(err?.message || "");
//       if (msg.includes("401")) {
//         toast({
//           variant: "destructive",
//           title: t.recipe.accessDenied,
//           description: "Tizimga kirishingiz kerak.",
//         });
//         navigate("/auth");
//         return;
//       }
//       if (msg.includes("403")) {
//         toast({
//           variant: "destructive",
//           title: t.recipe.accessDenied,
//           description: t.recipe.accessDeniedDesc,
//         });
//         navigate("/profile", { state: { subscriptionError: true }, replace: true });
//         return;
//       }
//       toast({
//         variant: "destructive",
//         title: "Server xatosi",
//         description: err?.message || "Xatolik",
//       });
//       console.error("handleAddMealPlan error:", err);
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const handleSearchSimilarIngredients = () => {
//     if (recipe) {
//       const ingredientsToSearch = recipe.ingredients
//         .slice(0, 3)
//         .map((ing) => ing.name.split(" ").pop() || ing.name)
//         .join(", ");
//       navigate(`/?ingredients=${encodeURIComponent(ingredientsToSearch)}`);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-white">
//         <Navbar />
//         <div className="container px-4 py-8 text-center">{t.recipe.loading}</div>
//       </div>
//     );
//   }

//   if (!recipe) {
//     return (
//       <div className="min-h-screen bg-white">
//         <Navbar />
//         <div className="container px-4 py-8 text-center">
//           <h1 className="text-2xl font-bold mb-4">{t.recipe.notFound}</h1>
//           <p className="mb-6">{t.recipe.notFoundDesc}</p>
//           <Button onClick={() => navigate("/")}>{t.recipe.backToCollection}</Button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-white">
//       <Navbar />
//       <div className="container px-4 py-8">
//         <Button
//           variant="ghost"
//           className="mb-4 flex items-center gap-1"
//           onClick={() => navigate(-1)}
//         >
//           <ArrowLeft className="h-4 w-4" />
//           {t.recipe.back}
//         </Button>

//         {recipe.nutrition && (
//           <div className="mb-6">
//             <div className="flex items-center gap-2 mb-2">
//               <Badge
//                 variant="outline"
//                 className="bg-green-50 text-green-700 flex items-center gap-1 px-3 py-1"
//               >
//                 <Leaf className="h-4 w-4" />
//                 <span>{t.recipe.healthy}</span>
//               </Badge>
//             </div>

//             <div className="bg-green-50 rounded-lg p-4">
//               <h3 className="font-medium text-green-800 mb-2">{t.recipe.nutrition}</h3>
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
//                 <div className="bg-white p-2 rounded shadow-sm">
//                   <p className="text-sm text-muted-foreground">{t.recipe.calories}</p>
//                   <p className="font-bold">
//                     {recipe.nutrition.calories} kcal
//                   </p>
//                 </div>
//                 <div className="bg-white p-2 rounded shadow-sm">
//                   <p className="text-sm text-muted-foreground">{t.recipe.protein}</p>
//                   <p className="font-bold ">
//                     {recipe.nutrition.protein}g
//                   </p>
//                 </div>
//                 <div className="bg-white p-2 rounded shadow-sm">
//                   <p className="text-sm text-muted-foreground">{t.recipe.fats}</p>
//                   <p className="font-bold ">
//                     {recipe.nutrition.fats}g
//                   </p>
//                 </div>
//                 <div className="bg-white p-2 rounded shadow-sm">
//                   <p className="text-sm text-muted-foreground">{t.recipe.carbs}</p>
//                   <p className="font-bold ">
//                     {recipe.nutrition.carbs}g
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         <RecipeDetail
//           recipe={recipe}
//           onAddToShoppingList={handleAddToShoppingList}
//           onAddToMealPlan={openMealPlanDialog} // ⬅️ guard bilan
//         />

//         <div className="mt-8 text-center mb-12">
//           <Button variant="outline" onClick={handleSearchSimilarIngredients}>
//             {t.recipe.similar}
//           </Button>
//         </div>
//       </div>
//       <MobileBottomNavbar />

//       {/* Meal Plan modal */}
//       <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
//         <DialogContent className="space-y-4">
//           <DialogHeader>
//             <DialogTitle>{t.recipe.addToMealPlan}</DialogTitle>
//           </DialogHeader>
//           <div className="space-y-3">
//             <div className="space-y-1">
//               <label className="text-sm font-medium" htmlFor="plan-date">
//                 {t.planner.date}
//               </label>
//               <Input
//                 id="plan-date"
//                 type="date"
//                 value={planDate}
//                 onChange={(e) => setPlanDate(e.target.value)}
//               />
//             </div>
//             <div className="space-y-1">
//               <label className="text-sm font-medium">
//                 {t.planner.whichMeal}
//               </label>
//               <RadioGroup
//                 value={mealType}
//                 onValueChange={setMealType}
//                 className="flex gap-4"
//               >
//                 <div className="flex items-center gap-1">
//                   <RadioGroupItem value="breakfast" id="meal-breakfast" />
//                   <label htmlFor="meal-breakfast">{t.mealTypes.breakfast}</label>
//                 </div>
//                 <div className="flex items-center gap-1">
//                   <RadioGroupItem value="lunch" id="meal-lunch" />
//                   <label htmlFor="meal-lunch">{t.mealTypes.lunch}</label>
//                 </div>
//                 <div className="flex items-center gap-1">
//                   <RadioGroupItem value="dinner" id="meal-dinner" />
//                   <label htmlFor="meal-dinner">{t.mealTypes.dinner}</label>
//                 </div>
//               </RadioGroup>
//             </div>
//             <div className="space-y-1">
//               <label className="text-sm font-medium" htmlFor="meal-time">
//                 {t.planner.time}
//               </label>
//               <Input
//                 id="meal-time"
//                 type="time"
//                 value={mealTime}
//                 onChange={(e) => setMealTime(e.target.value)}
//               />
//             </div>
//           </div>
//           <DialogFooter className="flex flex-col sm:flex-row gap-2">
//             <Button onClick={handleAddMealPlan} disabled={isSaving}>
//               {t.planner.save}
//             </Button>
//             <Button variant="outline" onClick={() => setDialogOpen(false)}>
//               {t.planner.cancel}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// };

// // Wrap the component with LanguageProvider
// const WrappedRecipePage = () => (
//   <LanguageProvider>
//     <RecipePage />
//   </LanguageProvider>
// );

// export default WrappedRecipePage;

////////////////////////////////////////////////////////////////////////////////////////////

// import { useParams, useNavigate } from "react-router-dom";
// import { useEffect, useState, createContext, useContext } from "react";
// import Cookies from "js-cookie";

// import Navbar from "@/components/Navbar";
// import RecipeDetail from "@/components/RecipeDetail";
// import { getRecipeById } from "@/data/recipes";
// import { createMealPlan } from "@/data/mealPlans";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogFooter,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import { ArrowLeft, Leaf } from "lucide-react";
// import { Badge } from "@/components/ui/badge";
// import MobileBottomNavbar from "@/components/MobileBottomNavbar";
// import type { Recipe } from "@/data/recipes";
// import { useToast } from "@/hooks/use-toast";
// import { requireAuth, getUserCookie } from "@/utils/auth";

// /* ---------------- Language ctx ---------------- */
// interface LanguageContextType {
//   language: string;
//   setLanguage: (lang: string) => void;
// }
// const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// const translations = {
//   en: {
//     recipe: {
//       loading: "Loading...",
//       notFound: "Recipe Not Found",
//       notFoundDesc: "The recipe you are looking for does not exist.",
//       backToCollection: "Back to Recipe Collection",
//       back: "Back",
//       healthy: "Healthy",
//       nutrition: "Nutrition Info",
//       calories: "Calories",
//       protein: "Protein",
//       fats: "Fats",
//       carbs: "Carbs",
//       similar: "Find Similar Recipes",
//       addToMealPlan: "Add to Meal Plan",
//       accessDenied: "Access Denied",
//       accessDeniedDesc:
//         "This feature is for Healthy subscribers only. Please subscribe to view.",
//     },
//     planner: { date: "Date", whichMeal: "Which Meal?", time: "Time", save: "Save", cancel: "Cancel" },
//     mealTypes: { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner" },
//   },
//   uz: {
//     recipe: {
//       loading: "Yuklanmoqda...",
//       notFound: "Retsept topilmadi",
//       notFoundDesc: "Qidirayotgan retsept mavjud emas.",
//       backToCollection: "Retseptlar to‘plamiga qaytish",
//       back: "Orqaga",
//       healthy: "Sog‘lom",
//       nutrition: "Oziq-ovqat ma’lumotlari",
//       calories: "Kaloriya",
//       protein: "Protein",
//       fats: "Yog‘lar",
//       carbs: "Uglevodlar",
//       similar: "O‘xshash retsepltarni topish",
//       addToMealPlan: "Ovqat rejasiga qo‘shish",
//       accessDenied: "Ruxsat berilmagan",
//       accessDeniedDesc:
//         "Bu xususiyat faqat Sog‘lom obunachilar uchun. Iltimos, obuna sotib oling.",
//     },
//     planner: { date: "Sana", whichMeal: "Qaysi ovqat?", time: "Vaqt", save: "Saqlash", cancel: "Bekor qilish" },
//     mealTypes: { breakfast: "Nonushta", lunch: "Tushlik", dinner: "Kechki ovqat" },
//   },
//   ru: {
//     recipe: {
//       loading: "Загрузка...",
//       notFound: "Рецепт не найден",
//       notFoundDesc: "Рецепт, который вы ищете, не существует.",
//       backToCollection: "Вернуться к коллекции рецептов",
//       back: "Назад",
//       healthy: "Здоровый",
//       nutrition: "Информация о питании",
//       calories: "Калории",
//       protein: "Белки",
//       fats: "Жиры",
//       carbs: "Углеводы",
//       similar: "Найти похожие рецепты",
//       addToMealPlan: "Добавить в план питания",
//       accessDenied: "Доступ запрещен",
//       accessDeniedDesc:
//         "Эта функция доступна только для подписчиков Healthy. Пожалуйста, оформите подписку.",
//     },
//     planner: { date: "Дата", whichMeal: "Какое блюдо?", time: "Время", save: "Сохранить", cancel: "Отмена" },
//     mealTypes: { breakfast: "Завтрак", lunch: "Обед", dinner: "Ужин" },
//   },
// };

// const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const [language, setLanguage] = useState<string>(Cookies.get("language") || "en");
//   useEffect(() => { Cookies.set("language", language, { expires: 365 }); }, [language]);
//   return (
//     <LanguageContext.Provider value={{ language, setLanguage }}>
//       {children}
//     </LanguageContext.Provider>
//   );
// };
// const useLanguage = () => {
//   const ctx = useContext(LanguageContext);
//   if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
//   return ctx;
// };

// /* ---------------- Page ---------------- */
// const RecipePage = () => {
//   const { id } = useParams<{ id: string }>();
//   const navigate = useNavigate();
//   const { language } = useLanguage();
//   const t = translations[language as keyof typeof translations];
//   const { toast } = useToast();

//   const [recipe, setRecipe] = useState<Recipe | null>(null);
//   const [loading, setLoading] = useState(true);

//   const [dialogOpen, setDialogOpen] = useState(false);
//   const [planDate, setPlanDate] = useState(() => new Date().toISOString().slice(0, 10));
//   const [mealType, setMealType] = useState("dinner");
//   const [mealTime, setMealTime] = useState("19:00");
//   const [isSaving, setIsSaving] = useState(false);

//   useEffect(() => {
//     if (!id) return;
//     getRecipeById(id)
//       .then((data) => {
//         if (!data) return;
//         if ("error" in data) {
//           if (data.error === 403) {
//             navigate("/profile", { state: { subscriptionError: true }, replace: true });
//           } else {
//             toast({
//               variant: "destructive",
//               title: t.recipe.accessDenied,
//               description: t.recipe.accessDeniedDesc,
//             });
//             navigate(-1);
//           }
//         } else {
//           setRecipe(data);
//         }
//       })
//       .catch(() => {
//         toast({
//           variant: "destructive",
//           title: t.recipe.accessDenied,
//           description: t.recipe.accessDeniedDesc,
//         });
//         navigate(-1);
//       })
//       .finally(() => setLoading(false));
//   }, [id, navigate, toast, t]);

//   const handleAddToShoppingList = (recipeId: string) => {
//     navigate(`/shopping-list?recipe=${recipeId}`);
//   };

//   const openMealPlanDialog = () => {
//   if (!requireAuth("/auth")) return; // login bo'lmasa /auth ga
//   setDialogOpen(true);
// };

//   const handleAddMealPlan = async () => {
//   if (!recipe) return;
//   if (!requireAuth("/auth")) return;

//   try {
//     setIsSaving(true);
//     const newPlan = await createMealPlan({
//       date: planDate,
//       type: mealType,
//       time: mealTime,
//       recipe_id: Number(recipe.id),
//       custom_meal: null,
//     });

//     if (newPlan) {
//       // Backend ruxsat bergan bo'lsa reja saqlanadi
//       // Aks holda (403) createMealPlan null qaytaradi — toast bilan ogohlantiriladi
//       // va siz baribir UI oqimini to'smaysiz.
//       // Reja sahifasiga o'tamiz:
//       setDialogOpen(false);
//       navigate(`/meal-planner?date=${planDate}`);
//     } else {
//       // createMealPlan try/catch ichida null qaytgan (403 va h.k.)
//       // Userga xabar beramiz
//       // (toast hook'ingiz bor)
//       // toast({ variant: "destructive", title: "❌ Xatolik", description: "Reja saqlanmadi (server ruxsat bermadi)." });
//     }
//   } catch (err: any) {
//     // toast({ variant: "destructive", title: "Server xatosi", description: err?.message || "Xatolik" });
//     console.error("handleAddMealPlan error:", err);
//   } finally {
//     setIsSaving(false);
//   }
// };

//   const handleSearchSimilarIngredients = () => {
//     if (!recipe) return;
//     const ingredientsToSearch = recipe.ingredients
//       .slice(0, 3)
//       .map((ing) => ing.name.split(" ").pop() || ing.name)
//       .join(", ");
//     navigate(`/?ingredients=${encodeURIComponent(ingredientsToSearch)}`);
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-white">
//         <Navbar />
//         <div className="container px-4 py-8 text-center">{t.recipe.loading}</div>
//       </div>
//     );
//   }

//   if (!recipe) {
//     return (
//       <div className="min-h-screen bg-white">
//         <Navbar />
//         <div className="container px-4 py-8 text-center">
//           <h1 className="text-2xl font-bold mb-4">{t.recipe.notFound}</h1>
//           <p className="mb-6">{t.recipe.notFoundDesc}</p>
//           <Button onClick={() => navigate("/")}>{t.recipe.backToCollection}</Button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-white">
//       <Navbar />
//       <div className="container px-4 py-8">
//         <Button variant="ghost" className="mb-4 flex items-center gap-1" onClick={() => navigate(-1)}>
//           <ArrowLeft className="h-4 w-4" />
//           {t.recipe.back}
//         </Button>

//         {recipe.nutrition && (
//           <div className="mb-6">
//             <div className="flex items-center gap-2 mb-2">
//               <Badge variant="outline" className="bg-green-50 text-green-700 flex items-center gap-1 px-3 py-1">
//                 <Leaf className="h-4 w-4" />
//                 <span>{t.recipe.healthy}</span>
//               </Badge>
//             </div>

//             <div className="bg-green-50 rounded-lg p-4">
//               <h3 className="font-medium text-green-800 mb-2">{t.recipe.nutrition}</h3>
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
//                 <div className="bg-white p-2 rounded shadow-sm">
//                   <p className="text-sm text-muted-foreground">{t.recipe.calories}</p>
//                   <p className="font-bold">{recipe.nutrition.calories} kcal</p>
//                 </div>
//                 <div className="bg-white p-2 rounded shadow-sm">
//                   <p className="text-sm text-muted-foreground">{t.recipe.protein}</p>
//                   <p className="font-bold ">{recipe.nutrition.protein}g</p>
//                 </div>
//                 <div className="bg-white p-2 rounded shadow-sm">
//                   <p className="text-sm text-muted-foreground">{t.recipe.fats}</p>
//                   <p className="font-bold ">{recipe.nutrition.fats}g</p>
//                 </div>
//                 <div className="bg-white p-2 rounded shadow-sm">
//                   <p className="text-sm text-muted-foreground">{t.recipe.carbs}</p>
//                   <p className="font-bold ">{recipe.nutrition.carbs}g</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         <RecipeDetail
//           recipe={recipe}
//           onAddToShoppingList={handleAddToShoppingList}
//           onAddToMealPlan={openMealPlanDialog}
//         />

//         <div className="mt-8 text-center mb-12">
//           <Button variant="outline" onClick={handleSearchSimilarIngredients}>
//             {t.recipe.similar}
//           </Button>
//         </div>
//       </div>

//       <MobileBottomNavbar />

//       {/* Meal Plan modal */}
//       <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
//         <DialogContent className="space-y-4">
//           <DialogHeader>
//             <DialogTitle>{t.recipe.addToMealPlan}</DialogTitle>
//           </DialogHeader>
//           <div className="space-y-3">
//             <div className="space-y-1">
//               <label className="text-sm font-medium" htmlFor="plan-date">
//                 {t.planner.date}
//               </label>
//               <Input id="plan-date" type="date" value={planDate} onChange={(e) => setPlanDate(e.target.value)} />
//             </div>
//             <div className="space-y-1">
//               <label className="text-sm font-medium">{t.planner.whichMeal}</label>
//               <RadioGroup value={mealType} onValueChange={setMealType} className="flex gap-4">
//                 <div className="flex items-center gap-1">
//                   <RadioGroupItem value="breakfast" id="meal-breakfast" />
//                   <label htmlFor="meal-breakfast">{t.mealTypes.breakfast}</label>
//                 </div>
//                 <div className="flex items-center gap-1">
//                   <RadioGroupItem value="lunch" id="meal-lunch" />
//                   <label htmlFor="meal-lunch">{t.mealTypes.lunch}</label>
//                 </div>
//                 <div className="flex items-center gap-1">
//                   <RadioGroupItem value="dinner" id="meal-dinner" />
//                   <label htmlFor="meal-dinner">{t.mealTypes.dinner}</label>
//                 </div>
//               </RadioGroup>
//             </div>
//             <div className="space-y-1">
//               <label className="text-sm font-medium" htmlFor="meal-time">
//                 {t.planner.time}
//               </label>
//               <Input id="meal-time" type="time" value={mealTime} onChange={(e) => setMealTime(e.target.value)} />
//             </div>
//           </div>
//           <DialogFooter className="flex flex-col sm:flex-row gap-2">
//             <Button onClick={handleAddMealPlan} disabled={isSaving}>{t.planner.save}</Button>
//             <Button variant="outline" onClick={() => setDialogOpen(false)}>{t.planner.cancel}</Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// };

// const WrappedRecipePage = () => (
//   <LanguageProvider>
//     <RecipePage />
//   </LanguageProvider>
// );

// export default WrappedRecipePage;

////////////////////////////////////////////////////////////////////////////////////////////////////

import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import Navbar from "@/components/Navbar";
import RecipeDetail from "@/components/RecipeDetail";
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

  const [dialogOpen, setDialogOpen] = useState(false);
  const [planDate, setPlanDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [mealType, setMealType] = useState<"breakfast" | "lunch" | "dinner">( "dinner" );
  const [mealTime, setMealTime] = useState("19:00");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!id) return;
    getRecipeById(id)
      .then((data) => {
        if (!data) return;

        // Agar backend 403 ni qaytarib bo‘lsa, profile sahifasiga yo‘naltiramiz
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

        setRecipe(data);
      })
      .catch(() => {
        toast({
          variant: "destructive",
          title: t("profile.invalidSubscription"),
        });
        navigate(-1);
      })
      .finally(() => setLoading(false));
  }, [id, navigate, t, toast]);

  const handleAddToShoppingList = (recipeId: string) => {
    navigate(`/shopping-list?recipe=${recipeId}`);
  };

  const openMealPlanDialog = () => {
    if (!requireAuth("/login")) return; // login talab
    setDialogOpen(true);
  };

const handleAddMealPlan = async () => {
  if (!recipe) return;
  if (!requireAuth("/login")) return;

  try {
    setIsSaving(true);
    const newPlan = await createMealPlan({
      date: planDate,
      type: mealType,   // <-- shu ketadi
      time: mealTime,
      recipe_id: Number(recipe.id),
      custom_meal: null,
    });

    if (newPlan) {
      toast({ title: "✅ Reja saqlandi" });
      setDialogOpen(false);
      // planner sahifasiga
      navigate(`/planner?date=${planDate}`);
    } else {
      toast({
        variant: "destructive",
        title: "❌ Xatolik",
        description: "Reja saqlanmadi",
      });
    }
  } catch (err: any) {
    // Agar backend ruxsat bermasa — 403 bilan keladi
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
                  <label htmlFor="meal-breakfast">{t("planner.breakfast")}</label>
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
