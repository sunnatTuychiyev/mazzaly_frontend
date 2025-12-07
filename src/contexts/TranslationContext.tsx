// import React, {
//   createContext,
//   useContext,
//   useState,
//   useEffect,
//   ReactNode,
// } from "react";
// import Cookies from "js-cookie";

// type Language = "en" | "uz" | "ru";

// interface TranslationContextType {
//   language: Language;
//   setLanguage: (lang: Language) => void;
//   // t funksiyasi endi ikkinchi, ixtiyoriy, argumentni ham qabul qiladi
//   t: (key: string, placeholders?: { [key: string]: string | number }) => string;
// }

// const TranslationContext = createContext<TranslationContextType | undefined>(
//   undefined
// );
// const translations = {
//   en: {
//     //Loading
//     "recipe.loading": "Loading...",

//     // Navigation
//     "nav.selectLanguage": "Select Language",
//     "nav.profile": "Profile",
//     "nav.home": "Home",
//     "nav.language": "Language",
//     "nav.nutritionExperts": "Experts",
//     "nav.shoppingList": "List",
//     "nav.mealPlanner": "Planner",
//     "nav.recipes": "Recipes",
//     "nav.login": "Login",
//     "nav.logout": "Logout",
//     "nav.cancel": "Cancel",
//     "nav.confirmLogout": "Are you sure you want to log out?",

//     //PlanDetail
//     "payment.methods": "Payment Methods",
//     payment: "Payment",
//     "card number": "Card Number",
//     name: "Name",
//     "payment.instructions": "Payment Instructions",
//     "Transfer 49,000 soums using one of the above payment methods":
//       "Transfer 49,000 soums using one of the above payment methods",
//     "Take a screenshot of the payment confirmation":
//       "Take a screenshot of the payment confirmation",
//     "Skrinshot Telegram: @mazzaly_support ga yuboring":
//       "Send the screenshot to Telegram: @mazzaly_support",
//     "1 hour within your order confirmation":
//       "Your order will be confirmed within 1 hour",
//     "Send Payment to Telegram": "Send Payment to Telegram",
//     Back: "Back",

//     // Homepage
//     "home.filter": "Filter",
//     "home.subtitle":
//       "Discover delicious recipes from various cuisines and plan your meals with ease.",
//     "home.searchPlaceholder": "Search recipes",
//     "home.searchButton": "Search",
//     "home.advancedSearch": "Advanced ingredients search →",
//     "home.categories": "Categories",
//     "home.all": "All",
//     "home.noRecipes": "No recipes found",
//     "home.noRecipesDesc":
//       "Try adjusting your search, ingredients, or browse all recipes.",
//     "home.healthyRecipes":
//       "Showing all healthy recipes with nutritional information.",

//     // Recipe
//     "recipe.back": "Back",
//     "recipe.healthy": "Healthy Recipe",
//     "recipe.nutrition": "Nutritional Information (per serving)",
//     "recipe.calories": "Calories",
//     "recipe.protein": "Protein",
//     "recipe.fats": "Fats",
//     "recipe.carbs": "Carbs",
//     "recipe.similar": "Find Recipes with Similar Ingredients",
//     "recipe.notFound": "Recipe not found",
//     "recipe.notFoundDesc":
//       "The recipe you're looking for doesn't exist or has been removed.",
//     "recipe.backToCollection": "Back to Recipe Collection",
//     "recipe.prepTime": "Prep Time",
//     "recipe.cookTime": "Cook Time",
//     "recipe.servings": "Servings",
//     "recipe.addToShoppingList": "Add to Shopping List",
//     "recipe.addToMealPlan": "Add to Meal Plan",
//     "recipe.ingredients": "Ingredients",
//     "recipe.instructions": "Instructions",
//     "recipe.ingredientsAddedToShoppingList":
//       "Ingredients added to shopping list",

//     // Shopping List
//     "profile.recommended": "Recommended",
//     "profile.choosePlan": "Choose a plan",
//     "profile.currentSubscription": "Current Subscription",
//     "profile.plan": "Plan",
//     "profile.expiresOn": "Expires on",
//     "profile.description": "Description",
//     "profile.invalidSubscription":
//       "You do not have a valid subscription. Please purchase a subscription.",
//     "plan.170 recipes": "170 recipes",
//     "plan.AI chat consultant": "AI chat",
//     "plan.buttonText": "Update",
//     "plan.period": "month",
//     "plan.30 healthy recipes": "Healty recipes",
//     "plan.Ingredient search": "Ingredient search",
//     "plan.50 premium recipes": "50 premium recipes",
//     "plan.Shopping list": "Shopping list",
//     "plan.Meal plan": "Meal plan",
//     "plan.week": "All plans include a 7-day free trial. Cancel anytime.",
//     "shopping.title": "Shopping List",
//     "shopping.subtitle": "Keep track of ingredients you need to buy",
//     "shopping.addItem": "Add new item...",
//     "shopping.add": "Add",
//     "shopping.clearChecked": "Clear Checked",
//     "shopping.clearAll": "Clear All",
//     "shopping.empty": "Your shopping list is empty",
//     "shopping.emptyInputError": "Please enter the product name",
//     "shopping.itemAdded": "Item added to shopping list",
//     "shopping.itemRemoved": "Item removed from shopping list",
//     "shopping.checkedCleared": "Checked items cleared",
//     "shopping.allCleared": "All items cleared",

//     // Meal Planner
//     "planner.title": "Meal Planner",
//     "planner.subtitle":
//       "Plan your meals for the week and create shopping lists",
//     "planner.selectDate": "Select Date",
//     "planner.addMeal": "Add meal",
//     "planner.selectRecipe": "Select Recipe",
//     "planner.edit": "Edit",
//     "planner.delete": "Delete",
//     "planner.setTime": "Set Time",
//     "planner.whichMeal": "Which meal?",
//     "planner.date": "Date",
//     "planner.time": "What time?",
//     "planner.recipe": "Recipe",
//     "planner.customMeal": "Custom Meal",
//     "planner.recipeId": "Recipe ID",
//     "planner.customPlaceholder": "Enter meal description",
//     "planner.save": "Save",
//     "planner.saving": "Saving...",
//     "planner.cancel": "Cancel",

