// import { useEffect, useState } from "react";
// import { Check, Star, Globe } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { useNavigate, useLocation } from "react-router-dom";
// import Cookies from "js-cookie";
// import {
//   Card,
//   CardContent,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { useTranslation } from "@/contexts/TranslationContext";
// import MobileBottomNavbar from "@/components/MobileBottomNavbar";

// const Profile = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const username = Cookies.get("username");
//   console.log(username);
//   const { language, setLanguage, t } = useTranslation();
//   const [email, setEmail] = useState<string>("");
//   const [name, setName] = useState<string>("");
//   const subscriptionError = (location.state as { subscriptionError?: boolean })
//     ?.subscriptionError;

//   const handleChangeLanguage = (lang: "ru" | "uz") => {
//     setLanguage(lang);
//   };

//   const handleLogout = () => {
//     Cookies.remove("user");
//     window.location.reload();
//   };

//   const handleBackWithReload = () => {
//     navigate("/");
//     window.location.reload();
//   };

//   const handlePlanClick = (planName: string) => {
//     if (planName.toLowerCase() === "standard") {
//       return;
//     }
//     navigate(`/plan/${planName.toLowerCase()}`);
//   };

//   useEffect(() => {
//     const userData = Cookies.get("user");
//     if (userData) {
//       try {
//         const parsedUser = JSON.parse(userData);
//         setEmail(parsedUser.email || "");
//         setName(parsedUser.first_name || parsedUser.email.split("@")[0] || "");
//       } catch (err) {
//         console.error("Failed to parse user cookie:", err);
//       }
//     }
//   }, []);

//   const plans = [
//     {
//       name: "Basic",
//       price: "0",
//       isFree: true,
//       disabled: true,
//       period: "month",
//       features: ["plan.170 recipes", "plan.Shopping list"],
//       color: "border-muted-foreground/50",
//       buttonVariant: "outline" as const,
//       buttonText: "Current Plan",
//       buttonClass: "bg-background text-muted-foreground border-muted-foreground/50",
//     },
//     {
//       name: "Standard",
//       price: "399",
//       period: "month",
//       disabled: false,
//       features: [
//         "plan.170 recipes",
//         "plan.30 healthy recipes",
//         "plan.AI chat consultant",
//         "plan.Ingredient search",
//       ],
//       color: "border-primary",
//       buttonVariant: "default" as const,
//       buttonText: "Upgrade Now",
//       buttonClass: "bg-primary text-primary-foreground hover:bg-primary/90",
//     },
//     {
//       name: "Healthy",
//       price: "599",
//       period: "month",
//       popular: true,
//       features: [
//         "plan.170 recipes",
//         "plan.50 premium recipes",
//         "plan.30 healthy recipes",
//         "plan.AI chat consultant",
//         "plan.Ingredient search",
//         "plan.Shopping list",
//         "plan.Meal plan",
//       ],
//       color: "border-amber-500 ring-2 ring-amber-500/20",
//       buttonVariant: "default" as const,
//       buttonText: "Upgrade Now",
//       buttonClass: "bg-gradient-to-r from-amber-500 to-yellow-500 text-white hover:from-amber-600 hover:to-yellow-600 shadow-lg",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-background">
//       {subscriptionError && (
//         <div className="container px-4 pt-4">
//           <div className="bg-red-100 text-red-800 p-4 rounded">
//             {t("profile.invalidSubscription")}
//           </div>
//         </div>
//       )}
//       <div className="border-b border-border">
//         <div className="container px-4 py-4 pb-0 flex justify-between items-center">
//           <div className="profile-gmail text-lg font-semibold">
//             {name ? `${t("profile.hello")} ${name}!` : "Loading..."}
//           </div>
//           <Select defaultValue={language} onValueChange={handleChangeLanguage}>
//             <SelectTrigger className="w-40">
//               <Globe className="w-5 h-5 mr-2" />
//               <SelectValue />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="ru">🇷🇺 Русский</SelectItem>
//               <SelectItem value="uz">🇺🇿 Uzbek</SelectItem>
//             </SelectContent>
//           </Select>
//         </div>
//         <div className="container px-4 pb-1">
//           <p className="text-sm text-muted-foreground">{t("profile.email")}: {email}</p>
//         </div>
//         <div className="container px-4 flex justify-between">
//           <Button
//             onClick={handleLogout}
//             className="bg-green-600 p-2 rounded-xl mb-2 text-white hover:bg-green-700"
//           >
//             {t("nav.logout")}
//           </Button>
//           <Button
//             onClick={handleBackWithReload}
//             className="bg-green-600 p-2 mb-2 rounded-xl text-white hover:bg-green-700"
//           >
//             {t("common.back")}
//           </Button>
//         </div>
//       </div>

