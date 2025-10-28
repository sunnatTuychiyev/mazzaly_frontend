// import { useEffect, useState, createContext, useContext } from "react";
// import Cookies from "js-cookie";
// import Navbar from "@/components/Navbar";
// import MobileBottomNavbar from "@/components/MobileBottomNavbar";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogFooter,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Calendar } from "@/components/ui/calendar";
// import { format } from "date-fns";
// import { Clock } from "lucide-react";
// import {
//   fetchMealPlans,
//   createMealPlan,
//   deleteMealPlan,
//   MealPlanItem,
// } from "@/data/mealPlans";
// import { fetchRecipeCards } from "@/data/recipeCards";

// // Language context
// interface LanguageContextType {
//   language: string;
//   setLanguage: (lang: string) => void;
// }

// const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// // Translation object
// const translations = {
//   en: {
//     planner: {
//       title: "Meal Planner",
//       subtitle: "Plan your meals for the week",
//       selectDate: "Select a Date",
//       edit: "Edit",
//       addMeal: "Add Meal",
//       selectRecipe: "Select Recipe",
//       customMeal: "Custom Meal",
//       customPlaceholder: "Enter custom meal name",
//       setTime: "Set Time",
//       save: "Save",
//       saving: "Saving...",
//       cancel: "Cancel",
//       delete: "Delete",
//     },
//     mealTypes: {
//       breakfast: "Breakfast",
//       lunch: "Lunch",
//       dinner: "Dinner",
//     },
//   },
//   uz: {
//     planner: {
//       title: "Oziq-ovqat rejalashtiruvchisi",
//       subtitle: "Hafta uchun ovqatlaringizni rejalashtiring",
//       selectDate: "Sana tanlang",
//       edit: "Tahrirlash",
//       addMeal: "Ovqat qo‘shish",
//       selectRecipe: "Retsept tanlash",
//       customMeal: "Maxsus ovqat",
//       customPlaceholder: "Maxsus ovqat nomini kiriting",
//       setTime: "Vaqtni belgilash",
//       save: "Saqlash",
//       saving: "Saqlanmoqda...",
//       cancel: "Bekor qilish",
//       delete: "O‘chirish",
//     },
//     mealTypes: {
//       breakfast: "Nonushta",
//       lunch: "Tushlik",
//       dinner: "Kechki ovqat",
//     },
//   },
//   ru: {
//     planner: {
//       title: "Планировщик питания",
//       subtitle: "Планируйте свои блюда на неделю",
//       selectDate: "Выберите дату",
//       edit: "Редактировать",
//       addMeal: "Добавить блюдо",
//       selectRecipe: "Выбрать рецепт",
//       customMeal: "Собственное блюдо",
//       customPlaceholder: "Введите название собственного блюда",
//       setTime: "Установить время",
//       save: "Сохранить",
//       saving: "Сохранение...",
//       cancel: "Отмена",
//       delete: "Удалить",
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

// const mealTypes = [
//   { id: "breakfast", defaultTime: "07:30" },
//   { id: "lunch", defaultTime: "12:30" },
//   { id: "dinner", defaultTime: "19:00" },
// ];

// const MealPlannerPage = () => {
//   const { language } = useLanguage();
//   const t = translations[language as keyof typeof translations];
//   const [plans, setPlans] = useState<MealPlanItem[]>([]);
//   const [selectedDate, setSelectedDate] = useState<Date>(new Date());
//   const [addType, setAddType] = useState<(typeof mealTypes)[number]>(mealTypes[0]);
//   const [time, setTime] = useState(addType.defaultTime);
//   const [recipeId, setRecipeId] = useState("");
//   const [recipes, setRecipes] = useState<{ id: number; name: string }[]>([]);
//   const [customMeal, setCustomMeal] = useState("");
//   const [dialogOpen, setDialogOpen] = useState(false);
//   const [isSaving, setIsSaving] = useState(false);

//   const loadPlans = async () => {
//     const data = await fetchMealPlans();
//     setPlans(data);
//   };

//   useEffect(() => {
//     loadPlans();
//     fetchRecipeCards().then(setRecipes);
//   }, []);

//   const dateKey = (date: Date) => format(date, "yyyy-MM-dd");

//   const dailyPlans = plans.filter((p) => p.date === dateKey(selectedDate));

//   // const handleCreate = async () => {
//   //   if (isSaving) return;
//   //   setIsSaving(true);
//   //   const newPlan = await createMealPlan({
//   //     date: dateKey(selectedDate),
//   //     type: addType.id,
//   //     time,
//   //     recipe_id: recipeId ? Number(recipeId) : null,
//   //     custom_meal: customMeal || null,
//   //   });
//   //   setIsSaving(false);
//   //   if (newPlan) {
//   //     setPlans([...plans, newPlan]);
//   //     setDialogOpen(false);
//   //     setRecipeId("");
//   //     setCustomMeal("");
//   //     setTime(addType.defaultTime);
//   //   }
//   // };

//   const handleCreate = async () => {
//   if (isSaving) return;

//   if (!recipeId && !customMeal.trim()) {
//     // masalan, toast chiqaring yoki alert:
//     // toast.error("Retsept tanlang yoki maxsus ovqat nomini kiriting");
//     return;
//   }

//   setIsSaving(true);
//   const newPlan = await createMealPlan({
//     date: dateKey(selectedDate),
//     type: addType.id,      // "breakfast" | "lunch" | "dinner"
//     time,                  // "HH:mm"
//     recipe_id: recipeId ? Number(recipeId) : null,
//     custom_meal: customMeal || null,
//   });
// };


//   const handleDelete = async (id: number) => {
//     const ok = await deleteMealPlan(id);
//     if (ok) setPlans(plans.filter((p) => p.id !== id));
//   };