//     // Nutrition Experts
//     "experts.title": "Get Your Personalized Nutrition Plan",
//     "experts.subtitle":
//       "Connect with certified nutrition experts who will create a customized plan tailored to your goals, lifestyle, and dietary preferences.",
//     "experts.expertGuidance": "Expert Guidance",
//     "experts.expertGuidanceDesc":
//       "Work with certified nutritionists and dietitians",
//     "experts.personalizedPlans": "Personalized Plans",
//     "experts.personalizedPlansDesc":
//       "Get meal plans designed specifically for your goals",
//     "experts.ongoingSupport": "Ongoing Support",
//     "experts.ongoingSupportDesc":
//       "Receive continuous guidance and plan adjustments",
//     "experts.meetExperts": "Meet Our Nutrition Experts",
//     "experts.viewProfile": "View Profile",
//     "experts.requestConsultation": "Request Consultation",
//     "experts.readyToStart": "Ready to Start Your Journey?",
//     "experts.readyToStartDesc":
//       "Take the first step towards a healthier lifestyle with expert guidance.",
//     "experts.viewDashboard": "View My Dashboard",
//     "experts.experience": "Experience",

//     // Common
//     "common.healthy": "Healthy",
//     "common.min": "min",
//     "common.kcal": "kcal",
//     "common.g": "g",
//     "common.premium": "Premium",
//     "common.standard": "Standard",

//     // Recipe Card
//     "recipeCard.accessDenied": "Access Denied",
//     "recipeCard.accessDeniedDesc":
//       "This feature is for {{plan}} subscribers only. Please subscribe to view.",
//   },
//   uz: {
//     //Loading
//     "recipe.loading": "Yuklanmoqda...",

//     // Navigation
//     "nav.selectLanguage": "Til Tanlash",
//     "nav.profile": "Profil",
//     "nav.home": "Bosh Sahifa",
//     "nav.language": "Til",
//     "nav.recipes": "Retseptlar",
//     "nav.nutritionExperts": "Mutaxassislari",
//     "nav.shoppingList": "Ro'yxat",
//     "nav.mealPlanner": "Reja",
//     "nav.login": "Kirish",
//     "nav.logout": "Chiqish",
//     "nav.cancel": "Bekor qilish",
//     "nav.confirmLogout": "Chiqishni tasdiqlaysizmi?",

//     //PlanDetail
//     "payment.methods": "To'lov usullari",
//     payment: "To'lov",
//     "card number": "Karta raqami",
//     name: "Ism",
//     "payment.instructions": "To'lov ko'rsatmalari",
//     "Transfer 49,000 soums using one of the above payment methods":
//       "Yuqoridagi to'lov usullaridan birini ishlatib 49,000 so'm o'tkazing",
//     "Take a screenshot of the payment confirmation":
//       "To'lov tasdiqlanishi skrinshot qiling",
//     "Skrinshot Telegram: @mazzaly_support ga yuboring":
//       "Skrinshot Telegram: @mazzaly_support ga yuboring",
//     "1 hour within your order confirmation":
//       "Buyurtmangiz 1 soat ichida tasdiqlanadi",
//     "Send Payment to Telegram": "Telegramga to'lov yuborish",
//     Back: "Orqaga",

//     // Homepage
//     "home.filter": "Filter",
//     "home.subtitle":
//       "Turli milliy oshxonalar retseptlarini kashf eting va ovqat rejalaringizni oson tuzing.",
//     "home.searchPlaceholder": "Retseptlarni qidirish",
//     "home.searchButton": "Qidirish",
//     "home.advancedSearch": "Kengaytirilgan ingredientlar qidiruvi →",
//     "home.categories": "Kategoriyalar",
//     "home.all": "Barchasi",
//     "home.noRecipes": "Retseptlar topilmadi",
//     "home.noRecipesDesc":
//       "Qidiruv, ingredientlar yoki barcha retseptlarni ko'rishni sozlashga harakat qiling.",
//     "home.healthyRecipes":
//       "Ozuqaviy ma'lumotlari bilan barcha sog'lom retseptlar ko'rsatilmoqda.",

//     // Recipe
//     "recipe.back": "Orqaga",
//     "recipe.healthy": "Sog'lom Retsept",
//     "recipe.nutrition": "Ozuqaviy Ma'lumot (bir porsiya uchun)",
//     "recipe.calories": "Kaloriya",
//     "recipe.protein": "Oqsil",
//     "recipe.fats": "Yog'lar",
//     "recipe.carbs": "Uglevod",
//     "recipe.similar": "O'xshash Ingredientlar bilan Retseptlarni Topish",
//     "recipe.notFound": "Retsept topilmadi",
//     "recipe.notFoundDesc":
//       "Siz qidirayotgan retsept mavjud emas yoki o'chirilgan.",
//     "recipe.backToCollection": "Retseptlar To'plamiga Qaytish",
//     "recipe.prepTime": "Tayyorlash vaqti",
//     "recipe.cookTime": "Pishirish vaqti",
//     "recipe.servings": "Porsiya",
//     "recipe.addToShoppingList": "Xarid ro'yxatiga qo'shish",
//     "recipe.addToMealPlan": "Ovqat rejasiga qo'shish",
//     "recipe.ingredients": "Masalliqlar",
//     "recipe.instructions": "Ko'rsatmalar",
//     "recipe.ingredientsAddedToShoppingList":
//       "Ingredientlar xarid ro'yxatiga qo'shildi",

