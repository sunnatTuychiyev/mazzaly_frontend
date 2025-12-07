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
import { Check, Star, Globe, User } from "lucide-react";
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
import { isTelegramMiniApp, getTelegramLinkURL, authFetch, getAccessToken, logout, getUserCookie, setUserCookie } from "@/utils/auth";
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
  const [subscriptionPlan, setSubscriptionPlan] = useState<string>("");
  const [subscriptionEndDate, setSubscriptionEndDate] = useState<string>("");
  const subscriptionError = (location.state as { subscriptionError?: boolean })
    ?.subscriptionError;

  const handleChangeLanguage = (lang: "ru" | "uz") => {
    setLanguage(lang);
  };

  const handleLogout = () => {
    logout();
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
          
          // ✅ SUBSCRIPTION PLAN AND END DATE
          if (userData.subscription_plan) {
            console.log("✅ Subscription plan found:", userData.subscription_plan);
            setSubscriptionPlan(userData.subscription_plan);
          } else {
            console.log("⚠️ No subscription_plan in response");
            setSubscriptionPlan("");
          }
          
          if (userData.subscriptions && Array.isArray(userData.subscriptions) && userData.subscriptions.length > 0) {
            const activeSubscription = userData.subscriptions.find((sub: any) => sub.is_active);
            if (activeSubscription && activeSubscription.end_date) {
              console.log("✅ Active subscription end_date:", activeSubscription.end_date);
              setSubscriptionEndDate(activeSubscription.end_date);
            } else {
              console.log("⚠️ No active subscription with end_date found");
              setSubscriptionEndDate("");
            }
          } else {
            console.log("⚠️ No subscriptions array in response");
            setSubscriptionEndDate("");
          }
          
          // ✅ TELEGRAM ID - Barcha mumkin bo'lgan variantlarni tekshirish
          const tgId = userData.telegram_id || userData.telegramId || userData.telegram?.id || null;
          
          if (tgId) {
            console.log("✅ Telegram ID found:", tgId);
            setTelegramId(String(tgId));
            
            // ✅ Update storage based on platform
            if (isTelegramMiniApp()) {
              // Update localStorage for Telegram Mini App
              const cookieData = localStorage.getItem("user");
              if (cookieData) {
                try {
                  const existingUser = JSON.parse(cookieData);
                  const updatedUser = { 
                    ...existingUser, 
                    telegram_id: String(tgId),
                    first_name: firstName 
                  };
                  localStorage.setItem("user", JSON.stringify(updatedUser));
                  console.log("✅ localStorage updated with telegram_id:", tgId);
                } catch (e) {
                  console.error("Failed to update localStorage:", e);
                }
              }
            } else {
              // Update cookie for web users
              const userCookie = getUserCookie();
              if (userCookie) {
                try {
                  const updatedUser = { 
                    ...userCookie, 
                    telegram_id: String(tgId),
                    first_name: firstName 
                  };
                  setUserCookie(updatedUser);
                  console.log("✅ Cookie updated with telegram_id:", tgId);
                } catch (e) {
                  console.error("Failed to update cookie:", e);
                }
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
      
      // Fallback to storage if backend fails
      console.warn("⚠️ Backend fetch failed, falling back to storage");
      
      // Get user data from appropriate storage
      let userData = null;
      if (isTelegramMiniApp()) {
        const cookieData = localStorage.getItem("user");
        if (cookieData) {
          try {
            userData = JSON.parse(cookieData);
            console.log("📦 localStorage data:", userData);
          } catch (err) {
            console.error("❌ Failed to parse localStorage:", err);
          }
        }
      } else {
        userData = getUserCookie();
        if (userData) {
          console.log("📦 Cookie data:", userData);
        }
      }
      
      if (userData) {
        setEmail(userData.email || "");
        
        const firstName = userData.first_name || 
                         userData.name || 
                         userData.username ||
                         (userData.email ? userData.email.split("@")[0] : "");
        setName(firstName || "User");
        
        // Telegram ID
        if (userData.telegram_id) {
          console.log("✅ Telegram ID from storage:", userData.telegram_id);
          setTelegramId(String(userData.telegram_id));
        } else if (userData.email && userData.email.includes("telegram_")) {
          const match = userData.email.match(/telegram_(\d+)@/);
          if (match) {
            console.log("✅ Telegram ID from email:", match[1]);
            setTelegramId(match[1]);
          }
        } else {
          console.log("⚠️ No telegram_id found in storage");
          setTelegramId(null);
        }
      } else {
        console.warn("⚠️ No user data found in storage");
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
      features: ["plan.Barcha Standard retseptlar to'plami", "plan.Shopping list"],
      color: "border-muted-foreground/50",
      buttonVariant: "outline" as const,
      buttonText: "Current Plan",
      buttonClass: "bg-background text-muted-foreground border-muted-foreground/50",
    },
    {
      name: "Standard",
      price: "30.000",
      period: "month",
      disabled: false,
      features: [
        "plan.Barcha Standard retseptlar to'plami",
        "plan.Shopping list",
        "plan.Sun'iy intellekt bilan chat",
        "plan.Masalliq orqali retsept topish tizimi",
      ],
      color: "border-primary",
      buttonVariant: "default" as const,
      buttonText: "Upgrade Now",
      buttonClass: "bg-primary text-primary-foreground hover:bg-primary/90",
    },
    {
      name: "Healthy",
      price: "40.000",
      period: "month",
      popular: true,
      features: [
        "plan.Barcha Standard retseptlar to'plami",
        "plan.Shopping list",
        "plan.Sun'iy intellekt bilan chat",
        "plan.Masalliq orqali retsept topish tizimi",
        "plan.Ovqatlanish rejasi",
        "plan.Shopping list",
        "plan.Barcha Sog'lom (healthy) retseptlar to'plami"
      ],
      color: "border-amber-500 ring-2 ring-amber-500/20",
      buttonVariant: "default" as const,
      buttonText: "Upgrade Now",
      buttonClass: "bg-gradient-to-r from-amber-500 to-yellow-500 text-white hover:from-amber-600 hover:to-yellow-600 shadow-lg",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 py-8">
          {subscriptionError && (
            <div className="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
              {t("profile.invalidSubscription")}
            </div>
          )}

          {/* Profile Header */}
          <div className="text-center text-white">
            <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full mx-auto mb-4 flex items-center justify-center">
              <User className="w-12 h-12" />
            </div>
            <h1 className="text-2xl font-bold mb-2">
              {name ? `${t("profile.hello")} ${name}!` : "Loading..."}
            </h1>
            <p className="text-white/80 text-sm">{email}</p>
          </div>

          {/* Language Selector */}
          <div className="flex justify-center mt-6">
            <Select defaultValue={language} onValueChange={handleChangeLanguage}>
              <SelectTrigger className="w-40 bg-white/10 backdrop-blur-sm border-white/20 text-white">
                <Globe className="w-5 h-5 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ru">🇷🇺 Русский</SelectItem>
                <SelectItem value="uz">🇺🇿 Uzbek</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Action Buttons */}
        <div className="max-w-2xl mx-auto">
          <div className="grid grid-cols-2 gap-4">
            <Button
              onClick={handleLogout}
              className="bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white rounded-xl py-4 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd"/>
              </svg>
              {t("nav.logout")}
            </Button>
            <Button
              onClick={handleBackWithReload}
              className="bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white rounded-xl py-4 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd"/>
              </svg>
              {t("common.back")}
            </Button>
          </div>
        </div>

        {/* Compute linking states */}
        {(() => {
          const placeholderEmail = email?.endsWith("@telegram.local");
          const hasTelegram = telegramId !== null;

          // 1️⃣ Show "Connect Telegram" when telegram_id is null and email is not placeholder
          if (!hasTelegram && !placeholderEmail) {
            return (
          <div className="max-w-2xl mx-auto">
            <Card className="shadow-xl border-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-4">
                <div className="flex items-center justify-center gap-3">
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.56c-.21 2.26-1.13 7.74-1.6 10.27-.2 1.08-.59 1.44-.97 1.47-.82.07-1.45-.54-2.23-1.06-1.24-.82-1.94-1.33-3.14-2.13-1.39-.91-.49-1.41.3-2.23.21-.22 3.77-3.46 3.83-3.75.01-.04.01-.18-.07-.26s-.17-.04-.24-.02c-.1.02-1.71 1.09-4.84 3.2-.46.32-.87.47-1.24.47-.41-.01-1.19-.23-1.77-.42-.71-.23-1.28-.35-1.23-.74.03-.2.3-.41.82-.62 3.21-1.4 5.35-2.32 6.43-2.76 3.06-1.27 3.69-1.49 4.11-1.5.09 0 .29.02.42.12.11.09.14.21.16.31-.01.05.01.18 0 .27z"/>
                    </svg>
                  </div>
                  <h3 className="font-bold text-white text-lg">{t("profile.connectTelegram")}</h3>
                </div>
              </div>
              <CardContent className="p-8">
                <div className="text-center space-y-6">
                  <p className="text-gray-600 text-medium">
                    Telegram hisobingizni ulang va barcha imkoniyatlardan foydalaning
                  </p>

                  {!telegramLinkUrl ? (
                    <Button
                      onClick={handleGetTelegramLink}
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl py-4 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                    >
                      <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.56c-.21 2.26-1.13 7.74-1.6 10.27-.2 1.08-.59 1.44-.97 1.47-.82.07-1.45-.54-2.23-1.06-1.24-.82-1.94-1.33-3.14-2.13-1.39-.91-.49-1.41.3-2.23.21-.22 3.77-3.46 3.83-3.75.01-.04.01-.18-.07-.26s-.17-.04-.24-.02c-.1.02-1.71 1.09-4.84 3.2-.46.32-.87.47-1.24.47-.41-.01-1.19-.23-1.77-.42-.71-.23-1.28-.35-1.23-.74.03-.2.3-.41.82-.62 3.21-1.4 5.35-2.32 6.43-2.76 3.06-1.27 3.69-1.49 4.11-1.5.09 0 .29.02.42.12.11.09.14.21.16.31-.01.05.01.18 0 .27z"/>
                      </svg>
                      {t("profile.connectTelegram")}
                    </Button>
                  ) : (
                    <div className="space-y-4">
                      <Button
                        onClick={() => window.open(telegramLinkUrl, "_blank")}
                        className="w-full bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white rounded-xl py-4 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                      >
                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"/>
                        </svg>
                        {t("profile.openInTelegram")}
                      </Button>
                      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                        <p className="text-xs text-amber-700 flex items-center justify-center gap-1">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                          </svg>
                          {t("profile.linkTimeLimit")}
                        </p>
                      </div>
                      <Button
                        onClick={handleGetTelegramLink}
                        variant="outline"
                        className="w-full border-gray-300 text-gray-700 hover:bg-gray-50 rounded-xl py-3"
                      >
                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd"/>
                        </svg>
                        {t("profile.newTelegramLink")}
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
            );
          }

          // 2️⃣ Show "Connect Email" when email is Telegram placeholder (web or mini-app)
          if (placeholderEmail) {
            return (
          <div className="max-w-2xl mx-auto">
            <EmailLinking currentEmail={email} />
          </div>
            );
          }

          // 3️⃣ Fully linked state: show nothing
          return null;
        })()}

        {/* Subscription Info Section */}
        {(subscriptionPlan || subscriptionEndDate) && (
          <div className="max-w-2xl mx-auto">
            <Card className="shadow-xl border-0 bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 overflow-hidden">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-4">
                <div className="flex items-center justify-center gap-2">
                  <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                      <path fillRule="evenodd" d="M4 5a2 2 0 012-2 1 1 0 000 2H6a2 2 0 100 4h2a2 2 0 100-4h-.5a1 1 0 000-2H8a2 2 0 012-2h2a2 2 0 012 2v9a2 2 0 01-2 2H6a2 2 0 01-2-2V5z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <h2 className="text-xl font-bold text-white">
                    {t("profile.currentSubscription")}
                  </h2>
                </div>
              </div>
              <CardContent className="p-8">
                <div className="space-y-6">
                  {subscriptionPlan && (
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-emerald-100">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-500 mb-1">
                            {t("profile.plan")}
                          </p>
                          <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 capitalize">
                            {subscriptionPlan}
                          </p>
                        </div>
                        <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full flex items-center justify-center">
                          <svg className="w-6 h-6 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                            <path fillRule="evenodd" d="M4 5a2 2 0 012-2 1 1 0 000 2H6a2 2 0 100 4h2a2 2 0 100-4h-.5a1 1 0 000-2H8a2 2 0 012-2h2a2 2 0 012 2v9a2 2 0 01-2 2H6a2 2 0 01-2-2V5z" clipRule="evenodd"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {subscriptionEndDate && (
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-orange-100">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-500 mb-1">
                            {t("profile.expiresOn")}
                          </p>
                          <p className="text-xl font-bold text-orange-600">
                            {new Date(subscriptionEndDate).toLocaleDateString(language === "ru" ? "ru-RU" : "uz-UZ", {
                              year: "numeric",
                              month: "long",
                              day: "numeric"
                            })}
                          </p>
                        </div>
                        <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-amber-100 rounded-full flex items-center justify-center">
                          <svg className="w-6 h-6 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Plans Section */}
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {t("profile.choosePlan")}
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {t("profile.description")}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan, index) => (
              <Card
                key={plan.name}
                className={`relative overflow-hidden ${plan.color} ${
                  plan.popular ? "scale-105 shadow-2xl ring-2 ring-amber-300" : "shadow-lg"
                } transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white`}
              >
                {plan.popular && (
                  <div className="absolute -top-1 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-amber-400 to-yellow-500 text-white border-0 px-4 py-1 shadow-lg">
                      <Star className="w-3 h-3 mr-1 fill-current" />
                      {t("profile.your tariff")}
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-4 pt-6">
                  <CardTitle className="text-xl font-bold mb-2 text-gray-800">
                    {plan.name}
                  </CardTitle>
                  <div className="flex items-baseline justify-center gap-2">
                    {plan.name === "Standard" ? (
                      <>
                        {/* <span className="text-3xl font-bold text-gray-400 line-through">
                          {plan.price}UZS
                        </span> */}
                        <span className="text-2xl text-green-600 font-bold">
                          {plan.price} UZS
                        </span>
                      </>
                    ) : plan.isFree ? (
                      <span className="text-3xl font-bold text-gray-800">
                        {plan.price}
                      </span>
                    ) : (
                      <>
                        <span className="text-3xl font-bold text-gray-800">
                          {plan.price} UZS
                        </span>
                        <span className="text-xl text-gray-600">/</span>
                        <span className="text-lg text-gray-600">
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
                        <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{t(feature)}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  <Button
                    className={`w-full rounded-xl py-3 ${plan.buttonClass || ""}`}
                    variant={plan.buttonVariant}
                    size="lg"
                    disabled={plan.disabled}
                    onClick={() =>
                      !plan.disabled &&
                      navigate(`/plan/${plan.name.toLowerCase()}`)
                    }
                  >
                    {plan.name === "Standard" ? "Get Started" : t("plan.buttonText")}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-gray-500 text-sm">{t("plan.week")}</p>
          </div>
        </div>
      </div>

      <MobileBottomNavbar />
    </div>
  );
};

export default Profile;