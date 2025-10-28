// src/components/LanguageSelector.tsx
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { useTranslation } from "@/contexts/TranslationContext";
import { Button } from "@/components/ui/button";

const LanguageModal = () => {
  const [ show, setShow ] = useState(false);
  const { setLanguage } = useTranslation();

  useEffect(() => {
    const lang = Cookies.get("language");
    if (!lang) {
      setShow(true);
    }
  }, []);

  const handleSelect = (lang: "uz" | "ru" ) => {
    Cookies.set("language", lang, { expires: 365 });
    setLanguage(lang);
    setShow(false);
    window.location.reload(); // reload qilish shart bo‘lishi mumkin
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-[90%] max-w-xs text-center space-y-4 shadow-xl">
        <h2 className="text-lg font-semibold">Tilni tanlang</h2>
        <div className="flex flex-col gap-3">
          <Button variant="outline" onClick={() => handleSelect("uz")}>
            🇺🇿 O‘zbekcha
          </Button>
          <Button variant="outline" onClick={() => handleSelect("ru")}>
            🇷🇺 Русский
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LanguageModal;