//     // Shopping List
//     "profile.recommended": "Tafsiya etilgan",
//     "plan.week":
//       "Barcha rejalar 7 kunlik bepul sinov muddatini oz ichiga oladi. Istalgan vaqtda bekor qiling.",
//     "profile.choosePlan": "Rejani tanlang",
//     "profile.description": "Tavsifi",
//     "profile.invalidSubscription":
//       "Sizda amal qiluvchi obuna yo'q. Iltimos, obuna sotib oling.",
//     "plan.period": "oy",
//     "plan.170 recipes": "170ta retseptlar",
//     "plan.AI chat consultant": "Suniy Intellekt bilan chat",
//     "plan.30 healthy recipes": "Soglom retseptlar",
//     "plan.Ingredient search": "Masalliqlarni qidirish",
//     "plan.50 premium recipes": "50ta premium retseptlar",
//     "plan.Shopping list": "Xarid qilish royxati",
//     "plan.buttonText": "Yangilash",
//     "plan.Meal plan": "Ovqatlanish rejasi",
//     "shopping.title": "Xarid Ro'yxati",
//     "shopping.subtitle":
//       "Sotib olish kerak bo'lgan ingredientlarni kuzatib boring",
//     "shopping.addItem": "Yangi element qo'shish...",
//     "shopping.add": "Qo'shish",
//     "shopping.clearChecked": "Belgilanganlarni Tozalash",
//     "shopping.clearAll": "Hammasini Tozalash",
//     "shopping.empty": "Xarid ro'yxatingiz bo'sh",
//     "shopping.emptyInputError": "Iltimos, mahsulot nomini kiriting",
//     "shopping.itemAdded": "Mahsulot xaridlar ro‘yxatiga qo‘shildi",
//     "shopping.itemRemoved": "Mahsulot xaridlar ro‘yxatidan olib tashlandi",
//     "shopping.checkedCleared": "Belgilangan mahsulotlar o‘chirildi",
//     "shopping.allCleared": "Barcha mahsulotlar o‘chirildi",

//     // Meal Planner
//     "planner.title": "Ovqat Rejasi",
//     "planner.subtitle":
//       "Haftalik ovqatlarni rejalang va xarid ro'yxatlarini yarating",
//     "planner.selectDate": "Sanani Tanlang",
//     "planner.addMeal": "Taom qo'shish",
//     "planner.selectRecipe": "Retsept tanlang",
//     "planner.edit": "Tahrirlash",
//     "planner.delete": "O'chirish",
//     "planner.setTime": "Vaqtni Belgilang",
//     "planner.whichMeal": "Qaysi taom?",
//     "planner.date": "Sana",
//     "planner.time": "Vaqt",
//     "planner.recipe": "Retsept",
//     "planner.customMeal": "Maxsus Taom",
//     "planner.recipeId": "Retsept ID",
//     "planner.customPlaceholder": "Taom tavsifini kiriting",
//     "planner.save": "Saqlash",
//     "planner.saving": "Saqlanmoqda...",
//     "planner.cancel": "Bekor qilish",

//     // Nutrition Experts
//     "experts.title": "Shaxsiy Ovqatlanish Rejangizni Oling",
//     "experts.subtitle":
//       "Maqsadlaringiz, turmush tarzingiz va ovqatlanish afzalliklaringizga moslashtirilgan rejani yaratadigan tasdiqlangan ovqatlanish mutaxassislari bilan bog'laning.",
//     "experts.expertGuidance": "Mutaxassis Yo'l-yo'riqi",
//     "experts.expertGuidanceDesc":
//       "Tasdiqlangan ovqatlanish mutaxassislari va dietologlar bilan ishlash",
//     "experts.personalizedPlans": "Shaxsiy Rejalar",
//     "experts.personalizedPlansDesc":
//       "Maqsadlaringiz uchun maxsus ishlab chiqilgan ovqat rejalarini oling",
//     "experts.ongoingSupport": "Doimiy Qo'llab-quvvatlash",
//     "experts.ongoingSupportDesc":
//       "Doimiy yo'l-yo'riq va reja o'zgarishlarini oling",
//     "experts.meetExperts": "Ovqatlanish Mutaxassislarimiz bilan Tanishing",
//     "experts.viewProfile": "Profilni Ko'rish",
//     "experts.requestConsultation": "Maslahat So'rash",
//     "experts.readyToStart": "Sayohatingizni Boshlashga Tayyormisiz?",
//     "experts.readyToStartDesc":
//       "Mutaxassis yo'l-yo'riqi bilan sog'lom turmush tarziga birinchi qadamni qo'ying.",
//     "experts.viewDashboard": "Boshqaruv Panelimni Ko'rish",
//     "experts.experience": "Tajriba",

//     // Common
//     "common.healthy": "Sog'lom",
//     "common.min": "min",
//     "common.kcal": "kkal",
//     "common.g": "g",
//     "common.premium": "Premium",
//     "common.standard": "Oddiy",

//     // Recipe Card
//     "recipeCard.accessDenied": "Kirish rad etildi",
//     "recipeCard.accessDeniedDesc":
//       "Bu hususyat faqat {{plan}} obunachilari uchun. Ko'rish uchun obuna bo'ling.",
//   },
//   ru: {
//     //Loading
//     "recipe.loading": "Загрузка...",

//     // Navigation
//     "nav.selectLanguage": "Выбрать Язык",
//     "nav.profile": "Профиль",
//     "nav.home": "Главная",
//     "nav.language": "Язык",
//     "nav.recipes": "Рецепты",
//     "nav.nutritionExperts": "Нутрициолог",
//     "nav.shoppingList": "Список",
//     "nav.mealPlanner": "План",
//     "nav.login": "Войти",
//     "nav.logout": "Выйти",
//     "nav.cancel": "Отмена",
//     "nav.confirmLogout": "Вы уверены, что хотите выйти?",

//     //PlanDetail
//     "payment.methods": "Способы оплаты",
//     payment: "Оплата",
//     "card number": "Номер карты",
//     name: "Имя",
//     "payment.instructions": "Инструкции по оплате",
//     "Transfer 49,000 soums using one of the above payment methods":
//       "Переведите 49,000 сумов с помощью одного из указанных выше способов оплаты",
//     "Take a screenshot of the payment confirmation":
//       "Сделайте скриншот подтверждения оплаты",
//     "Skrinshot Telegram: @mazzaly_support ga yuboring":
//       "Отправьте скриншот в Telegram: @mazzaly_support",
//     "1 hour within your order confirmation":
//       "Ваш заказ будет подтвержден в течение 1 часа",
//     "Send Payment to Telegram": "Отправить оплату в Telegram",
//     Back: "Назад",