//       <div className="container px-4 pt-8 pb-24">
//         <div className="text-center mb-8">
//           <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
//             {t("profile.choosePlan")}
//           </h1>
//           <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
//             {t("profile.description")}
//           </p>
//         </div>

//         <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
//           {plans.map((plan, index) => (
//             <Card
//               key={plan.name}
//               className={`relative ${plan.color} ${
//                 plan.popular ? "scale-105 shadow-xl" : "shadow-md"
//               } transition-all duration-300 hover:scale-105 hover:shadow-xl`}
//             >
//               {plan.popular && (
//                 <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-amber-500 text-white border-0 px-4 py-1">
//                   <Star className="w-3 h-3 mr-1 fill-current" />
//                   {t("profile.recommended")}
//                 </Badge>
//               )}
//               <CardHeader className="text-center pb-4">
//                 <CardTitle className="text-xl font-serif font-bold mb-2 ">
//                   {plan.name}
//                 </CardTitle>
//                 <div className="flex items-baseline justify-center gap-2">
//                   {plan.name === "Standard" ? (
//                     <>
//                       <span className="text-3xl font-bold text-primary line-through">
//                         ₽{plan.price}
//                       </span>
//                       <span className="text-3xl text-primary">/</span>

//                       <span className="text-3xl font-bold text-red-600">
//                         Free
//                       </span>
//                     </>
//                   ) : plan.isFree ? (
//                     <>
//                       <span className="text-3xl font-bold text-primary">
//                         {plan.price}
//                       </span>
//                     </>
//                   ) : (
//                     <>
//                       <span className="text-3xl font-bold text-primary">
//                         ₽{plan.price}
//                       </span>
//                       <span className="text-3xl text-primary">/</span>
//                       <span className="text-muted-foreground text-2xl">
//                         {t("plan.period")}
//                       </span>
//                     </>
//                   )}
//                 </div>
//               </CardHeader>

//               <CardContent className="pb-6">
//                 <ul className="space-y-3">
//                   {plan.features.map((feature, featureIndex) => (
//                     <li key={featureIndex} className="flex items-start gap-3">
//                       <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
//                       <span className="text-foreground">{t(feature)}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </CardContent>

//               <CardFooter>
//                 <Button
//                   className={`w-full ${plan.buttonClass || ""}`}
//                   variant={plan.buttonVariant}
//                   size="lg"
//                   disabled={plan.disabled}
//                   onClick={() =>
//                     !plan.disabled &&
//                     navigate(`/plan/${plan.name.toLowerCase()}`)
//                   }
//                 >
//                   {t("plan.buttonText")}
//                 </Button>
//               </CardFooter>
//             </Card>
//           ))}
//         </div>

//         <div className="text-center mt-12">
//           <p className="text-muted-foreground text-sm">{t("plan.week")}</p>
//         </div>
//       </div>

//       <MobileBottomNavbar />
//     </div>
//   );
// };

// export default Profile;

////////////////////////////////////////////////////////////////////////////////////////////////
// Profile.tsx
// import { useEffect, useState } from "react";
// import { Check, Star, Globe } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { useNavigate, useLocation } from "react-router-dom";
// import Cookies from "js-cookie";
// import {
//   Card,
//   CardContent,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { useTranslation } from "@/contexts/TranslationContext";
// import MobileBottomNavbar from "@/components/MobileBottomNavbar";
// import EmailLinking from "@/components/EmailLinking";
// import { isTelegramMiniApp, getTelegramLinkURL } from "@/utils/auth";
// import { useToast } from "@/hooks/use-toast";

