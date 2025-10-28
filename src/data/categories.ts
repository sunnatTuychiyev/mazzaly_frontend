export const categories = {
  uz: [],
  ru: [],
};

const API_BASE = "https://api.mazzaly.uz"; // ✅ базовый домен без /admin

const fetchCategories = async (lang: keyof typeof categories) => {
  try {
    const res = await fetch(`${API_BASE}/api/categories/?lang=${lang}`);
    if (!res.ok) throw new Error(`Status: ${res.status}`);
    const data = await res.json();
    categories[lang] = data.results.map((item: any) => item.name);
  } catch (error) {
    console.log(`Error fetching categories for ${lang}:`, error);
  }
};

Promise.all([
  fetchCategories("uz"),
  fetchCategories("ru"),
]);