//     // Homepage
//     "home.filter": "Фильтр",
//     "home.subtitle":
//       "Откройте для себя вкусные рецепты различных кухонь и легко планируйте свое питание.",
//     "home.searchPlaceholder": "Поиск рецептов",
//     "home.searchButton": "Поиск",
//     "home.advancedSearch": "Расширенный поиск по ингредиентам →",
//     "home.categories": "Категории",
//     "home.all": "Все",
//     "home.noRecipes": "Рецепты не найдены",
//     "home.noRecipesDesc":
//       "Попробуйте изменить поиск, ингредиенты или просмотрите все рецепты.",
//     "home.healthyRecipes":
//       "Показаны все здоровые рецепты с пищевой информацией.",

//     // Recipe
//     "profile.recommended": "Рекомендуется",
//     "recipe.back": "Назад",
//     "recipe.healthy": "Здоровый Рецепт",
//     "recipe.nutrition": "Пищевая Информация (на порцию)",
//     "recipe.calories": "Калории",
//     "recipe.protein": "Белок",
//     "recipe.fats": "Жиры",
//     "recipe.carbs": "Углеводы",
//     "recipe.similar": "Найти Рецепты с Похожими Ингредиентами",
//     "recipe.notFound": "Рецепт не найден",
//     "recipe.notFoundDesc":
//       "Рецепт, который вы ищете, не существует или был удален.",
//     "recipe.backToCollection": "Вернуться к Коллекции Рецептов",
//     "recipe.prepTime": "Время подготовки",
//     "recipe.cookTime": "Время приготовления",
//     "recipe.servings": "Порции",
//     "recipe.addToShoppingList": "Добавить в список покупок",
//     "recipe.addToMealPlan": "Добавить в план питания",
//     "recipe.ingredients": "Ингредиенты",
//     "recipe.instructions": "Инструкции",
//     "recipe.ingredientsAddedToShoppingList":
//       "Ингредиенты добавлены в список покупок",

//     // Shopping List
//     "profile.choosePlan": "Выберите план",
//     "profile.description": "Описание",
//     "profile.invalidSubscription":
//       "У вас нет действующей подписки. Пожалуйста, оформите подписку.",
//     "plan.period": "месяц",
//     "plan.170 recipes": "170 рецепты",
//     "plan.AI chat consultant": "ИИ чат",
//     "plan.30 healthy recipes": "Здоровые рецепты",
//     "plan.Ingredient search": "Поиск ингредиентов",
//     "plan.50 premium recipes": "50 премиум рецепты",
//     "plan.Shopping list": "Список покупок",
//     "plan.buttonText": "Обновить",
//     "plan.Meal plan": "План питания",
//     "plan.week":
//       "Все тарифы включают 7-дневный бесплатный пробный период. Отменить подписку можно в любое время.",
//     "shopping.title": "Список Покупок",
//     "shopping.subtitle": "Отслеживайте ингредиенты, которые нужно купить",
//     "shopping.addItem": "Добавить новый элемент...",
//     "shopping.add": "Добавить",
//     "shopping.clearChecked": "Очистить Отмеченные",
//     "shopping.clearAll": "Очистить Все",
//     "shopping.empty": "Ваш список покупок пуст",
//     "shopping.emptyInputError": "Пожалуйста, введите название продукта",
//     "shopping.itemAdded": "Товар добавлен в список покупок",
//     "shopping.itemRemoved": "Товар удален из списка покупок",
//     "shopping.checkedCleared": "Отмеченные товары удалены",
//     "shopping.allCleared": "Все товары удалены",

//     // Meal Planner
//     "planner.title": "Планировщик Питания",
//     "planner.subtitle":
//       "Планируйте питание на неделю и создавайте списки покупок",
//     "planner.selectDate": "Выберите Дату",
//     "planner.addMeal": "Добавить блюдо",
//     "planner.selectRecipe": "Выбрать рецепт",
//     "planner.edit": "Редактировать",
//     "planner.delete": "Удалить",
//     "planner.setTime": "Установить время",
//     "planner.whichMeal": "Какой прием пищи?",
//     "planner.date": "Дата",
//     "planner.time": "Время",
//     "planner.recipe": "Рецепт",
//     "planner.customMeal": "Собственное блюдо",
//     "planner.recipeId": "ID рецепта",
//     "planner.customPlaceholder": "Введите описание блюда",
//     "planner.save": "Сохранить",
//     "planner.saving": "Сохранение...",
//     "planner.cancel": "Отмена",

//     // Nutrition Experts
//     "experts.title": "Получите Персональный План Питания",
//     "experts.subtitle":
//       "Свяжитесь с сертифицированными экспертами по питанию, которые создадут индивидуальный план, адаптированный к вашим целям, образу жизни и диетическим предпочтениям.",
//     "experts.expertGuidance": "Экспертное Руководство",
//     "experts.expertGuidanceDesc":
//       "Работайте с сертифицированными диетологами и нутрициологами",
//     "experts.personalizedPlans": "Персональные Планы",
//     "experts.personalizedPlansDesc":
//       "Получите планы питания, разработанные специально для ваших целей",
//     "experts.ongoingSupport": "Постоянная Поддержка",
//     "experts.ongoingSupportDesc":
//       "Получайте непрерывное руководство и корректировки плана",
//     "experts.meetExperts": "Познакомьтесь с Нашими Экспертами по Питанию",
//     "experts.viewProfile": "Просмотр Профиля",
//     "experts.requestConsultation": "Запросить Консультацию",
//     "experts.readyToStart": "Готовы Начать Свое Путешествие?",
//     "experts.readyToStartDesc":
//       "Сделайте первый шаг к здоровому образу жизни с экспертным руководством.",
//     "experts.viewDashboard": "Просмотреть Мою Панель",
//     "experts.experience": "Опыт",

//     // Common
//     "common.healthy": "Здоровый",
//     "common.min": "мин",
//     "common.kcal": "ккал",
//     "common.g": "г",
//     "common.premium": "Премиум",
//     "common.standard": "Стандарт",

//     // Recipe Card
//     "recipeCard.accessDenied": "Доступ запрещен",
//     "recipeCard.accessDeniedDesc":
//       "Этот функционал доступен только для подписчиков {{plan}}. Пожалуйста, оформите подписку, чтобы просмотреть.",
//   },
// };