// const Profile = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const username = Cookies.get("username");
//   console.log(username);
//   const { language, setLanguage, t } = useTranslation();
//   const { toast } = useToast();
//   const [email, setEmail] = useState<string>("");
//   const [name, setName] = useState<string>("");
//   const [telegramLinkUrl, setTelegramLinkUrl] = useState<string | null>(null);
//   const subscriptionError = (location.state as { subscriptionError?: boolean })
//     ?.subscriptionError;

//   const handleChangeLanguage = (lang: "ru" | "uz") => {
//     setLanguage(lang);
//   };

//   const handleLogout = () => {
//     Cookies.remove("user");
//     window.location.reload();
//   };

//   const handleBackWithReload = () => {
//     navigate("/");
//     window.location.reload();
//   };

//   const handlePlanClick = (planName: string) => {
//     if (planName.toLowerCase() === "standard") {
//       return;
//     }
//     navigate(`/plan/${planName.toLowerCase()}`);
//   };

//   useEffect(() => {
//     const userData = Cookies.get("user");
//     if (userData) {
//       try {
//         const parsedUser = JSON.parse(userData);
//         setEmail(parsedUser.email || "");
//         setName(parsedUser.first_name || parsedUser.email.split("@")[0] || "");
//       } catch (err) {
//         console.error("Failed to parse user cookie:", err);
//       }
//     }
//   }, []);

//   useEffect(() => {
//     const fetchTelegramLink = async () => {
//       if (isTelegramMiniApp()) return;

//       try {
//         const linkData = await getTelegramLinkURL();
//         setTelegramLinkUrl(linkData.deep_link);
//       } catch (error) {
//         console.log("Could not fetch Telegram link:", error);
//       }
//     };

//     fetchTelegramLink();
//   }, []);

//   const handleGetTelegramLink = async () => {
//     try {
//       const linkData = await getTelegramLinkURL();
//       setTelegramLinkUrl(linkData.deep_link);
//       toast({
//         title: "Telegram havolasi yaratildi",
//         description: "Havolani ochib, Telegram akkauntingizni bog'lang",
//       });
//     } catch (error: any) {
//       toast({
//         variant: "destructive",
//         title: "Xato",
//         description: error.message || "Havola yaratishda xatolik",
//       });
//     }
//   };

//   const plans = [
//     {
//       name: "Basic",
//       price: "0",
//       isFree: true,
//       disabled: true,
//       period: "month",
//       features: ["plan.170 recipes", "plan.Shopping list"],
//       color: "border-muted-foreground/50",
//       buttonVariant: "outline" as const,
//       buttonText: "Current Plan",
//       buttonClass: "bg-background text-muted-foreground border-muted-foreground/50",
//     },
//     {
//       name: "Standard",
//       price: "399",
//       period: "month",
//       disabled: false,
//       features: [
//         "plan.170 recipes",
//         "plan.30 healthy recipes",
//         "plan.AI chat consultant",
//         "plan.Ingredient search",
//       ],
//       color: "border-primary",
//       buttonVariant: "default" as const,
//       buttonText: "Upgrade Now",
//       buttonClass: "bg-primary text-primary-foreground hover:bg-primary/90",
//     },
//     {
//       name: "Healthy",
//       price: "599",
//       period: "month",
//       popular: true,
//       features: [
//         "plan.170 recipes",
//         "plan.50 premium recipes",
//         "plan.30 healthy recipes",
//         "plan.AI chat consultant",
//         "plan.Ingredient search",
//         "plan.Shopping list",
//         "plan.Meal plan",
//       ],
//       color: "border-amber-500 ring-2 ring-amber-500/20",
//       buttonVariant: "default" as const,
//       buttonText: "Upgrade Now",
//       buttonClass: "bg-gradient-to-r from-amber-500 to-yellow-500 text-white hover:from-amber-600 hover:to-yellow-600 shadow-lg",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-background">
//       {subscriptionError && (
//         <div className="container px-4 pt-4">
//           <div className="bg-red-100 text-red-800 p-4 rounded">
//             {t("profile.invalidSubscription")}
//           </div>
//         </div>
//       )}
//       <div className="border-b border-border bg-white/70 backdrop-blur-sm">
//   {/* HEADER */}
//   <div className="container px-4 py-4 flex justify-between items-center">
//     <div className="">
//       <p className="text-xl font-semibold">
//         {name ? `${t("profile.hello")} ${name}!` : "Loading..."}
//       </p>
//       <p className="text-sm text-muted-foreground mt-1">
//         {t("profile.email")}: {email}
//       </p>
//     </div>