//   return (
//     <div className="min-h-screen bg-white">
//       <Navbar />
//       <div className="container px-4 pb-32 pt-8 md:py-8">
//         <div className="mb-10 text-center">
//           <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">
//             {t.planner.title}
//           </h1>
//           <div className="flex items-center justify-center gap-2 text-muted-foreground">
//             <Clock className="h-4 w-4" />
//             <p>
//               {format(new Date(), "p")} - {t.planner.subtitle}
//             </p>
//           </div>
//         </div>
//         <div className="space-y-6 px-0 sm:px-4">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div className="col-span-1">
//               <div className="rounded-lg text-card-foreground shadow-sm border border-gray-200 bg-white">
//                 <div className="flex flex-col space-y-1.5 p-6 pb-2">
//                   <h3 className="font-semibold tracking-tight text-lg sm:text-xl text-center md:text-left">
//                     {t.planner.selectDate}
//                   </h3>
//                 </div>
//                 <div className="flex justify-center items-center p-2 sm:p-4 h-full">
//                   <Calendar
//                     mode="single"
//                     selected={selectedDate}
//                     onSelect={(d) => d && setSelectedDate(d)}
//                     className="rdp p-3 rounded-md w-full max-w-[350px]"
//                   />
//                 </div>
//               </div>
//             </div>
//             <div className="space-y-4 col-span-1">
//               <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
//                 <h2 className="text-lg sm:text-xl font-serif font-bold flex-1 text-center sm:text-left">
//                   {`Meals for ${format(selectedDate, "EEEE, MMMM d, yyyy")}`}
//                 </h2>
//                 <div className="flex items-center justify-center sm:justify-start text-sm text-muted-foreground">
//                   <Clock className="h-4 w-4 mr-1" />
//                   {format(new Date(), "p")}
//                 </div>
//               </div>
//               {mealTypes.map((m) => {
//                 const items = dailyPlans.filter((p) => p.type === m.id);
//                 return (
//                   <div
//                     key={m.id}
//                     className="rounded-lg text-card-foreground shadow-sm cursor-pointer transition-colors border border-gray-200 bg-white hover:bg-gray-50"
//                   >
//                     <div className="flex flex-col space-y-1.5 p-6 py-2">
//                       <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
//                         <h3 className="font-semibold tracking-tight text-base capitalize">
//                           {t.mealTypes[m.id as keyof typeof t.mealTypes]}
//                         </h3>
//                         <div className="flex items-center gap-2">
//                           <span className="text-sm text-muted-foreground">
//                             {m.defaultTime}
//                           </span>
//                           <Button size="sm" variant="ghost">
//                             {t.planner.edit}
//                           </Button>
//                         </div>
//                       </div>
//                     </div>
//                     <div className="p-6 py-2">
//                       {items.length > 0 ? (
//                         <ul className="space-y-1 mb-2">
//                           {items.map((p) => (
//                             <li
//                               key={p.id}
//                               className="flex justify-between items-center"
//                             >
//                               <span>
//                                 {p.recipe ? p.recipe.name : p.custom_meal} -{" "}
//                                 {p.time}
//                               </span>
//                               <Button
//                                 size="sm"
//                                 variant="ghost"
//                                 onClick={() => handleDelete(p.id)}
//                               >
//                                 {t.planner.delete}
//                               </Button>
//                             </li>
//                           ))}
//                         </ul>
//                       ) : null}
//                       <Dialog
//                         open={dialogOpen && addType.id === m.id}
//                         onOpenChange={(open) => {
//                           setDialogOpen(open);
//                           if (!open) {
//                             setRecipeId("");
//                             setCustomMeal("");
//                             setTime(addType.defaultTime);
//                           }
//                         }}
//                       >
//                         <DialogTrigger asChild>
//                           <button
//                             className="text-sm"
//                             onClick={() => {
//                               setAddType(m);
//                               setTime(m.defaultTime);
//                             }}
//                           >
//                             {t.planner.addMeal}
//                           </button>
//                         </DialogTrigger>
//                         <DialogContent className="space-y-4">
//                           <DialogHeader>
//                             <DialogTitle>{t.mealTypes[m.id as keyof typeof t.mealTypes]}</DialogTitle>
//                           </DialogHeader>
//                           <div className="space-y-3">
//                             <div className="space-y-2">
//                               <label htmlFor="recipe-id" className="text-sm font-medium">
//                                 {t.planner.selectRecipe}
//                               </label>
//                               <Select value={recipeId} onValueChange={setRecipeId}>
//                                 <SelectTrigger id="recipe-id">
//                                   <SelectValue placeholder="Select" />
//                                 </SelectTrigger>
//                                 <SelectContent>
//                                   {recipes.map((r) => (
//                                     <SelectItem key={r.id} value={String(r.id)}>
//                                       {r.name}
//                                     </SelectItem>
//                                   ))}
//                                 </SelectContent>
//                               </Select>
//                             </div>
//                             <div className="space-y-2">
//                               <label
//                                 htmlFor="custom-meal"
//                                 className="text-sm font-medium"
//                               >
//                                 {t.planner.customMeal}
//                               </label>
//                               <Input
//                                 id="custom-meal"
//                                 placeholder={t.planner.customPlaceholder}
//                                 value={customMeal}
//                                 onChange={(e) => setCustomMeal(e.target.value)}
//                               />
//                             </div>
//                             <div className="space-y-2">
//                               <label
//                                 htmlFor="meal-time"
//                                 className="text-sm font-medium"
//                               >
//                                 {t.planner.setTime}
//                               </label>
//                               <Input
//                                 id="meal-time"
//                                 type="time"
//                                 value={time}
//                                 onChange={(e) => setTime(e.target.value)}
//                               />
//                             </div>
//                           </div>
//                           <DialogFooter className="flex flex-col sm:flex-row gap-2">
//                             <Button
//                               onClick={handleCreate}
//                               disabled={isSaving}
//                               className="w-full sm:w-auto"
//                             >
//                               {isSaving ? t.planner.saving : t.planner.save}
//                             </Button>
//                             <Button
//                               type="button"
//                               variant="outline"
//                               className="w-full sm:w-auto"
//                               onClick={() => setDialogOpen(false)}
//                             >
//                               {t.planner.cancel}
//                             </Button>
//                           </DialogFooter>
//                         </DialogContent>
//                       </Dialog>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </div>
//       <MobileBottomNavbar />
//     </div>
//   );
// }

