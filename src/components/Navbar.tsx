// import { useEffect, useRef, useState } from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import {
//   Calendar,
//   Users,
//   ShoppingCart,
//   MessageCircle,
//   User,
//   LogOut,
//   Search,
//   SlidersHorizontal
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import Cookies from "js-cookie";
// import { Input } from "@/components/ui/input";
// import { useTranslation } from "@/contexts/TranslationContext";

// const Navbar = () => {
//   const [hasUser, setHasUser] = useState(false);
//   const [profileOpen, setProfileOpen] = useState(false);
//   const profileRef = useRef<HTMLDivElement>(null);
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { t, language, setLanguage } = useTranslation();

//   const [searchText, setSearchText] = useState("");

//   useEffect(() => {
//     const userData = Cookies.get("user");
//     setHasUser(!!userData);
//   }, []);

//   useEffect(() => {
//     const savedLang = Cookies.get("language");
//     if (savedLang) {
//       setLanguage(savedLang as "uz" | "ru");
//     }
//   }, [setLanguage]);

//   useEffect(() => {
//     const handleClickOutside = (e: MouseEvent) => {
//       if (
//         profileRef.current &&
//         !profileRef.current.contains(e.target as Node)
//       ) {
//         setProfileOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   useEffect(() => {
//     const params = new URLSearchParams(location.search);
//     setSearchText(params.get("search") || "");
//   }, [location.search]);

//   const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value;
//     setSearchText(value);
//     const params = new URLSearchParams(location.search);
//     if (value) params.set("search", value);
//     else params.delete("search");
//     navigate({ search: params.toString() }, { replace: true });
//   };

//   const handleLogout = () => {
//     Cookies.remove("user");
//     window.location.reload();
//   };

//   const handleChangeLanguage = (code: "uz" | "ru") => {
//     Cookies.set("language", code);
//     setLanguage(code);
//     setProfileOpen(false);
//     window.location.reload();
//   };

//   const languageOptions = [
//     { code: "uz", label: "O‘zbek", icon: "🇺🇿" },
//     { code: "ru", label: "Русский", icon: "🇷🇺" },
//   ];

//   return (
//     <nav className="hidden md:block bg-white shadow-sm sticky top-0 z-50">
//       <div className="container mx-auto px-4 py-3">
//         <div className="flex items-center justify-between">
//           {/* Left */}
//           <Link to="/" className="flex items-center">
//             <img src="/icon1.png" alt="Logo" className="h-10 object-cover" />
//           </Link>

//           {/* Center */}
//           <div className="relative w-full max-w-md mx-4 flex items-center gap-2">
//             <div className="relative w-full max-w-md mx-4 flex items-center gap-2">
//               <div className="relative flex-1">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
//                 <Input
//                   type="text"
//                   placeholder={t("home.searchPlaceholder")}
//                   value={searchText}
//                   onChange={handleSearchChange}
//                   className="pl-10"
//                 />
//               </div>

//               <Link
//                 to="/search-by-ingredients"
//                 className="text-primary p-2 rounded-md hover:bg-gray-100"
//                 title={t("home.advancedSearch")}
//               >
//                 <SlidersHorizontal className="w-5 h-5" />
//               </Link>
//             </div>
//           </div>

//           {/* Right */}
//           <div className="flex items-center space-x-4">
//             <Button variant="ghost" asChild>
//               <Link to="/nutrition-experts">
//                 <Users className="h-4 w-4 mr-1" />
//                 {t("nav.nutritionExperts")}
//               </Link>
//             </Button>
//             <Button variant="ghost" asChild>
//               <Link to="/shopping-list">
//                 <ShoppingCart className="h-4 w-4 mr-1" />
//                 {t("nav.shoppingList")}
//               </Link>
//             </Button>
//             <Button variant="ghost" asChild>
//               <Link to="/planner">
//                 <Calendar className="h-4 w-4 mr-1" />
//                 {t("nav.mealPlanner")}
//               </Link>
//             </Button>
//             <Button variant="ghost" asChild>
//               <Link to="/nutrition-chat">
//                 <MessageCircle className="h-4 w-4" />
//                 <span>AI</span>
//               </Link>
//             </Button>

//             <Button variant="ghost" asChild>
//               <Link to="/profile">
//                 <User className="h-5 w-5" />
//               </Link>
//             </Button>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Calendar,
  Users,
  ShoppingCart,
  MessageCircle,
  User,
  LogOut,
  Search,
  SlidersHorizontal
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Cookies from "js-cookie";
import { Input } from "@/components/ui/input";
import { useTranslation } from "@/contexts/TranslationContext";
import { getAccessToken } from "@/utils/auth";

const Navbar = () => {
  const [hasUser, setHasUser] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { t, language, setLanguage } = useTranslation();

  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    // Mini App yoki Web'da token borligini tekshirish
    const token = getAccessToken();
    setHasUser(!!token);
  }, []);

  useEffect(() => {
    const savedLang = Cookies.get("language");
    if (savedLang) {
      setLanguage(savedLang as "uz" | "ru");
    }
  }, [setLanguage]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      ) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSearchText(params.get("search") || "");
  }, [location.search]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchText(value);
    const params = new URLSearchParams(location.search);
    if (value) params.set("search", value);
    else params.delete("search");
    navigate({ search: params.toString() }, { replace: true });
  };

  const handleLogout = () => {
    Cookies.remove("user");
    window.location.reload();
  };

  const handleChangeLanguage = (code: "uz" | "ru") => {
    Cookies.set("language", code);
    setLanguage(code);
    setProfileOpen(false);
    window.location.reload();
  };

  const languageOptions = [
    { code: "uz", label: "O'zbek", icon: "🇺🇿" },
    { code: "ru", label: "Русский", icon: "🇷🇺" },
  ];

  return (
    <nav className="hidden md:block bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Left */}
            <Link to="/" className="flex items-center">
              <img src="/icon1.png" alt="Logo" className="h-10 object-cover" />
            </Link>

          {/* Center */}
          <div className="relative w-full max-w-md mx-4 flex items-center gap-2">
            <div className="relative w-full max-w-md mx-4 flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder={t("home.searchPlaceholder")}
                  value={searchText}
                  onChange={handleSearchChange}
                  className="pl-10"
                />
              </div>

              <Link
                to="/search-by-ingredients"
                className="text-primary p-2 rounded-md hover:bg-gray-100"
                title={t("home.advancedSearch")}
              >
                <SlidersHorizontal className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" asChild>
              <Link to="/nutrition-experts">
                <Users className="h-4 w-4 mr-1" />
                {t("nav.nutritionExperts")}
              </Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link to="/shopping-list">
                <ShoppingCart className="h-4 w-4 mr-1" />
                {t("nav.shoppingList")}
              </Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link to="/planner">
                <Calendar className="h-4 w-4 mr-1" />
                {t("nav.mealPlanner")}
              </Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link to="/nutrition-chat">
                <MessageCircle className="h-4 w-4" />
                <span>AI</span>
              </Link>
            </Button>

            <Button variant="ghost" asChild>
              <Link to="/profile">
                <User className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;