//     <Select defaultValue={language} onValueChange={handleChangeLanguage}>
//       <SelectTrigger className="w-40 flex items-center">
//         <Globe className="w-4 h-4 mr-1" />
//         <SelectValue />
//       </SelectTrigger>
//       <SelectContent>
//         <SelectItem value="ru">🇷🇺 Русский</SelectItem>
//         <SelectItem value="uz">🇺🇿 O‘zbekcha</SelectItem>
//       </SelectContent>
//     </Select>
//   </div>

//   {/* EMAIL LINKING FOR TELEGRAM MINI APP */}
//   {isTelegramMiniApp() && (
//     <div className="container px-4 py-4">
//       <EmailLinking currentEmail={email} />
//     </div>
//   )}

//   {/* TELEGRAM LINKING FOR WEB USERS */}
//   {!isTelegramMiniApp() && (
//     <div className="container px-4 py-4 max-w-xl mx-auto">
//       <Card className="shadow-sm border border-gray-200 rounded-2xl">
//         <CardContent className="pt-6">
//           {!telegramLinkUrl ? (
//             <div className="text-center space-y-4 py-2">
//               <p className="text-sm text-muted-foreground">
//                 {t("profile.telegramInstructions")}
//               </p>
//               <Button
//                 onClick={handleGetTelegramLink}
//                 variant="outline"
//                 className="rounded-xl w-full py-2"
//               >
//                 {t("profile.connectTelegram")}
//               </Button>
//             </div>
//           ) : (
//             <div className="text-center space-y-4 py-2">
//               <p className="text-sm text-muted-foreground">
//                 {t("profile.telegramLinkInstructions")}
//               </p>

//               <Button
//                 asChild
//                 className="rounded-xl w-full py-2"
//                 onClick={() => window.open(telegramLinkUrl, "_blank")}
//               >
//                 <a href={telegramLinkUrl} target="_blank" rel="noopener noreferrer">
//                   {t("profile.openInTelegram")}
//                 </a>
//               </Button>

//               <p className="text-xs text-muted-foreground">
//                 {t("profile.linkTimeLimit")}
//               </p>
//             </div>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   )}

//   {/* BOTTOM BUTTONS */}
//   <div className="container px-4 mt-4 flex gap-3 justify-between pb-4">
//     <Button
//       onClick={handleLogout}
//       className="bg-green-600 px-4 py-2 rounded-xl text-white hover:bg-green-700 flex-1 sm:flex-none"
//     >
//       {t("nav.logout")}
//     </Button>

//     <Button
//       onClick={handleBackWithReload}
//       className="bg-gray-100 px-4 py-2 rounded-xl text-gray-800 hover:bg-gray-200 border flex-1 sm:flex-none"
//     >
//       {t("common.back")}
//     </Button>
//   </div>
// </div>


//       <div className="container px-4 pt-8 pb-24">
//         <div className="text-center mb-8">
//           <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
//             {t("profile.choosePlan")}
//           </h1>
//           <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
//             {t("profile.description")}
//           </p>
//         </div>