// // Wrap the component with LanguageProvider
// const WrappedMealPlannerPage = () => (
//   <LanguageProvider>
//     <MealPlannerPage />
//   </LanguageProvider>
// );

// export default WrappedMealPlannerPage;

/////////////////////////////////////////////////////////////////////////////////////////////////////////

// import { useEffect, useState, createContext, useContext } from "react";
// import { useLocation } from "react-router-dom";
// import Cookies from "js-cookie";

// import Navbar from "@/components/Navbar";
// import MobileBottomNavbar from "@/components/MobileBottomNavbar";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogFooter,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Calendar } from "@/components/ui/calendar";
// import { format } from "date-fns";
// import { Clock } from "lucide-react";

// import {
//   fetchMealPlans,
//   createMealPlan,
//   deleteMealPlan,
//   MealPlanItem,
// } from "@/data/mealPlans";
// import { fetchRecipeCards } from "@/data/recipeCards";

// /* ---------------- Language ctx ---------------- */
// interface LanguageContextType {
//   language: string;
//   setLanguage: (lang: string) => void;
// }
// const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// const translations = {
//   en: {
//     planner: {
//       title: "Meal Planner",
//       subtitle: "Plan your meals for the week",
//       selectDate: "Select a Date",
//       edit: "Edit",
//       addMeal: "Add Meal",
//       selectRecipe: "Select Recipe",
//       customMeal: "Custom Meal",
//       customPlaceholder: "Enter custom meal name",
//       setTime: "Set Time",
//       save: "Save",
//       saving: "Saving...",
//       cancel: "Cancel",
//       delete: "Delete",
//     },
//     mealTypes: { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner" },
//   },
//   uz: {
//     planner: {
//       title: "Oziq-ovqat rejalashtiruvchisi",
//       subtitle: "Hafta uchun ovqatlaringizni rejalashtiring",
//       selectDate: "Sana tanlang",
//       edit: "Tahrirlash",
//       addMeal: "Ovqat qo‘shish",
//       selectRecipe: "Retsept tanlash",
//       customMeal: "Maxsus ovqat",
//       customPlaceholder: "Maxsus ovqat nomini kiriting",
//       setTime: "Vaqtni belgilash",
//       save: "Saqlash",
//       saving: "Saqlanmoqda...",
//       cancel: "Bekor qilish",
//       delete: "O‘chirish",
//     },
//     mealTypes: { breakfast: "Nonushta", lunch: "Tushlik", dinner: "Kechki ovqat" },
//   },
//   ru: {
//     planner: {
//       title: "Планировщик питания",
//       subtitle: "Планируйте свои блюда на неделю",
//       selectDate: "Выберите дату",
//       edit: "Редактировать",
//       addMeal: "Добавить блюдо",
//       selectRecipe: "Выбрать рецепт",
//       customMeal: "Собственное блюдо",
//       customPlaceholder: "Введите название собственного блюда",
//       setTime: "Установить время",
//       save: "Сохранить",
//       saving: "Сохранение...",
//       cancel: "Отмена",
//       delete: "Удалить",
//     },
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
// const mealTypes = [
//   { id: "breakfast", defaultTime: "07:30" },
//   { id: "lunch", defaultTime: "12:30" },
//   { id: "dinner", defaultTime: "19:00" },
// ];

// const MealPlannerPage = () => {
//   const { language } = useLanguage();
//   const t = translations[language as keyof typeof translations];
//   const location = useLocation();

//   const [plans, setPlans] = useState<MealPlanItem[]>([]);
//   const [selectedDate, setSelectedDate] = useState<Date>(new Date());

//   const [addType, setAddType] = useState<(typeof mealTypes)[number]>(mealTypes[0]);
//   const [time, setTime] = useState(addType.defaultTime);
//   const [recipeId, setRecipeId] = useState("");
//   const [recipes, setRecipes] = useState<{ id: number; name: string }[]>([]);
//   const [customMeal, setCustomMeal] = useState("");

//   const [dialogOpen, setDialogOpen] = useState(false);
//   const [isSaving, setIsSaving] = useState(false);

//   const dateKey = (date: Date) => format(date, "yyyy-MM-dd");
//   const dailyPlans = plans.filter((p) => p.date === dateKey(selectedDate));

//   const loadPlans = async () => {
//     const data = await fetchMealPlans();
//     setPlans(data);
//   };

//   useEffect(() => {
//     // URL'dagi ?date=2025-08-28 bo'lsa — shu kunga ko'chib o‘tamiz
//     const q = new URLSearchParams(location.search);
//     const d = q.get("date");
//     if (d) {
//       const tmp = new Date(d);
//       if (!Number.isNaN(tmp.getTime())) setSelectedDate(tmp);
//     }
//   }, [location.search]);

//   useEffect(() => {
//     loadPlans();
//     fetchRecipeCards()
//       .then((arr) => setRecipes(arr || []))
//       .catch(() => setRecipes([]));
//   }, []);

//   const handleCreate = async () => {
//     if (isSaving) return;
//     if (!recipeId && !customMeal.trim()) return; // hech narsa tanlanmagan

//     setIsSaving(true);
//     try {
//       const newPlan = await createMealPlan({
//         date: dateKey(selectedDate),
//         type: addType.id,       // "breakfast" | "lunch" | "dinner"
//         time,
//         recipe_id: recipeId ? Number(recipeId) : null,
//         custom_meal: customMeal || null,
//       });

