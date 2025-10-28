// src/i18n/dictionary.ts
export type Locale = "uz" | "ru";

type Dict = Record<string, any>;

const dict: Record<Locale, Dict> = {
  uz: {
    common: {
      save: "Saqlash",
      cancel: "Bekor qilish",
      edit: "Tahrirlash",
      delete: "O‘chirish",
      select: "Tanlang",
      time: "Vaqt",
      date: "Sana",
      back: "Orqaga",
    },
    navbar: {
      search: "Retseptlarni qidirish",
      experts: "Mutaxassislar",
      plan: "Reja",
      cart: "Ro‘yxat",
      ai: "AI",
    },
    recipe: {
      loading: "Yuklanmoqda...",
      notFound: "Retsept topilmadi",
      notFoundDesc: "Qidirayotgan retsept mavjud emas.",
      backToCollection: "Retseptlar to‘plamiga qaytish",
      back: "Orqaga",
      healthy: "Sog‘lom",
      nutrition: "Oziq-ovqat ma’lumotlari",
      calories: "Kaloriya",
      protein: "Protein",
      fats: "Yog‘lar",
      carbs: "Uglevodlar",
      similar: "O‘xshash retseptlarni topish",
      addToMealPlan: "Ovqat rejasiga qo‘shish",
      accessDenied: "Ruxsat berilmagan",
      accessDeniedDesc:
        "Bu xususiyat faqat Sog‘lom obunachilar uchun. Iltimos, obuna sotib oling.",
    },
    planner: {
      title: "Oziq-ovqat rejalashtiruvchisi",
      subtitle: "Hafta uchun ovqatlaringizni rejalashtiring",
      selectDate: "Sana tanlang",
      addMeal: "Ovqat qo‘shish",
      selectRecipe: "Retsept tanlash",
      customMeal: "Maxsus ovqat",
      customPlaceholder: "Maxsus ovqat nomini kiriting",
      setTime: "Vaqtni belgilash",
      saving: "Saqlanmoqda...",
    },
    mealTypes: {
      breakfast: "Nonushta",
      lunch: "Tushlik",
      dinner: "Kechki ovqat",
    },
    shopping: {
      title: "Xarid Ro‘yxati",
      subtitle: "Sotib olish kerak bo‘lgan ingredientlarni kuzatib boring",
      addPlaceholder: "Yangi element qo‘shish...",
      add: "Qo‘shish",
      clearChecked: "Belgilanganlarni Tozalash",
      clearAll: "Hammasini Tozalash",
    },
    subscription: {
      required: "Ruxsat berilmagan",
      requiredDesc: "Bu xususiyat faqat Sog‘lom/Premium obuna uchun.",
    },
    home: {
      error: "Xatolik yuz berdi",
      errorDesc: "Server bilan aloqa o‘rnatilmadi",
    },
  },

  ru: {
    common: {
      save: "Сохранить",
      cancel: "Отмена",
      edit: "Редактировать",
      delete: "Удалить",
      select: "Выбрать",
      time: "Время",
      date: "Дата",
      back: "Назад",
    },
    navbar: {
      search: "Поиск рецептов",
      experts: "Эксперты",
      plan: "План",
      cart: "Список",
      ai: "ИИ",
    },
    recipe: {
      loading: "Загрузка...",
      notFound: "Рецепт не найден",
      notFoundDesc: "Рецепт, который вы ищете, не существует.",
      backToCollection: "Вернуться к коллекции рецептов",
      back: "Назад",
      healthy: "Здоровый",
      nutrition: "Информация о питании",
      calories: "Калории",
      protein: "Белки",
      fats: "Жиры",
      carbs: "Углеводы",
      similar: "Найти похожие рецепты",
      addToMealPlan: "Добавить в план питания",
      accessDenied: "Доступ запрещен",
      accessDeniedDesc: "Эта функция доступна только для подписчиков Healthy.",
    },
    planner: {
      title: "Планировщик питания",
      subtitle: "Планируйте свои блюда на неделю",
      selectDate: "Выберите дату",
      addMeal: "Добавить блюдо",
      selectRecipe: "Выбрать рецепт",
      customMeal: "Собственное блюдо",
      customPlaceholder: "Введите название собственного блюда",
      setTime: "Установить время",
      saving: "Сохранение...",
    },
    mealTypes: { breakfast: "Завтрак", lunch: "Обед", dinner: "Ужин" },
    shopping: {
      title: "Список покупок",
      subtitle: "Отслеживайте ингредиенты, которые нужно купить",
      addPlaceholder: "Добавить новый элемент...",
      add: "Добавить",
      clearChecked: "Очистить выбранные",
      clearAll: "Очистить все",
    },
    subscription: {
      required: "Доступ запрещен",
      requiredDesc: "Функция доступна для подписки Healthy/Premium.",
    },
  },
};

export default dict;