//         <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
//           {plans.map((plan, index) => (
//             <Card
//               key={plan.name}
//               className={`relative ${plan.color} ${
//                 plan.popular ? "scale-105 shadow-xl" : "shadow-md"
//               } transition-all duration-300 hover:scale-105 hover:shadow-xl`}
//             >
//               {plan.popular && (
//                 <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-amber-500 text-white border-0 px-4 py-1">
//                   <Star className="w-3 h-3 mr-1 fill-current" />
//                   {t("profile.recommended")}
//                 </Badge>
//               )}
//               <CardHeader className="text-center pb-4">
//                 <CardTitle className="text-xl font-serif font-bold mb-2 ">
//                   {plan.name}
//                 </CardTitle>
//                 <div className="flex items-baseline justify-center gap-2">
//                   {plan.name === "Standard" ? (
//                     <>
//                       <span className="text-3xl font-bold text-primary line-through">
//                         ₽{plan.price}
//                       </span>
//                       <span className="text-3xl text-primary">/</span>

//                       <span className="text-3xl font-bold text-red-600">
//                         Free
//                       </span>
//                     </>
//                   ) : plan.isFree ? (
//                     <>
//                       <span className="text-3xl font-bold text-primary">
//                         {plan.price}
//                       </span>
//                     </>
//                   ) : (
//                     <>
//                       <span className="text-3xl font-bold text-primary">
//                         ₽{plan.price}
//                       </span>
//                       <span className="text-3xl text-primary">/</span>
//                       <span className="text-muted-foreground text-2xl">
//                         {t("plan.period")}
//                       </span>
//                     </>
//                   )}
//                 </div>
//               </CardHeader>

//               <CardContent className="pb-6">
//                 <ul className="space-y-3">
//                   {plan.features.map((feature, featureIndex) => (
//                     <li key={featureIndex} className="flex items-start gap-3">
//                       <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
//                       <span className="text-foreground">{t(feature)}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </CardContent>

//               <CardFooter>
//                 <Button
//                   className={`w-full ${plan.buttonClass || ""}`}
//                   variant={plan.buttonVariant}
//                   size="lg"
//                   disabled={plan.disabled}
//                   onClick={() =>
//                     !plan.disabled &&
//                     navigate(`/plan/${plan.name.toLowerCase()}`)
//                   }
//                 >
//                   {t("plan.buttonText")}
//                 </Button>
//               </CardFooter>
//             </Card>
//           ))}
//         </div>

//         <div className="text-center mt-12">
//           <p className="text-muted-foreground text-sm">{t("plan.week")}</p>
//         </div>
//       </div>

//       <MobileBottomNavbar />
//     </div>
//   );
// };

// export default Profile;

////////////////////////////////////////////////////////////////////////////////////////////////

import { useEffect, useState } from "react";
import { Check, Star, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import Cookies from "js-cookie";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTranslation } from "@/contexts/TranslationContext";
import MobileBottomNavbar from "@/components/MobileBottomNavbar";
import EmailLinking from "@/components/EmailLinking";
import { isTelegramMiniApp, getTelegramLinkURL, authFetch, getAccessToken } from "@/utils/auth";
import { useToast } from "@/hooks/use-toast";