//       if (newPlan) {
//         await loadPlans(); // backendan notiqilishsiz sinxron
//         setDialogOpen(false);
//         setRecipeId("");
//         setCustomMeal("");
//         setTime(addType.defaultTime);
//       }
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const handleDelete = async (id: number) => {
//     const ok = await deleteMealPlan(id);
//     if (ok) {
//       // qayta yuklab, sanalarni barqaror holatda saqlaymiz
//       await loadPlans();
//     }
//   };

//   return (
//     <div className="min-h-screen bg-white">
//       <Navbar />
//       <div className="container px-4 pb-32 pt-8 md:py-8">
//         <div className="mb-10 text-center">
//           <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">
//             {t.planner.title}
//           </h1>
//           <div className="flex items-center justify-center gap-2 text-muted-foreground">
//             <Clock className="h-4 w-4" />
//             <p>{format(new Date(), "p")} - {t.planner.subtitle}</p>
//           </div>
//         </div>

//         <div className="space-y-6 px-0 sm:px-4">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             {/* Calendar */}
//             <div className="col-span-1">
//               <div className="rounded-lg text-card-foreground shadow-sm border border-gray-200 bg-white">
//                 <div className="flex flex-col space-y-1.5 p-6 pb-2">
//                   <h3 className="font-semibold tracking-tight text-lg sm:text-xl text-center md:text-left">
//                     {t.planner.selectDate}
//                   </h3>
//                 </div>
//                 <div className="flex justify-center items-center p-2 sm:p-4 h-full">
//                   <Calendar
//                     mode="single"
//                     selected={selectedDate}
//                     onSelect={(d) => d && setSelectedDate(d)}
//                     className="rdp p-3 rounded-md w-full max-w-[350px]"
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Meals list */}
//             <div className="space-y-4 col-span-1">
//               <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
//                 <h2 className="text-lg sm:text-xl font-serif font-bold flex-1 text-center sm:text-left">
//                   {`Meals for ${format(selectedDate, "EEEE, MMMM d, yyyy")}`}
//                 </h2>
//                 <div className="flex items-center justify-center sm:justify-start text-sm text-muted-foreground">
//                   <Clock className="h-4 w-4 mr-1" />
//                   {format(new Date(), "p")}
//                 </div>
//               </div>

//               {mealTypes.map((m) => {
//                 const items = dailyPlans.filter((p) => p.type === m.id);
//                 return (
//                   <div
//                     key={m.id}
//                     className="rounded-lg text-card-foreground shadow-sm cursor-pointer transition-colors border border-gray-200 bg-white hover:bg-gray-50"
//                   >
//                     <div className="flex flex-col space-y-1.5 p-6 py-2">
//                       <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
//                         <h3 className="font-semibold tracking-tight text-base capitalize">
//                           {t.mealTypes[m.id as keyof typeof t.mealTypes]}
//                         </h3>
//                         <div className="flex items-center gap-2">
//                           <span className="text-sm text-muted-foreground">{m.defaultTime}</span>
//                           <Button size="sm" variant="ghost">
//                             {t.planner.edit}
//                           </Button>
//                         </div>
//                       </div>
//                     </div>

//                     <div className="p-6 py-2">
//                       {items.length > 0 ? (
//                         <ul className="space-y-1 mb-2">
//                           {items.map((p) => (
//                             <li key={p.id} className="flex justify-between items-center">
//                               <span>
//                                 {(p?.recipe?.name) ?? p.custom_meal ?? (p.recipe_id ? `Recipe #${p.recipe_id}` : "—")}{" "}
//                                 - {p.time}
//                               </span>
//                               <Button size="sm" variant="ghost" onClick={() => handleDelete(p.id)}>
//                                 {t.planner.delete}
//                               </Button>
//                             </li>
//                           ))}
//                         </ul>
//                       ) : null}

//                       {/* Add dialog */}
//                       <Dialog
//                         open={dialogOpen && addType.id === m.id}
//                         onOpenChange={(open) => {
//                           setDialogOpen(open);
//                           if (!open) {
//                             setRecipeId("");
//                             setCustomMeal("");
//                             setTime(addType.defaultTime);
//                           }
//                         }}
//                       >
//                         <DialogTrigger asChild>
//                           <button
//                             className="text-sm"
//                             onClick={() => {
//                               setAddType(m);
//                               setTime(m.defaultTime);
//                               setDialogOpen(true); // ochilish kafolatli
//                             }}
//                           >
//                             {t.planner.addMeal}
//                           </button>
//                         </DialogTrigger>

//                         <DialogContent className="space-y-4">
//                           <DialogHeader>
//                             <DialogTitle>
//                               {t.mealTypes[m.id as keyof typeof t.mealTypes]}
//                             </DialogTitle>
//                           </DialogHeader>

//                           <div className="space-y-3">
//                             <div className="space-y-2">
//                               <label htmlFor="recipe-id" className="text-sm font-medium">
//                                 {t.planner.selectRecipe}
//                               </label>
//                               <Select value={recipeId} onValueChange={setRecipeId}>
//                                 <SelectTrigger id="recipe-id">
//                                   <SelectValue placeholder="Select" />
//                                 </SelectTrigger>
//                                 <SelectContent>
//                                   {recipes.map((r) => (
//                                     <SelectItem key={r.id} value={String(r.id)}>
//                                       {r.name}
//                                     </SelectItem>
//                                   ))}
//                                 </SelectContent>
//                               </Select>
//                             </div>

//                             <div className="space-y-2">
//                               <label htmlFor="custom-meal" className="text-sm font-medium">
//                                 {t.planner.customMeal}
//                               </label>
//                               <Input
//                                 id="custom-meal"
//                                 placeholder={t.planner.customPlaceholder}
//                                 value={customMeal}
//                                 onChange={(e) => setCustomMeal(e.target.value)}
//                               />
//                             </div>

