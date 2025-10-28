import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  ShoppingCart,
  Calendar,
  Users,
  User,
  LogOut,
} from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import Cookies from "js-cookie";
import { useTranslation } from "@/contexts/TranslationContext";
import { Button } from "@/components/ui/button";

const languageOptions = [
  { code: "uz", label: "O‘zbek", icon: "🇺🇿" },
  { code: "ru", label: "Русский", icon: "🇷🇺" },
];

const MobileBottomNavbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t, language, setLanguage } = useTranslation();

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const handleChangeLanguage = (code: "en" | "uz" | "ru") => {
    Cookies.set("language", code);
    setLanguage(code);
    window.location.reload();
  };

  const handleLogout = () => {
    Cookies.remove("user");
    setIsProfileOpen(false);
    navigate("/");
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  const iconWrapperClass = (path: string) =>
    `h-10 w-10 flex items-center justify-center rounded-full transition-all duration-200 ${isActive(path)
      ? "bg-[#e6f4ea] shadow-md text-[#4a8c36]"
      : "text-gray-500"
    }`;

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t shadow-md md:hidden">
        <div className="flex justify-between items-center px-8 py-2">
          <button
            onClick={() => {
              navigate("/");
              window.location.reload();
            }}
            className="flex flex-col items-center text-xs gap-1"
          >
            <div className={iconWrapperClass("/")}>
              <Home className="h-5 w-5" />
            </div>
            <span>{t("nav.home")}</span>
          </button>


          <Link
            to="/shopping-list"
            className="flex flex-col items-center text-xs gap-1"
          >
            <div className={iconWrapperClass("/shopping-list")}>
              <ShoppingCart className="h-5 w-5" />
            </div>
            <span>{t("nav.shoppingList")}</span>
          </Link>

          <Link
            to="/planner"
            className="flex flex-col items-center text-xs gap-1"
          >
            <div className={iconWrapperClass("/planner")}>
              <Calendar className="h-5 w-5" />
            </div>
            <span>{t("nav.mealPlanner")}</span>
          </Link>

          <button
            onClick={() => navigate("/profile")}
            className="flex flex-col items-center text-xs gap-1"
          >
            <div className={iconWrapperClass("/profile")}>
              <User className="h-5 w-5" />
            </div>
            <span>{t("nav.profile")}</span>
          </button>
        </div>
      </nav>

      {/* Modal faqat tilni va logoutni o‘zgartirish uchun */}
      <Dialog open={isProfileOpen} onOpenChange={setIsProfileOpen}>
        <DialogContent className="fixed right-0 bottom-16 w-[90%] rounded-l-xl shadow-lg bg-white p-4 h-96">
          <div ref={langRef}>
            <p className="font-semibold mb-2">{t("nav.selectLanguage")}:</p>
            <div className="flex flex-col gap-1 mb-4">
              {languageOptions.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() =>
                    handleChangeLanguage(lang.code as "en" | "uz" | "ru")
                  }
                  className={`flex items-center gap-2 py-2 px-3 rounded-md text-left hover:bg-gray-100 ${language === lang.code ? "bg-gray-100 font-semibold" : ""
                    }`}
                >
                  <span>{lang.icon}</span>
                  <span>{lang.label}</span>
                </button>
              ))}
            </div>
          </div>

          <Button
            variant="destructive"
            onClick={handleLogout}
            className="w-full"
          >
            <LogOut className="w-4 h-4 mr-2" />
            {t("nav.logout")}
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default MobileBottomNavbar;