// export const TranslationProvider = ({ children }: { children: ReactNode }) => {
//   const [language, setLanguageState] = useState<Language>("en");

//   useEffect(() => {
//     const storedLang = Cookies.get("language") as Language | undefined;
//     if (storedLang && ["en", "uz", "ru"].includes(storedLang)) {
//       setLanguageState(storedLang);
//     }
//   }, []);

//   const setLanguage = (lang: Language) => {
//     setLanguageState(lang);
//     Cookies.set("language", lang, { expires: 365 });
//   };

//   const t = (
//     key: string,
//     placeholders: { [key: string]: string | number } = {}
//   ): string => {
//     let translatedText =
//       translations[language][
//         key as keyof (typeof translations)[typeof language]
//       ] || key;

//     for (const placeholder in placeholders) {
//       const value = placeholders[placeholder];
//       translatedText = translatedText.replace(
//         new RegExp(`{{${placeholder}}}`, "g"),
//         String(value)
//       );
//     }

//     return translatedText;
//   };

//   return (
//     <TranslationContext.Provider value={{ language, setLanguage, t }}>
//       {children}
//     </TranslationContext.Provider>
//   );
// };

// export const useTranslation = () => {
//   const context = useContext(TranslationContext);
//   if (context === undefined) {
//     throw new Error("useTranslation must be used within a TranslationProvider");
//   }
//   return context;
// };

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";
import Cookies from "js-cookie";

// Tillar
export type Language = "uz" | "ru";