//                             <div className="space-y-2">
//                               <label htmlFor="meal-time" className="text-sm font-medium">
//                                 {t.planner.setTime}
//                               </label>
//                               <Input
//                                 id="meal-time"
//                                 type="time"
//                                 value={time}
//                                 onChange={(e) => setTime(e.target.value)}
//                               />
//                             </div>
//                           </div>

//                           <DialogFooter className="flex flex-col sm:flex-row gap-2">
//                             <Button onClick={handleCreate} disabled={isSaving} className="w-full sm:w-auto">
//                               {isSaving ? t.planner.saving : t.planner.save}
//                             </Button>
//                             <Button
//                               type="button"
//                               variant="outline"
//                               className="w-full sm:w-auto"
//                               onClick={() => setDialogOpen(false)}
//                             >
//                               {t.planner.cancel}
//                             </Button>
//                           </DialogFooter>
//                         </DialogContent>
//                       </Dialog>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </div>
//       <MobileBottomNavbar />
//     </div>
//   );
// };

// const WrappedMealPlannerPage = () => (
//   <LanguageProvider>
//     <MealPlannerPage />
//   </LanguageProvider>
// );

// export default WrappedMealPlannerPage;

///////////////////////////////////////////////////////////////////////////////////////////////////////////////

// import { useEffect, useMemo, useState } from "react";
// import { useLocation } from "react-router-dom";
// import { format, parseISO, isValid as isValidDate } from "date-fns";

// import Navbar from "@/components/Navbar";
// import MobileBottomNavbar from "@/components/MobileBottomNavbar";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogFooter,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Calendar } from "@/components/ui/calendar";
// import { Clock } from "lucide-react";

// import {
//   fetchMealPlans,
//   createMealPlan,
//   deleteMealPlan,
//   MealPlanItem,
// } from "@/data/mealPlans";
// import { fetchRecipeCards } from "@/data/recipeCards";
// import { useTranslation } from "@/contexts/TranslationContext";

// import { useToast } from "@/hooks/use-toast";

// /** UI-da ko‘rinadigan default vaqtlar */
// const MEAL_TYPES = [
//   { id: "breakfast", defaultTime: "07:30" },
//   { id: "lunch", defaultTime: "12:30" },
//   { id: "dinner", defaultTime: "19:00" },
// ] as const;
// type MealTypeId = typeof MEAL_TYPES[number]["id"];

// const MealPlannerPage = () => {
//   const { t, language } = useTranslation();
//   const location = useLocation();
//   const { toast } = useToast();

//   const [plans, setPlans] = useState<MealPlanItem[]>([]);
//   const [selectedDate, setSelectedDate] = useState<Date>(new Date());
//   const [addType, setAddType] = useState<(typeof MEAL_TYPES)[number]>(
//     MEAL_TYPES[0]
//   );
//   const [time, setTime] = useState(addType.defaultTime);
//   const [recipeId, setRecipeId] = useState("");
//   const [recipes, setRecipes] = useState<{ id: number; name: string }[]>([]);
//   const [customMeal, setCustomMeal] = useState("");
//   const [dialogOpen, setDialogOpen] = useState(false);
//   const [isSaving, setIsSaving] = useState(false);

//   // URL dan ?date=YYYY-MM-DD ni o‘qib olish
//   useEffect(() => {
//     const sp = new URLSearchParams(location.search);
//     const d = sp.get("date");
//     if (d) {
//       const parsed = new Date(d);
//       if (!isNaN(parsed.getTime())) setSelectedDate(parsed);
//     }
//   }, [location.search]);

//   const dateKey = (date: Date) => format(date, "yyyy-MM-dd");

//   const dailyPlans = useMemo(
//     () => plans.filter((p) => p.date === dateKey(selectedDate)),
//     [plans, selectedDate]
//   );

//   // Rejalarni va retseptlar ro‘yxatini olish
//   useEffect(() => {
//     (async () => {
//       const [plansData, recipeCards] = await Promise.all([
//         fetchMealPlans(),
//         fetchRecipeCards(),
//       ]);
//       setPlans(plansData);
//       setRecipes(
//         recipeCards.map((r) => ({
//           id: r.id,
//           name: r.name,
//         }))
//       );
//     })();
//   }, []);

//   // Mahalliy (page) label — 3 ta ovqat nomi
//   const mealTypeLabel = (id: MealTypeId) => {
//     if (language === "uz") {
//       return id === "breakfast"
//         ? "Nonushta"
//         : id === "lunch"
//         ? "Tushlik"
//         : "Kechki ovqat";
//     }
//     if (language === "ru") {
//       return id === "breakfast"
//         ? "Завтрак"
//         : id === "lunch"
//         ? "Обед"
//         : "Ужин";
//     }
//     // en
//     return id === "breakfast" ? "Breakfast" : id === "lunch" ? "Lunch" : "Dinner";
//   };

//   // const handleCreate = async () => {
//   //   if (isSaving) return;

//   //   // Hech bo‘lmasa recipe yoki custom_meal bo‘lsin
//   //   if (!recipeId && !customMeal.trim()) {
//   //     toast({ variant: "destructive", title: "Xatolik", description: "Retsept tanlang yoki maxsus taom kiriting." });
//   //     return;
//   //   }

//   //   setIsSaving(true);
//   //   const newPlan = await createMealPlan({
//   //     date: dateKey(selectedDate),
//   //     type: addType.id,
//   //     time,
//   //     recipe_id: recipeId ? Number(recipeId) : null,
//   //     custom_meal: customMeal || null,
//   //   });
//   //   setIsSaving(false);