const Profile = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const username = Cookies.get("username");
  console.log(username);
  const { language, setLanguage, t } = useTranslation();
  const { toast } = useToast();
  const [email, setEmail] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [telegramId, setTelegramId] = useState<string | null>(null);
  const [telegramLinkUrl, setTelegramLinkUrl] = useState<string | null>(null);
  const subscriptionError = (location.state as { subscriptionError?: boolean })
    ?.subscriptionError;

  const handleChangeLanguage = (lang: "ru" | "uz") => {
    setLanguage(lang);
  };

  const handleLogout = () => {
    Cookies.remove("user");
    window.location.reload();
  };

  const handleBackWithReload = () => {
    navigate("/");
    window.location.reload();
  };

  const handlePlanClick = (planName: string) => {
    if (planName.toLowerCase() === "standard") {
      return;
    }
    navigate(`/plan/${planName.toLowerCase()}`);
  };

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        // ✅ TO'G'RI ENDPOINT: /api/profile/ (o'z profilini olish)
        console.log("📡 Fetching user profile from backend...");
        console.log("🔑 Using endpoint: /api/profile/");
        console.log("🔑 Current token:", getAccessToken()?.substring(0, 30) + "...");
        
        const response = await authFetch("profile/");
        console.log("📡 Response status:", response.status);
        
        if (response.ok) {
          const userData = await response.json();
          console.log("✅ User data from backend:", userData);
          console.log("🔍 Checking telegram_id in response:", {
            telegram_id: userData.telegram_id,
            telegramId: userData.telegramId,
            telegram: userData.telegram,
            fullData: userData
          });
          
          // Email
          setEmail(userData.email || "");
          
          // First name
          const firstName = userData.first_name || 
                           userData.name || 
                           userData.username ||
                           (userData.email ? userData.email.split("@")[0] : "");
          setName(firstName || "User");
          console.log("👤 Name set to:", firstName);
          
          // ✅ TELEGRAM ID - Barcha mumkin bo'lgan variantlarni tekshirish
          const tgId = userData.telegram_id || userData.telegramId || userData.telegram?.id || null;
          
          if (tgId) {
            console.log("✅ Telegram ID found:", tgId);
            setTelegramId(String(tgId));
            
            // ✅ Cookie'ga saqlash
            const cookieData = Cookies.get("user");
            if (cookieData) {
              try {
                const existingUser = JSON.parse(cookieData);
                const updatedUser = { 
                  ...existingUser, 
                  telegram_id: String(tgId),
                  first_name: firstName 
                };
                Cookies.set("user", JSON.stringify(updatedUser), { 
                  expires: 7,
                  path: '/',
                  sameSite: 'Lax'
                });
                console.log("✅ Cookie updated with telegram_id:", tgId);
              } catch (e) {
                console.error("Failed to update cookie:", e);
              }
            }
          } else {
            console.log("⚠️ No telegram_id in response - user has not linked Telegram");
            setTelegramId(null);
          }
          
          return; // Backend'dan olgandan keyin Cookie'ga bormaslik
        } else {
          console.warn("⚠️ Backend response not OK:", response.status);
          const errorText = await response.text();
          console.error("❌ Error response:", errorText);
        }
      } catch (error) {
        console.error("❌ Failed to fetch from backend:", error);
      }
      
      // Fallback: Cookie'dan (agar backend ishlamasa)
      console.log("🔄 Using data from Cookie...");
      const cookieData = Cookies.get("user");
      if (cookieData) {
        try {
          const parsedUser = JSON.parse(cookieData);
          console.log("📦 Cookie data:", parsedUser);
          
          setEmail(parsedUser.email || "");
          
          const firstName = parsedUser.first_name || 
                           parsedUser.name || 
                           parsedUser.username ||
                           (parsedUser.email ? parsedUser.email.split("@")[0] : "");
          setName(firstName || "User");
          
          // Telegram ID
          if (parsedUser.telegram_id) {
            console.log("✅ Telegram ID from cookie:", parsedUser.telegram_id);
            setTelegramId(String(parsedUser.telegram_id));
          } else if (parsedUser.email && parsedUser.email.includes("telegram_")) {
            const match = parsedUser.email.match(/telegram_(\d+)@/);
            if (match) {
              console.log("✅ Telegram ID from email:", match[1]);
              setTelegramId(match[1]);
            }
          } else {
            console.log("⚠️ No telegram_id found in cookie");
            setTelegramId(null);
          }
        } catch (err) {
          console.error("❌ Failed to parse cookie:", err);
        }
      } else {
        console.warn("⚠️ No user cookie found");
      }
    };
    
    fetchUserProfile();
  }, []);

  useEffect(() => {
    const fetchTelegramLink = async () => {
      if (isTelegramMiniApp()) {
        console.log("📱 Running in Telegram Mini App - skipping link");
        return;
      }
      
      // Agar telegram_id bor bo'lsa, link so'ramaslik
      if (telegramId) {
        console.log("✅ Telegram already linked (ID:", telegramId, ") - skipping link request");
        return;
      }

      console.log("🔗 No Telegram ID found - user needs to link Telegram");
      // Link so'ramaslik, faqat tugmada "Telegram akkauntini bog'lash" ko'rsatish
    };

    // Faqat telegramId o'zgarganda tekshirish
    fetchTelegramLink();
  }, [telegramId]);

  const handleGetTelegramLink = async () => {
    console.log("🔗 User clicked 'Link Telegram' button");
    
    try {
      setTelegramLinkUrl(null); // Eski linkni tozalash
      
      const linkData = await getTelegramLinkURL();
      console.log("✅ Telegram link generated:", linkData.deep_link);
      
      setTelegramLinkUrl(linkData.deep_link);
      
      toast({
        title: t("profile.telegramLinkCreated"),
        description: t("profile.telegramLinkInstructions2"),
      });
      
      // Havolani yangi tabda ochish
      window.open(linkData.deep_link, "_blank");
    } catch (error: any) {
      console.error("❌ Failed to get Telegram link:", error);
      
      // Agar allaqachon bog'langan bo'lsa
      if (error.message?.toLowerCase().includes("already linked")) {
        toast({
          title: t("profile.telegramAlreadyLinked"),
          description: t("profile.telegramLinkReload"),
        });
        
        // Sahifani yangilash
        setTimeout(() => window.location.reload(), 1500);
      } else {
        toast({
          variant: "destructive",
          title: "Xato",
          description: error.message || "Havola yaratishda xatolik",
        });
      }
    }
  };

  const plans = [
    {
      name: "Basic",
      price: "0",
      isFree: true,
      disabled: true,
      period: "month",
      features: ["plan.170 recipes", "plan.Shopping list"],
      color: "border-muted-foreground/50",
      buttonVariant: "outline" as const,
      buttonText: "Current Plan",
      buttonClass: "bg-background text-muted-foreground border-muted-foreground/50",
    },
    {
      name: "Standard",
      price: "399",
      period: "month",
      disabled: false,
      features: [
        "plan.170 recipes",
        "plan.30 healthy recipes",
        "plan.AI chat consultant",
        "plan.Ingredient search",
      ],
      color: "border-primary",
      buttonVariant: "default" as const,
      buttonText: "Upgrade Now",
      buttonClass: "bg-primary text-primary-foreground hover:bg-primary/90",
    },
    {
      name: "Healthy",
      price: "599",
      period: "month",
      popular: true,
      features: [
        "plan.170 recipes",
        "plan.50 premium recipes",
        "plan.30 healthy recipes",
        "plan.AI chat consultant",
        "plan.Ingredient search",
        "plan.Shopping list",
        "plan.Meal plan",
      ],
      color: "border-amber-500 ring-2 ring-amber-500/20",
      buttonVariant: "default" as const,
      buttonText: "Upgrade Now",
      buttonClass: "bg-gradient-to-r from-amber-500 to-yellow-500 text-white hover:from-amber-600 hover:to-yellow-600 shadow-lg",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {subscriptionError && (
        <div className="container px-4 pt-4">
          <div className="bg-red-100 text-red-800 p-4 rounded">
            {t("profile.invalidSubscription")}
          </div>
        </div>
      )}
      <div className="border-b border-border">
        <div className="container px-4 py-4 pb-0 flex justify-between items-center">
          <div className="profile-gmail text-lg font-semibold">
            {name ? `${t("profile.hello")} ${name}!` : "Loading..."}
          </div>
          <Select defaultValue={language} onValueChange={handleChangeLanguage}>
            <SelectTrigger className="w-40">
              <Globe className="w-5 h-5 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ru">🇷🇺 Русский</SelectItem>
              <SelectItem value="uz">🇺🇿 Uzbek</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="container px-4 pb-1">
          <p className="text-sm text-muted-foreground">{t("profile.email")}: {email}</p>
        </div>
        
        {/* Email Linking for Telegram users */}
        {isTelegramMiniApp() && (
          <div className="container px-4 py-4">
            <EmailLinking currentEmail={email} />
          </div>
        )}

        {/* Telegram Linking for web users */}
        {!isTelegramMiniApp() && (
          <div className="container px-4 py-4 max-w-xl mx-auto">
            <Card className="shadow-sm border border-green-500 rounded-2xl">
              <CardContent className="pt-6">
                {telegramId ? (
                  // ✅ Telegram allaqachon ulangan
                  <div className="flex items-center gap-3 py-2">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                      <svg className="w-6 h-6 m-auto text-green-600" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-lg font-medium text-green-600">{t("profile.connectedTelegram")}</p>
                      {/* <p className="text-xs text-muted-foreground">Telegram ID: {telegramId}</p> */}
                    </div>
                  </div>
                ) : (
                  // ❌ Telegram bog'lanmagan
                  <div className="text-center space-y-4 py-2">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <svg className="w-5 h-5 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                      </svg>
                      <p className="text-sm font-medium text-foreground">
                        {t("profile.notConnectedTelegram")}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {t("profile.telegramInstructions")}
                    </p>
                    
                    {!telegramLinkUrl ? (
                      // Link generatsiya qilish tugmasi
                      <Button
                        onClick={handleGetTelegramLink}
                        className="rounded-xl w-full py-2 bg-blue-500 hover:bg-blue-600"
                      >
                        🔗 {t("profile.connectTelegram")}
                      </Button>
                    ) : (
                      // Havola olingan, ochish tugmasi
                      <div className="space-y-3">
                        <Button
                          onClick={() => window.open(telegramLinkUrl, "_blank")}
                          className="rounded-xl w-full py-2 bg-blue-500 hover:bg-blue-600"
                        >
                          {t("profile.openInTelegram")}
                        </Button>
                        <p className="text-xs text-muted-foreground">
                          ⏰ {t("profile.linkTimeLimit")}
                        </p>
                        <Button
                          onClick={handleGetTelegramLink}
                          variant="outline"
                          size="sm"
                          className="w-full text-xs"
                        >
                          🔄 {t("profile.newTelegramLink")}
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
        
        <div className="container px-4 flex justify-between">
          <Button
            onClick={handleLogout}
            className="bg-green-600 p-2 rounded-xl mb-2 text-white hover:bg-green-700"
          >
            {t("nav.logout")}
          </Button>
          <Button
            onClick={handleBackWithReload}
            className="bg-green-600 p-2 mb-2 rounded-xl text-white hover:bg-green-700"
          >
            {t("common.back")}
          </Button>
        </div>
      </div>

      <div className="container px-4 pt-8 pb-24">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            {t("profile.choosePlan")}
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t("profile.description")}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={plan.name}
              className={`relative ${plan.color} ${
                plan.popular ? "scale-105 shadow-xl" : "shadow-md"
              } transition-all duration-300 hover:scale-105 hover:shadow-xl`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-amber-500 text-white border-0 px-4 py-1">
                  <Star className="w-3 h-3 mr-1 fill-current" />
                  {t("profile.recommended")}
                </Badge>
              )}
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-xl font-serif font-bold mb-2 ">
                  {plan.name}
                </CardTitle>
                <div className="flex items-baseline justify-center gap-2">
                  {plan.name === "Standard" ? (
                    <>
                      <span className="text-3xl font-bold text-primary line-through">
                        ₽{plan.price}
                      </span>
                      <span className="text-3xl text-primary">/</span>

                      <span className="text-3xl font-bold text-red-600">
                        Free
                      </span>
                    </>
                  ) : plan.isFree ? (
                    <>
                      <span className="text-3xl font-bold text-primary">
                        {plan.price}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="text-3xl font-bold text-primary">
                        ₽{plan.price}
                      </span>
                      <span className="text-3xl text-primary">/</span>
                      <span className="text-muted-foreground text-2xl">
                        {t("plan.period")}
                      </span>
                    </>
                  )}
                </div>
              </CardHeader>

              <CardContent className="pb-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{t(feature)}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  className={`w-full ${plan.buttonClass || ""}`}
                  variant={plan.buttonVariant}
                  size="lg"
                  disabled={plan.disabled}
                  onClick={() =>
                    !plan.disabled &&
                    navigate(`/plan/${plan.name.toLowerCase()}`)
                  }
                >
                  {t("plan.buttonText")}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground text-sm">{t("plan.week")}</p>
        </div>
      </div>

      <MobileBottomNavbar />
    </div>
  );
};

export default Profile;