const translations = {
  uz: {
    //Loading
    "recipe.loading": "Yuklanmoqda...",

    // Navigation
    "nav.selectLanguage": "Til Tanlash",
    "nav.profile": "Profil",
    "nav.home": "Bosh Sahifa",
    "nav.language": "Til",
    "nav.recipes": "Retseptlar",
    "nav.nutritionExperts": "Dietolog",
    "nav.shoppingList": "Ro'yxat",
    "nav.mealPlanner": "Reja",
    "nav.login": "Kirish",
    "nav.logout": "Chiqish",
    "nav.cancel": "Bekor qilish",
    "nav.confirmLogout": "Chiqishni tasdiqlaysizmi?",

    //PlanDetail
    "payment.methods": "To'lov usullari",
    payment: "To'lov",
    "card number": "Karta raqami",
    name: "Ism",
    "payment.instructions": "To'lov ko'rsatmalari",
    "Transfer 49,000 soums using one of the above payment methods": "Yuqoridagi to'lov usullaridan birini ishlatib 49,000 so'm o'tkazing",
    "Take a screenshot of the payment confirmation": "To'lov tasdiqlanishi skrinshot qiling",
    "Skrinshot Telegram: @mazzaly_support ga yuboring": "Skrinshot Telegram: @mazzaly_support ga yuboring",
    "1 hour within your order confirmation": "Buyurtmangiz 1 soat ichida tasdiqlanadi",
    "Send Payment to Telegram": "Telegramga to'lov yuborish",
    Back: "Orqaga",

    // Homepage
    "home.filter": "Filter",
    "home.subtitle": "Turli milliy oshxonalar retseptlarini kashf eting va ovqat rejalaringizni oson tuzing.",
    "home.searchPlaceholder": "Retseptlarni qidirish",
    "home.searchButton": "Qidirish",
    "home.advancedSearch": "Kengaytirilgan ingredientlar qidiruvi →",
    "home.categories": "Kategoriyalar",
    "home.all": "Barchasi",
    "home.noRecipes": "Retseptlar topilmadi",
    "home.noRecipesDesc": "Qidiruv, ingredientlar yoki barcha retseptlarni ko'rishni sozlashga harakat qiling.",
    "home.healthyRecipes": "Ozuqaviy ma'lumotlari bilan barcha sog'lom retseptlar ko'rsatilmoqda.",

    // Recipe
    "recipe.back": "Orqaga",
    "recipe.healthy": "Sog'lom Retsept",
    "recipe.nutrition": "Ozuqaviy Ma'lumot (bir porsiya uchun)",
    "recipe.calories": "Kaloriya",
    "recipe.protein": "Oqsil",
    "recipe.fats": "Yog'lar",
    "recipe.carbs": "Uglevod",
    "recipe.similar": "O'xshash Ingredientlar bilan Retseptlarni Topish",
    "recipe.notFound": "Retsept topilmadi",
    "recipe.notFoundDesc": "Siz qidirayotgan retsept mavjud emas yoki o'chirilgan.",
    "recipe.backToCollection": "Retseptlar To'plamiga Qaytish",
    "recipe.prepTime": "Tayyorlash vaqti",
    "recipe.cookTime": "Pishirish vaqti",
    "recipe.servings": "Porsiya",
    "recipe.addToShoppingList": "Xarid ro'yxatiga qo'shish",
    "recipe.addToMealPlan": "Ovqat rejasiga qo'shish",
    "recipe.ingredients": "Masalliqlar",
    "recipe.instructions": "Ko'rsatmalar",
    "recipe.ingredientsAddedToShoppingList": "Ingredientlar xarid ro'yxatiga qo'shildi",

    // Shopping List
    "profile.recommended": "Tafsiya etilgan",
    "profile.your tariff": "Sizning tarifingiz",
    "profile.email": "Email",
    "profile.hello": "Salom, ",

    "profile.notConnectedTelegram": "Telegram hali bog'lanmagan",
    "profile.connectTelegram": "Telegram akkauntini bog'lash",
    "profile.connectedTelegram": "Telegram bog'langan",
    "profile.disconnectTelegram": "Telegram ulanmasini uzish",
    "profile.openInTelegram": "📱 Telegramda ochish",
    "profile.telegramInstructions": "Telegram akkauntingizni bog‘lab, Mini App imkoniyatlaridan foydalaning.",
    "profile.linkTimeLimit": "⏰ Havola 10 daqiqa amal qiladi",
    "profile.newTelegramLink": "Yangi havola olish",
    "profile.telegramLinkInstructions": "Quyidagi havolani ochib, Telegram akkauntingizni bog‘lang:",
    "profile.telegramLinkCreated": "Telegram havolasi yaratildi",
    "profile.telegramLinkInstructions2": "Havolani ochib, Telegram akkauntingizni bog'lang",
    "profile.telegramAlreadyLinked": "Telegram allaqachon bog'langan",
    "profile.telegramLinkReload": "Sahifani yangilang",

    "plan.week": "Barcha rejalar 7 kunlik bepul sinov muddatini oz ichiga oladi. Istalgan vaqtda bekor qiling.",
    "profile.choosePlan": "Rejani tanlang",
    "profile.currentSubscription": "Joriy obuna",
    "profile.plan": "Reja",
    "profile.expiresOn": "Tugash sanasi",
    "profile.description": "Tavsifi",
    "profile.invalidSubscription": "Sizda amal qiluvchi obuna yo'q. Iltimos, obuna sotib oling.",
    "plan.period": "oy",
    "plan.Barcha Standard retseptlar to'plami": "Barcha Standard retseptlar to'plami",
    "plan.AI chat consultant": "Suniy Intellekt bilan chat",
    "plan.30 healthy recipes": "Soglom retseptlar",
    "plan.Ingredient search": "Masalliqlarni qidirish",
    "plan.50 premium recipes": "50ta premium retseptlar",
    "plan.Sun'iy intellekt bilan chat": "Sun'iy intellekt bilan chat",
    "plan.Shopping list": "Xarid qilish royxati",
    "plan.buttonText": "Yangilash",
    "plan.Meal plan": "Ovqatlanish rejasi",
    "plan.Masalliq orqali retsept topish tizimi": "Masalliq orqali retsept topish tizimi",
    "shopping.title": "Xarid Ro'yxati",
    "plan.Ovqatlanish rejasi": "Ovqatlanish rejasi",
    "plan.Barcha Sog'lom (healthy) retseptlar to'plami": "Barcha Sog'lom (healthy) retseptlar to'plami",
    "shopping.subtitle": "Sotib olish kerak bo'lgan ingredientlarni kuzatib boring",
    "shopping.addItem": "Yangi element qo'shish...",
    "shopping.add": "Qo'shish",
    "shopping.clearChecked": "Belgilanganlarni Tozalash",
    "shopping.clearAll": "Hammasini Tozalash",
    "shopping.empty": "Xarid ro'yxatingiz bo'sh",
    "shopping.emptyInputError": "Iltimos, mahsulot nomini kiriting",
    "shopping.itemAdded": "Mahsulot xaridlar ro‘yxatiga qo‘shildi",
    "shopping.itemRemoved": "Mahsulot xaridlar ro‘yxatidan olib tashlandi",
    "shopping.checkedCleared": "Belgilangan mahsulotlar o‘chirildi",
    "shopping.allCleared": "Barcha mahsulotlar o‘chirildi",

    // Meal Planner
    "planner.title": "Ovqat Rejasi",
    "planner.subtitle": "Haftalik ovqatlarni rejalang va xarid ro'yxatlarini yarating",
    "planner.selectDate": "Sanani Tanlang",
    "planner.addMeal": "Taom qo'shish",
    "planner.selectRecipe": "Retsept tanlang",
    "planner.edit": "Tahrirlash",
    "planner.delete": "O'chirish",
    "planner.setTime": "Vaqtni Belgilang",
    "planner.whichMeal": "Qaysi taom?",
    "planner.date": "Sana",
    "planner.time": "Vaqt",
    "planner.recipe": "Retsept",
    "planner.customMeal": "Maxsus Taom",
    "planner.recipeId": "Retsept ID",
    "planner.customPlaceholder": "Taom tavsifini kiriting",
    "planner.save": "Saqlash",
    "planner.saving": "Saqlanmoqda...",
    "planner.cancel": "Bekor qilish",
    "planner.breakfast": "Nonushta",
    "planner.lunch": "Tushlik",
    "planner.dinner": "Kechki ovqat",

    // Nutrition Experts
    "experts.title": "Shaxsiy Ovqatlanish Rejangizni Oling",
    "experts.subtitle": "Maqsadlaringiz, turmush tarzingiz va ovqatlanish afzalliklaringizga moslashtirilgan rejani yaratadigan tasdiqlangan ovqatlanish mutaxassislari bilan bog'laning.",
    "experts.expertGuidance": "Mutaxassis Yo'l-yo'riqi",
    "experts.expertGuidanceDesc": "Tasdiqlangan ovqatlanish mutaxassislari va dietologlar bilan ishlash",
    "experts.personalizedPlans": "Shaxsiy Rejalar",
    "experts.personalizedPlansDesc": "Maqsadlaringiz uchun maxsus ishlab chiqilgan ovqat rejalarini oling",
    "experts.ongoingSupport": "Doimiy Qo'llab-quvvatlash",
    "experts.ongoingSupportDesc": "Doimiy yo'l-yo'riq va reja o'zgarishlarini oling",
    "experts.meetExperts": "Ovqatlanish Mutaxassislarimiz bilan Tanishing",
    "experts.viewProfile": "Profilni Ko'rish",
    "experts.requestConsultation": "Maslahat So'rash",
    "experts.readyToStart": "Sayohatingizni Boshlashga Tayyormisiz?",
    "experts.readyToStartDesc": "Mutaxassis yo'l-yo'riqi bilan sog'lom turmush tarziga birinchi qadamni qo'ying.",
    "experts.viewDashboard": "Boshqaruv Panelimni Ko'rish",
    "experts.experience": "Tajriba",

    // Common
    "common.healthy": "Sog'lom",
    "common.min": "min",
    "common.kcal": "kkal",
    "common.g": "g",
    "common.premium": "Premium",
    "common.standard": "Oddiy",

    // Recipe Card
    "recipeCard.accessDenied": "Kirish rad etildi",
    "recipeCard.accessDeniedDesc": "Bu hususyat faqat {{plan}} obunachilari uchun. Ko'rish uchun obuna bo'ling.",
    
    // --- Common (qo‘shimcha) ---
    "common.select": "Tanlash",
    "common.add": "Qo‘shish",
    "common.edit": "Tahrirlash",
    "common.delete": "O‘chirish",
    "common.save": "Saqlash",
    "common.saving": "Saqlanmoqda...",
    "common.cancel": "Bekor qilish",
    "common.back": "Orqaga",
    "common.search": "Qidirish",
    "common.filter": "Filter",

    // --- Meal (yangi) ---
    "meal.breakfast": "Nonushta",
    "meal.lunch": "Tushlik",
    "meal.dinner": "Kechki ovqat",

    // --- Planner (qo‘shimcha) ---
    "planner.mealsFor": "{{date}} uchun taomlar",
    "showMore": "Ko‘proq ko‘rsatish",
  },
  
  ru: {
    //Loading
    "recipe.loading": "Загрузка...",

    // Navigation
    "nav.selectLanguage": "Выбрать Язык",
    "nav.profile": "Профиль",
    "nav.home": "Главная",
    "nav.language": "Язык",
    "nav.recipes": "Рецепты",
    "nav.nutritionExperts": "Нутрициолог",
    "nav.shoppingList": "Список",
    "nav.mealPlanner": "План",
    "nav.login": "Войти",
    "nav.logout": "Выйти",
    "nav.cancel": "Отмена",
    "nav.confirmLogout": "Вы уверены, что хотите выйти?",

    //PlanDetail
    "payment.methods": "Способы оплаты",
    payment: "Оплата",
    "card number": "Номер карты",
    name: "Имя",
    "payment.instructions": "Инструкции по оплате",
    "Transfer 49,000 soums using one of the above payment methods": "Переведите 49,000 сумов с помощью одного из указанных выше способов оплаты",
    "Take a screenshot of the payment confirmation": "Сделайте скриншот подтверждения оплаты",
    "Skrinshot Telegram: @mazzaly_support ga yuboring": "Отправьте скриншот в Telegram: @mazzaly_support",
    "1 hour within your order confirmation": "Ваш заказ будет подтвержден в течение 1 часа",
    "Send Payment to Telegram": "Отправить оплату в Telegram",
    Back: "Назад",

    // Homepage
    "home.filter": "Фильтр",
    "home.subtitle": "Откройте для себя вкусные рецепты различных кухонь и легко планируйте свое питание.",
    "home.searchPlaceholder": "Поиск рецептов",
    "home.searchButton": "Поиск",
    "home.advancedSearch": "Расширенный поиск по ингредиентам →",
    "home.categories": "Категории",
    "home.all": "Все",
    "home.noRecipes": "Рецепты не найдены",
    "home.noRecipesDesc": "Попробуйте изменить поиск, ингредиенты или просмотрите все рецепты.",
    "home.healthyRecipes": "Показаны все здоровые рецепты с пищевой информацией.",

    // Recipe
    "profile.recommended": "Рекомендуется",
    "profile.your tariff": "Ваш тариф",
    "profile.email": "Электронная почта",
    "profile.hello": "Привет, ",
    "recipe.back": "Назад",
    "recipe.healthy": "Здоровый Рецепт",
    "recipe.nutrition": "Пищевая Информация (на порцию)",
    "recipe.calories": "Калории",
    "recipe.protein": "Белок",
    "recipe.fats": "Жиры",
    "recipe.carbs": "Углеводы",
    "recipe.similar": "Найти Рецепты с Похожими Ингредиентами",
    "recipe.notFound": "Рецепт не найден",
    "recipe.notFoundDesc": "Рецепт, который вы ищете, не существует или был удален.",
    "recipe.backToCollection": "Вернуться к Коллекции Рецептов",
    "recipe.prepTime": "Время подготовки",
    "recipe.cookTime": "Время приготовления",
    "recipe.servings": "Порции",
    "recipe.addToShoppingList": "Добавить в список покупок",
    "recipe.addToMealPlan": "Добавить в план питания",
    "recipe.ingredients": "Ингредиенты",
    "recipe.instructions": "Инструкции",
    "recipe.ingredientsAddedToShoppingList": "Ингредиенты добавлены в список покупок",

    // Shopping List
    "profile.choosePlan": "Выберите план",
    "profile.currentSubscription": "Текущая подписка",
    "profile.plan": "План",
    "profile.expiresOn": "Истекает",
    "profile.description": "Описание",

    "profile.notConnectedTelegram": "Telegram не подключен",
    "profile.connectTelegram": "Подключить Telegram",
    "profile.connectedTelegram": "Подключен Telegram",
    "profile.disconnectTelegram": "Отключить Telegram",
    "profile.openInTelegram": "Открыть в Telegram",
    "profile.telegramInstructions": "Свяжите свою учетную запись Telegram, чтобы использовать возможности мини-приложения.",
    "profile.linkTimeLimit": "Ссылка действительна в течение 10 минут",
    "profile.newTelegramLink": "Получить новую ссылку",
    "profile.telegramLinkInstructions": "Откройте ссылку ниже, чтобы связать свою учетную запись Telegram:",
    "profile.telegramLinkCreated": "Ссылка на Telegram создана",
    "profile.telegramLinkInstructions2": "Откройте ссылку, чтобы связать свою учетную запись Telegram",
    "profile.telegramAlreadyLinked": "Telegram уже связан",
    "profile.telegramLinkReload": "Обновите страницу",

    "profile.invalidSubscription": "У вас нет действующей подписки. Пожалуйста, оформите подписку.",
    "plan.period": "месяц",
    "plan.170 recipes": "170 рецепты",
    "plan.Barcha Standard retseptlar to'plami": "Все стандартные рецепты",
    "plan.AI chat consultant": "ИИ чат",
    "plan.Ovqatlanish rejasi": "План питания",
    "plan.Barcha Sog'lom (healthy) retseptlar to'plami": "Все здоровые рецепты",
    "plan.30 healthy recipes": "Здоровые рецепты",
    "plan.Ingredient search": "Поиск ингредиентов",
    "plan.50 premium recipes": "50 премиум рецепты",
    "plan.Sun'iy intellekt bilan chat": "Чат с искусственным интеллектом",
    "plan.Masalliq orqali retsept topish tizimi": "Система поиска рецептов по ингредиентам",
    "plan.Shopping list": "Список покупок",
    "plan.buttonText": "Обновить",
    "plan.Meal plan": "План питания",
    "plan.week": "Все тарифы включают 7-дневный бесплатный пробный период. Отменить подписку можно в любое время.",
    "shopping.title": "Список Покупок",
    "shopping.subtitle": "Отслеживайте ингредиенты, которые нужно купить",
    "shopping.addItem": "Добавить новый элемент...",
    "shopping.add": "Добавить",
    "shopping.clearChecked": "Очистить Отмеченные",
    "shopping.clearAll": "Очистить Все",
    "shopping.empty": "Ваш список покупок пуст",
    "shopping.emptyInputError": "Пожалуйста, введите название продукта",
    "shopping.itemAdded": "Товар добавлен в список покупок",
    "shopping.itemRemoved": "Товар удален из списка покупок",
    "shopping.checkedCleared": "Отмеченные товары удалены",
    "shopping.allCleared": "Все товары удалены",

    // Meal Planner
    "planner.title": "Планировщик Питания",
    "planner.subtitle": "Планируйте питание на неделю и создавайте списки покупок",
    "planner.selectDate": "Выберите Дату",
    "planner.addMeal": "Добавить блюдо",
    "planner.selectRecipe": "Выбрать рецепт",
    "planner.edit": "Редактировать",
    "planner.delete": "Удалить",
    "planner.setTime": "Установить время",
    "planner.whichMeal": "Какой прием пищи?",
    "planner.date": "Дата",
    "planner.time": "Время",
    "planner.recipe": "Рецепт",
    "planner.customMeal": "Собственное блюдо",
    "planner.recipeId": "ID рецепта",
    "planner.customPlaceholder": "Введите описание блюда",
    "planner.save": "Сохранить",
    "planner.saving": "Сохранение...",
    "planner.cancel": "Отмена",
    "planner.breakfast": "Завтрак",
    "planner.lunch": "Обед",
    "planner.dinner": "Ужин",

    // Nutrition Experts
    "experts.title": "Получите Персональный План Питания",
    "experts.subtitle": "Свяжитесь с сертифицированными экспертами по питанию, которые создадут индивидуальный план, адаптированный к вашим целям, образу жизни и диетическим предпочтениям.",
    "experts.expertGuidance": "Экспертное Руководство",
    "experts.expertGuidanceDesc": "Работайте с сертифицированными диетологами и нутрициологами",
    "experts.personalizedPlans": "Персональные Планы",
    "experts.personalizedPlansDesc": "Получите планы питания, разработанные специально для ваших целей",
    "experts.ongoingSupport": "Постоянная Поддержка",
    "experts.ongoingSupportDesc": "Получайте непрерывное руководство и корректировки плана",
    "experts.meetExperts": "Познакомьтесь с Нашими Экспертами по Питанию",
    "experts.viewProfile": "Просмотр Профиля",
    "experts.requestConsultation": "Запросить Консультацию",
    "experts.readyToStart": "Готовы Начать Свое Путешествие?",
    "experts.readyToStartDesc": "Сделайте первый шаг к здоровому образу жизни с экспертным руководством.",
    "experts.viewDashboard": "Просмотреть Мою Панель",
    "experts.experience": "Опыт",

    // Common
    "common.healthy": "Здоровый",
    "common.min": "мин",
    "common.kcal": "ккал",
    "common.g": "г",
    "common.premium": "Премиум",
    "common.standard": "Стандарт",

    // Recipe Card
    "recipeCard.accessDenied": "Доступ запрещен",
    "recipeCard.accessDeniedDesc": "Этот функционал доступен только для подписчиков {{plan}}. Пожалуйста, оформите подписку, чтобы просмотреть.",

    // --- Common ---
    "common.select": "Выбрать",
    "common.add": "Добавить",
    "common.edit": "Редактировать",
    "common.delete": "Удалить",
    "common.save": "Сохранить",
    "common.saving": "Сохранение...",
    "common.cancel": "Отмена",
    "common.back": "Назад",
    "common.search": "Поиск",
    "common.filter": "Фильтр",

    // --- Meal ---
    "meal.breakfast": "Завтрак",
    "meal.lunch": "Обед",
    "meal.dinner": "Ужин",

    // --- Planner ---
    "planner.mealsFor": "Блюда на {{date}}",
    "showMore": "Показать ещё",
  },
} as const;