//   //   if (!newPlan) {
//   //     toast({
//   //       variant: "destructive",
//   //       title: "Saqlanmadi",
//   //       description: "Server maydonlarni qabul qilmadi. Iltimos, sanani va vaqtni tekshiring.",
//   //     });
//   //     return;
//   //   }

//   //   const loadPlans = async () => {
//   //     const newPlans = await fetchMealPlans();
//   //     setPlans(newPlans);
//   //   };

//   //   await loadPlans();
//   //   setDialogOpen(false);
//   //   setRecipeId("");
//   //   setCustomMeal("");
//   //   setTime(addType.defaultTime);

//   //   toast({ title: "Reja saqlandi" });
//   // };
  
//   const handleCreate = async () => {
//     if (isSaving) return;
//     if (!recipeId && !customMeal.trim()) return;

//     setIsSaving(true);
//     const newPlan = await createMealPlan({
//       date: dateKey(selectedDate),
//       type: addType.id,      // "breakfast" | "lunch" | "dinner"
//       time,                  // "HH:mm"
//       recipe_id: recipeId ? Number(recipeId) : null,
//       custom_meal: customMeal || null,
//     });
//     setIsSaving(false);

//     if (newPlan) {
//       // UI'ga darhol qo‘shamiz — normalize qilingan type bilan
//       setPlans((prev) => [...prev, newPlan]);
//       setDialogOpen(false);
//       setRecipeId("");
//       setCustomMeal("");
//       setTime(addType.defaultTime);
//     }
//   };

//   const handleDelete = async (id: number) => {
//     const ok = await deleteMealPlan(id);
//     if (ok) setPlans((prev) => prev.filter((p) => p.id !== id));
//   };

//   return (
//     <div className="min-h-screen bg-white">
//       <Navbar />
//       <div className="container px-4 pb-32 pt-8 md:py-8">
//         <div className="mb-10 text-center">
//           <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">
//             {t("planner.title")}
//           </h1>
//           <div className="flex items-center justify-center gap-2 text-muted-foreground">
//             <Clock className="h-4 w-4" />
//             <p>
//               {format(new Date(), "p")} - {t("planner.subtitle")}
//             </p>
//           </div>
//         </div>

//         <div className="space-y-6 px-0 sm:px-4">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             {/* Chap — kalendar */}
//             <div className="col-span-1">
//               <div className="rounded-lg text-card-foreground shadow-sm border border-gray-200 bg-white">
//                 <div className="flex flex-col space-y-1.5 p-6 pb-2">
//                   <h3 className="font-semibold tracking-tight text-lg sm:text-xl text-center md:text-left">
//                     {t("planner.selectDate")}
//                   </h3>
//                 </div>
//                 <div className="flex justify-center items-center p-2 sm:p-4 h-full">
//                   <Calendar
//                     mode="single"
//                     selected={selectedDate}
//                     onSelect={(d) => d && setSelectedDate(d)}
//                     className="rdp p-3 rounded-md w-full max-w-[350px]"
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* O‘ng — kunlik reja bloklari */}
//             <div className="space-y-4 col-span-1">
//               <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
//                 {/* <h2 className="text-lg sm:text-xl font-serif font-bold flex-1 text-center sm:text-left">
//                   {`Meals for ${format(selectedDate, "EEEE, MMMM d, yyyy")}`}
//                 </h2> */}
//                 <h2 className="text-lg sm:text-xl font-serif font-bold flex-1 text-center sm:text-left">
//                   {t("planner.mealsFor", { date: format(selectedDate, "EEEE, MMMM d, yyyy") })}
//                 </h2>
//                 <div className="flex items-center justify-center sm:justify-start text-sm text-muted-foreground">
//                   <Clock className="h-4 w-4 mr-1" />
//                   {format(new Date(), "p")}
//                 </div>
//               </div>

//               {MEAL_TYPES.map((m) => {
//                 const items = dailyPlans.filter((p) => p.type === m.id);
//                 return (
//                   <div key={m.id}
//                     className="rounded-lg text-card-foreground shadow-sm cursor-pointer transition-colors border border-gray-200 bg-white hover:bg-gray-50"
//                     >
//                     <div className="flex flex-col space-y-1.5 p-6 py-2">
//                       <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
//                         <h3 className="font-semibold tracking-tight text-base capitalize">
//                           {t(`meal.${m.id}`)}
//                         </h3>
//                         <div className="flex items-center gap-2">
//                           <span className="text-sm text-muted-foreground">
//                             {m.defaultTime}
//                           </span>
//                           <Button size="sm" variant="ghost">
//                             {t("common.edit")}
//                           </Button>
//                         </div>
//                       </div>
//                     </div>

//                     <div className="p-6 py-2">
//                       {items.length > 0 ? (
//                         <ul className="space-y-1 mb-2">
//                           {items.map((p) => (
//                             <li key={p.id} className="flex justify-between items-center">
//                               <span>
//                                 {p.recipe ? p.recipe.name : p.custom_meal} — {p.time}
//                               </span>
//                               <Button
//                                 size="sm"
//                                 variant="ghost"
//                                 onClick={() => handleDelete(p.id)}
//                               >
//                                 {t("planner.delete")}
//                               </Button>
//                             </li>
//                           ))}
//                         </ul>
//                       ) : null}

//                       {/* Add Meal dialog */}
//                       <Dialog
//                         open={dialogOpen && addType.id === m.id}
//                         onOpenChange={(open) => {
//                           setDialogOpen(open);
//                           if (!open) {
//                             setRecipeId("");
//                             setCustomMeal("");
//                             setTime(m.defaultTime);
//                           }
//                         }}
//                       >
//                         <DialogTrigger asChild>
//                           <button
//                             className="text-sm"
//                             onClick={() => {
//                               setAddType(m);
//                               setTime(m.defaultTime);
//                               setDialogOpen(true); // <-- qo‘shildi
//                             }}
//                           >
//                             {t("planner.addMeal")}
//                           </button>
//                         </DialogTrigger>


//                         <DialogContent className="space-y-4">
//                           <DialogHeader>
//                             <DialogTitle>{mealTypeLabel(m.id)}</DialogTitle>
//                           </DialogHeader>

//                           <div className="space-y-3">
//                             {/* Select recipe */}
//                             <div className="space-y-2">
//                               <label htmlFor="recipe-id" className="text-sm font-medium">
//                                 {t("planner.selectRecipe")}
//                               </label>
//                               <Select value={recipeId} onValueChange={setRecipeId}>
//                                 <SelectTrigger id="recipe-id">
//                                   <SelectValue placeholder="Select" />
//                                 </SelectTrigger>
//                                 <SelectContent>
//                                   {recipes.map((r) => (
//                                     <SelectItem key={r.id} value={String(r.id)}>
//                                       {r.name}
//                                     </SelectItem>
//                                   ))}
//                                 </SelectContent>
//                               </Select>
//                             </div>

//                             {/* Custom meal */}
//                             <div className="space-y-2">
//                               <label htmlFor="custom-meal" className="text-sm font-medium">
//                                 {t("planner.customMeal")}
//                               </label>
//                               <Input
//                                 id="custom-meal"
//                                 placeholder={t("planner.customPlaceholder")}
//                                 value={customMeal}
//                                 onChange={(e) => setCustomMeal(e.target.value)}
//                               />
//                             </div>

//                             {/* Time */}
//                             <div className="space-y-2">
//                               <label htmlFor="meal-time" className="text-sm font-medium">
//                                 {t("planner.setTime")}
//                               </label>
//                               <Input
//                                 id="meal-time"
//                                 type="time"
//                                 value={time}
//                                 onChange={(e) => setTime(e.target.value)}
//                               />
//                             </div>
//                           </div>

//                           <DialogFooter className="flex flex-col sm:flex-row gap-2">
//                             <Button
//                               onClick={handleCreate}
//                               disabled={isSaving}
//                               className="w-full sm:w-auto"
//                             >
//                               {isSaving ? t("planner.saving") : t("planner.save")}
//                             </Button>
//                             <Button
//                               type="button"
//                               variant="outline"
//                               className="w-full sm:w-auto"
//                               onClick={() => setDialogOpen(false)}
//                             >
//                               {t("planner.cancel")}
//                             </Button>
//                           </DialogFooter>
//                         </DialogContent>
//                       </Dialog>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </div>

//       <MobileBottomNavbar />
//     </div>
//   );
// };

// export default MealPlannerPage;

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////

import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { format } from "date-fns";

import Navbar from "@/components/Navbar";
import MobileBottomNavbar from "@/components/MobileBottomNavbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import { Clock } from "lucide-react";

import {
  fetchMealPlans,
  createMealPlan,
  deleteMealPlan,
  MealPlanItem,
} from "@/data/mealPlans";
import { fetchRecipeCards } from "@/data/recipeCards";
import { useTranslation } from "@/contexts/TranslationContext";
import { useToast } from "@/hooks/use-toast";
import { ru as ruLocale, enUS, uz } from "date-fns/locale";

const MEAL_TYPES = [
  { id: "breakfast", defaultTime: "07:30" },
  { id: "lunch", defaultTime: "12:30" },
  { id: "dinner", defaultTime: "19:00" },
] as const;
type MealTypeId = typeof MEAL_TYPES[number]["id"];