const hasKey = (lang: Language, key: string) =>
  Boolean(
    (translations as any)?.[lang] &&
      (translations as any)[lang][key as keyof (typeof translations)[Language]]
  );

const getText = (lang: Language, key: string): string | undefined => {
  const tAny = translations as any;
  return (
    tAny?.[lang]?.[key] ??
    tAny?.["uz"]?.[key] ??
    tAny?.["ru"]?.[key]
  );
};

// ---- Public util: fetch
export const getLanguage = (): Language => {
  const l = (Cookies.get("language") as Language) || "uz";
  return (["uz", "ru"] as const).includes(l) ? l : "uz";
};

type TranslationContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, placeholders?: Record<string, string | number>) => string;
};

const TranslationContext = createContext<TranslationContextType | null>(null);

export const TranslationProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(getLanguage());

  useEffect(() => {
    Cookies.set("language", language, { expires: 365 });
    if (typeof document !== "undefined") {
      document.documentElement.lang = language;
      document.documentElement.dir = "ltr"; // agar kelajakda rtl qo‘shilsa shu yerda boshqarasiz
    }
  }, [language]);

  const setLanguage = (lang: Language) => setLanguageState(lang);

  const t = useMemo(
    () =>
      (key: string, placeholders: Record<string, string | number> = {}) => {
        const raw = getText(language, key);
        if (!raw) {
          if (!hasKey(language, key) && !hasKey("uz", key) && !hasKey("ru", key)) {
            // eslint-disable-next-line no-console
            console.warn(`[i18n] Missing translation key: "${key}"`);
          }
          return key;
        }
        // {{placeholder}}
        let out = String(raw);
        for (const ph in placeholders) {
          out = out.replace(new RegExp(`{{${ph}}}`, "g"), String(placeholders[ph]));
        }
        return out;
      },
    [language]
  );

  const value = useMemo(
    () => ({ language, setLanguage, t }),
    [language, t]
  );

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = () => {
  const ctx = useContext(TranslationContext);
  if (!ctx) throw new Error("useTranslation must be used within a TranslationProvider");
  return ctx;
};