const MealPlannerPage = () => {
  const { t, language } = useTranslation();
  const location = useLocation();
  const { toast } = useToast();

  const [plans, setPlans] = useState<MealPlanItem[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [addType, setAddType] = useState<(typeof MEAL_TYPES)[number]>(
    MEAL_TYPES[0]
  );
  const [time, setTime] = useState(addType.defaultTime);
  const [recipeId, setRecipeId] = useState("");
  const [recipes, setRecipes] = useState<{ id: number; name: string }[]>([]);
  const [customMeal, setCustomMeal] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const sp = new URLSearchParams(location.search);
    const d = sp.get("date");
    if (d) {
      const parsed = new Date(d);
      if (!isNaN(parsed.getTime())) setSelectedDate(parsed);
    }
  }, [location.search]);

  const dateKey = (date: Date) => format(date, "yyyy-MM-dd");

  const dailyPlans = useMemo(
    () => plans.filter((p) => p.date === dateKey(selectedDate)),
    [plans, selectedDate]
  );

  useEffect(() => {
    (async () => {
      const [plansData, recipeCards] = await Promise.all([
        fetchMealPlans(),
        fetchRecipeCards(),
      ]);
      setPlans(plansData);
      setRecipes(
        recipeCards.map((r) => ({
          id: r.id,
          name: r.name,
        }))
      );
    })();
  }, []);

  const mealTypeLabel = (id: MealTypeId) => {
    if (language === "uz") {
      return id === "breakfast"
        ? "Nonushta"
        : id === "lunch"
        ? "Tushlik"
        : "Kechki ovqat";
    }
    if (language === "ru") {
      return id === "breakfast"
        ? "Завтрак"
        : id === "lunch"
        ? "Обед"
        : "Ужин";
    }
    return id === "breakfast" ? "Breakfast" : id === "lunch" ? "Lunch" : "Dinner";
  };

  const handleCreate = async () => {
    if (isSaving) return;
    if (!recipeId && !customMeal.trim()) return;

    setIsSaving(true);

    const newPlan = await createMealPlan({
      date: dateKey(selectedDate),
      type: addType.id,
      time, // ✅ foydalanuvchi kiritgan vaqt to‘g‘ridan-to‘g‘ri yuboriladi
      recipe_id: recipeId ? Number(recipeId) : null,
      custom_meal: customMeal || null,
    });

    setIsSaving(false);

    if (newPlan) {
      setPlans((prev) => [...prev, newPlan]);
      setDialogOpen(false);
      setRecipeId("");
      setCustomMeal("");
      setTime(addType.defaultTime);
      toast({ title: "✅ Reja saqlandi" });
    } else {
      toast({
        variant: "destructive",
        title: "❌ Xatolik",
        description: "Reja saqlanmadi. Vaqt formatini tekshiring.",
      });
    }
  };

  const handleDelete = async (id: number) => {
    const ok = await deleteMealPlan(id);
    if (ok) setPlans((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="container px-4 pb-32 pt-8 md:py-8">
        <div className="mb-10 text-center">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">
            {t("planner.title")}
          </h1>
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <p>
              {format(new Date(), "p")} - {t("planner.subtitle")}
            </p>
          </div>
        </div>

        <div className="space-y-6 px-0 sm:px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Chap — kalendar */}
            <div className="col-span-1">
              <div className="rounded-lg text-card-foreground shadow-sm border border-gray-200 bg-white">
                <div className="flex flex-col space-y-1.5 p-6 pb-2">
                  <h3 className="font-semibold tracking-tight text-lg sm:text-xl text-center md:text-left">
                    {t("planner.selectDate")}
                  </h3>
                </div>
                <div className="flex justify-center items-center p-2 sm:p-4 h-full">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={(d) => d && setSelectedDate(d)}
                    className="rdp p-3 rounded-md w-full max-w-[350px]"
                  />
                </div>
              </div>
            </div>

            {/* O‘ng — kunlik reja */}
            <div className="space-y-4 col-span-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <h2 className="text-lg sm:text-xl font-serif font-bold flex-1 text-center sm:text-left">
                  {/* {t("planner.mealsFor", { date: format(selectedDate, "EEEE, MMMM d, yyyy") })} */}
                  {t("planner.mealsFor", {
                    date: format(selectedDate, "EEEE, d MMMM yyyy", {
                      locale: language === "ru" ? ruLocale : language === "uz" ? uz : enUS,
                    }),
                  })}
                </h2>
                <div className="flex items-center justify-center sm:justify-start text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 mr-1" />
                  {format(new Date(), "p")}
                </div>
              </div>

              {MEAL_TYPES.map((m) => {
                const items = dailyPlans.filter((p) => p.type === m.id);
                return (
                  <div
                    key={m.id}
                    className="rounded-lg text-card-foreground shadow-sm cursor-pointer transition-colors border border-gray-200 bg-white hover:bg-gray-50"
                  >
                    <div className="flex flex-col space-y-1.5 p-6 py-2">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                        <h3 className="font-semibold tracking-tight text-base capitalize">
                          {t(`meal.${m.id}`)}
                        </h3>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">
                            {m.defaultTime}
                          </span>
                          <Button size="sm" variant="ghost">
                            {t("common.edit")}
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 py-2">
                      {items.length > 0 ? (
                        <ul className="space-y-1 mb-2">
                          {items.map((p) => (
                            <li key={p.id} className="flex justify-between items-center">
                              <span>
                                {p.recipe ? p.recipe.name : p.custom_meal} — {p.time}
                              </span>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleDelete(p.id)}
                              >
                                {t("planner.delete")}
                              </Button>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      {/* Add Meal dialog */}
                      <Dialog
                        open={dialogOpen && addType.id === m.id}
                        onOpenChange={(open) => {
                          setDialogOpen(open);
                          if (!open) {
                            setRecipeId("");
                            setCustomMeal("");
                            setTime(m.defaultTime);
                          }
                        }}
                      >
                        <DialogTrigger asChild>
                          <button
                            className="text-sm"
                            onClick={() => {
                              setAddType(m);
                              setTime(m.defaultTime);
                              setDialogOpen(true);
                            }}
                          >
                            {t("planner.addMeal")}
                          </button>
                        </DialogTrigger>

                        <DialogContent className="space-y-4">
                          <DialogHeader>
                            <DialogTitle>{mealTypeLabel(m.id)}</DialogTitle>
                          </DialogHeader>

                          <div className="space-y-3">
                            {/* Select recipe */}
                            <div className="space-y-2">
                              <label htmlFor="recipe-id" className="text-sm font-medium">
                                {t("planner.selectRecipe")}
                              </label>
                              <Select value={recipeId} onValueChange={setRecipeId}>
                                <SelectTrigger id="recipe-id">
                                  <SelectValue placeholder="Select" />
                                </SelectTrigger>
                                <SelectContent>
                                  {recipes.map((r) => (
                                    <SelectItem key={r.id} value={String(r.id)}>
                                      {r.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>

                            {/* Custom meal */}
                            <div className="space-y-2">
                              <label htmlFor="custom-meal" className="text-sm font-medium">
                                {t("planner.customMeal")}
                              </label>
                              <Input
                                id="custom-meal"
                                placeholder={t("planner.customPlaceholder")}
                                value={customMeal}
                                onChange={(e) => setCustomMeal(e.target.value)}
                              />
                            </div>

                            {/* Time */}
                            <div className="space-y-2">
                              <label htmlFor="meal-time" className="text-sm font-medium">
                                {t("planner.setTime")}
                              </label>
                              <Input
                                id="meal-time"
                                type="time"
                                value={time}
                                onChange={(e) => setTime(e.target.value)}
                              />
                            </div>
                          </div>

                          <DialogFooter className="flex flex-col sm:flex-row gap-2">
                            <Button
                              onClick={handleCreate}
                              disabled={isSaving}
                              className="w-full sm:w-auto"
                            >
                              {isSaving ? t("planner.saving") : t("planner.save")}
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              className="w-full sm:w-auto"
                              onClick={() => setDialogOpen(false)}
                            >
                              {t("planner.cancel")}
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <MobileBottomNavbar />
    </div>
  );
};

export default MealPlannerPage;
