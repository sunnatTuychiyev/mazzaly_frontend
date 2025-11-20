// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { Toaster } from "@/components/ui/toaster";
// import { TranslationProvider } from "@/contexts/TranslationContext";

// // Sahifalar
// import Index from "@/pages/Index";
// import RecipePage from "@/pages/RecipePage";
// import ShoppingListPage from "@/pages/ShoppingListPage";
// import SearchByIngredientsPage from "@/pages/SearchByIngredientsPage";
// import NutritionExpertsPage from "@/pages/NutritionExpertsPage";
// import ExpertProfilePage from "@/pages/ExpertProfilePage";
// import ConsultationRequestPage from "@/pages/ConsultationRequestPage";
// import NutritionChatPage from "@/pages/NutritionChatPage";
// import UserDashboardPage from "@/pages/UserDashboardPage";
// import MealPlannerPage from "@/pages/MealPlannerPage";
// import AuthPage from "@/pages/AuthPage";
// import NotFound from "@/pages/NotFound";
// import Profile from "@/pages/Profile";

// // Guardlar
// import ProtectedRoute from "@/components/ProtectedRoute";
// import PublicOnlyRoute from "@/components/PublicOnlyRoute";

// // Modal
// import LanguageModal from "@/components/LanguageSelector";

// // AI chat
// import AIChatFloatingButton from "@/components/AIChatFloatingButton";
// import PlanDetail from "./pages/planDetail";

// const queryClient = new QueryClient();

// const App = () => {
//   return (
//     <QueryClientProvider client={queryClient}>
//       <TranslationProvider>
//         <TooltipProvider>
//           <BrowserRouter>
//             <Routes>
//               <Route
//                 path="/login"
//                 element={
//                   <PublicOnlyRoute>
//                     <AuthPage />
//                   </PublicOnlyRoute>
//                 }
//               />

//               <Route path="/" element={<Index />} />
//               <Route
//                 path="/search-by-ingredients"
//                 element={<SearchByIngredientsPage />}
//               />
//               <Route
//                 path="/nutrition-experts"
//                 element={<NutritionExpertsPage />}
//               />
//               <Route path="/expert/:id" element={<ExpertProfilePage />} />

//               <Route
//                 path="/recipe/:id"
//                 element={
//                   <ProtectedRoute>
//                     <RecipePage />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/shopping-list"
//                 element={
//                   <ProtectedRoute>
//                     <ShoppingListPage />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/planner"
//                 element={
//                   <ProtectedRoute requireSubscription={["healthy", "premium"]}>
//                     <MealPlannerPage />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/consultation-request/:expertId"
//                 element={
//                   <ProtectedRoute>
//                     <ConsultationRequestPage />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/dashboard"
//                 element={
//                   <ProtectedRoute>
//                     <UserDashboardPage />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/nutrition-chat"
//                 element={
//                   <ProtectedRoute>
//                     <NutritionChatPage />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/profile"
//                 element={
//                   <ProtectedRoute>
//                     <Profile />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route path="/plan/:planName" element={<PlanDetail />} />

//               <Route path="*" element={<NotFound />} />
//             </Routes>

//             {/* Til tanlash modali */}
//             <LanguageModal />

//             {/* AI button */}
//             <AIChatFloatingButton />
//             <Sonner position="top-right" />
//             <Toaster />
//           </BrowserRouter>
//         </TooltipProvider>
//       </TranslationProvider>
//     </QueryClientProvider>
//   );
// };

// export default App;

/////////////////////////////////////////////////////////////////////

// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { Toaster } from "@/components/ui/toaster";
// import { TranslationProvider } from "@/contexts/TranslationContext";

// // Pages
// import Index from "@/pages/Index";
// import RecipePage from "@/pages/RecipePage";
// import ShoppingListPage from "@/pages/ShoppingListPage";
// import SearchByIngredientsPage from "@/pages/SearchByIngredientsPage";
// import NutritionExpertsPage from "@/pages/NutritionExpertsPage";
// import ExpertProfilePage from "@/pages/ExpertProfilePage";
// import ConsultationRequestPage from "@/pages/ConsultationRequestPage";
// import NutritionChatPage from "@/pages/NutritionChatPage";
// import UserDashboardPage from "@/pages/UserDashboardPage";
// import MealPlannerPage from "@/pages/MealPlannerPage";
// import AuthPage from "@/pages/AuthPage";
// import NotFound from "@/pages/NotFound";
// import Profile from "@/pages/Profile";

// // Guardlar
// import ProtectedRoute from "@/components/ProtectedRoute";
// import PublicOnlyRoute from "@/components/PublicOnlyRoute";

// // Modal and other
// import LanguageModal from "@/components/LanguageSelector";
// import AIChatFloatingButton from "@/components/AIChatFloatingButton";
// import PlanDetail from "./pages/planDetail";

// const queryClient = new QueryClient();

// const App = () => {
//   return (
//     <QueryClientProvider client={queryClient}>
//       <TranslationProvider>
//         <TooltipProvider>
//           <BrowserRouter>
//             <Routes>
//               <Route
//                 path="/login"
//                 element={
//                   <PublicOnlyRoute>
//                     <AuthPage />
//                   </PublicOnlyRoute>
//                 }
//               />

//               <Route path="/" element={<Index />} />
//               <Route path="/search-by-ingredients" element={<SearchByIngredientsPage />} />
//               <Route path="/nutrition-experts" element={<NutritionExpertsPage />} />
//               <Route path="/expert/:id" element={<ExpertProfilePage />} />

//               <Route
//                 path="/recipe/:id"
//                 element={
//                   <ProtectedRoute>
//                     <RecipePage />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="/shopping-list"
//                 element={
//                   <ProtectedRoute>
//                     <ShoppingListPage />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="/planner"
//                 element={
//                   <ProtectedRoute
//                     requireSubscription={["healthy", "premium"]}
//                     probeUrl="meal-plan/"
//                   >
//                     <MealPlannerPage />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="/consultation-request/:expertId"
//                 element={
//                   <ProtectedRoute>
//                     <ConsultationRequestPage />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/dashboard"
//                 element={
//                   <ProtectedRoute>
//                     <UserDashboardPage />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/nutrition-chat"
//                 element={
//                   <ProtectedRoute>
//                     <NutritionChatPage />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/profile"
//                 element={
//                   <ProtectedRoute>
//                     <Profile />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route path="/plan/:planName" element={<PlanDetail />} />

//               <Route path="*" element={<NotFound />} />
//             </Routes>

//             <LanguageModal />
//             <AIChatFloatingButton />
//             <Sonner position="top-right" />
//             <Toaster />
//           </BrowserRouter>
//         </TooltipProvider>
//       </TranslationProvider>
//     </QueryClientProvider>
//   );
// };

// export default App;

//////////////////////////////////////////////////////////////////////
// App.tsx
// import { useEffect, useState } from "react";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   useNavigate,
//   useLocation,
// } from "react-router-dom";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { Toaster } from "@/components/ui/toaster";
// import { TranslationProvider } from "@/contexts/TranslationContext";

// // Pages
// import Index from "@/pages/Index";
// import RecipePage from "@/pages/RecipePage";
// import ShoppingListPage from "@/pages/ShoppingListPage";
// import SearchByIngredientsPage from "@/pages/SearchByIngredientsPage";
// import NutritionExpertsPage from "@/pages/NutritionExpertsPage";
// import ExpertProfilePage from "@/pages/ExpertProfilePage";
// import ConsultationRequestPage from "@/pages/ConsultationRequestPage";
// import NutritionChatPage from "@/pages/NutritionChatPage";
// import UserDashboardPage from "@/pages/UserDashboardPage";
// import MealPlannerPage from "@/pages/MealPlannerPage";
// import AuthPage from "@/pages/AuthPage";
// import NotFound from "@/pages/NotFound";
// import Profile from "@/pages/Profile";

// // Guardlar
// import ProtectedRoute from "@/components/ProtectedRoute";
// import PublicOnlyRoute from "@/components/PublicOnlyRoute";

// // Modal and other
// import LanguageModal from "@/components/LanguageSelector";
// import AIChatFloatingButton from "@/components/AIChatFloatingButton";
// import PlanDetail from "./pages/planDetail";

// // Telegram utilities
// import {
//   isTelegramMiniApp,
//   loginWithTelegram,
//   getAccessToken,
// } from "@/utils/auth";
// import { initTelegramMiniApp } from "@/utils/telegram";

// const queryClient = new QueryClient();

// const TelegramAuthHandler = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [isAuthenticating, setIsAuthenticating] = useState(false);

//   useEffect(() => {
//     const handleTelegramAuth = async () => {
//       // ⚠️ FAQAT Telegram Mini App'da ishlash
//       if (!isTelegramMiniApp()) {
//         console.log("🌐 Not in Telegram Mini App - Skipping Telegram auth");
//         return;
//       }

//       console.log("📱 Telegram Mini App detected");

//       // Agar allaqachon token bor bo'lsa, auth qilmaslik
//       const token = getAccessToken();
//       if (token) {
//         console.log("✅ Token already exists - Skipping auth");
//         return;
//       }

//       // Agar allaqachon auth qilinayotgan bo'lsa
//       if (isAuthenticating) {
//         console.log("⏳ Already authenticating...");
//         return;
//       }

//       setIsAuthenticating(true);
//       console.log("🔐 Starting Telegram authentication...");

//       try {
//         const result = await loginWithTelegram();
//         if (result) {
//           console.log("✅ Telegram authentication successful:", result.user);
//           // Redirect to home or intended page
//           const next = new URLSearchParams(location.search).get("next");
//           navigate(next || "/", { replace: true });
//         }
//       } catch (error) {
//         console.error("❌ Telegram authentication failed:", error);
//         // Mini App'da login sahifasi yo'q, shuning uchun bosh sahifaga yo'naltirish
//         navigate("/", { replace: true });
//       } finally {
//         setIsAuthenticating(false);
//       }
//     };

//     // Small delay to ensure Telegram SDK is loaded
//     const timer = setTimeout(() => {
//       handleTelegramAuth();
//     }, 100);

//     return () => clearTimeout(timer);
//   }, [navigate, location.pathname, location.search, isAuthenticating]);

//   return null;
// };

// const App = () => {
//   // Initialize Telegram Mini App on mount
//   useEffect(() => {
//     if (isTelegramMiniApp()) {
//       initTelegramMiniApp();
//     }
//   }, []);

//   return (
//     <QueryClientProvider client={queryClient}>
//       <TranslationProvider>
//         <TooltipProvider>
//           <BrowserRouter>
//             <TelegramAuthHandler />
//             <Routes>
//               <Route
//                 path="/login"
//                 element={
//                   <PublicOnlyRoute>
//                     <AuthPage />
//                   </PublicOnlyRoute>
//                 }
//               />

//               <Route path="/" element={<Index />} />
//               <Route path="/search-by-ingredients" element={<SearchByIngredientsPage />} />
//               <Route path="/nutrition-experts" element={<NutritionExpertsPage />} />
//               <Route path="/expert/:id" element={<ExpertProfilePage />} />

//               <Route
//                 path="/recipe/:id"
//                 element={
//                   <ProtectedRoute>
//                     <RecipePage />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="/shopping-list"
//                 element={
//                   <ProtectedRoute>
//                     <ShoppingListPage />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="/planner"
//                 element={
//                   <ProtectedRoute
//                     requireSubscription={["healthy", "premium"]}
//                     probeUrl="meal-plan/"
//                   >
//                     <MealPlannerPage />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="/consultation-request/:expertId"
//                 element={
//                   <ProtectedRoute>
//                     <ConsultationRequestPage />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/dashboard"
//                 element={
//                   <ProtectedRoute>
//                     <UserDashboardPage />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/nutrition-chat"
//                 element={
//                   <ProtectedRoute>
//                     <NutritionChatPage />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/profile"
//                 element={
//                   <ProtectedRoute>
//                     <Profile />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route path="/plan/:planName" element={<PlanDetail />} />

//               <Route path="*" element={<NotFound />} />
//             </Routes>

//             <LanguageModal />
//             <AIChatFloatingButton />
//             <Sonner position="top-right" />
//             <Toaster />
//           </BrowserRouter>
//         </TooltipProvider>
//       </TranslationProvider>
//     </QueryClientProvider>
//   );
// };

// export default App;

//////////////////////////////////////////////////////////////////////

import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TranslationProvider } from "@/contexts/TranslationContext";

// Pages
import Index from "@/pages/Index";
import RecipePage from "@/pages/RecipePage";
import ShoppingListPage from "@/pages/ShoppingListPage";
import SearchByIngredientsPage from "@/pages/SearchByIngredientsPage";
import NutritionExpertsPage from "@/pages/NutritionExpertsPage";
import ExpertProfilePage from "@/pages/ExpertProfilePage";
import ConsultationRequestPage from "@/pages/ConsultationRequestPage";
import NutritionChatPage from "@/pages/NutritionChatPage";
import UserDashboardPage from "@/pages/UserDashboardPage";
import MealPlannerPage from "@/pages/MealPlannerPage";
import AuthPage from "@/pages/AuthPage";
import NotFound from "@/pages/NotFound";
import Profile from "@/pages/Profile";

// Guardlar
import ProtectedRoute from "@/components/ProtectedRoute";
import PublicOnlyRoute from "@/components/PublicOnlyRoute";

// Modal and other
import LanguageModal from "@/components/LanguageSelector";
import AIChatFloatingButton from "@/components/AIChatFloatingButton";
import PlanDetail from "./pages/planDetail";

// Telegram utilities
import {
  isTelegramMiniApp,
  loginWithTelegram,
  getAccessToken,
} from "@/utils/auth";
import { initTelegramMiniApp } from "@/utils/telegram";

const queryClient = new QueryClient();

const TelegramAuthHandler = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [hasAttempted, setHasAttempted] = useState(false);

  useEffect(() => {
    const handleTelegramAuth = async () => {
      // ⚠️ FAQAT Telegram Mini App'da ishlash
      if (!isTelegramMiniApp()) {
        console.log("🌐 Not in Telegram Mini App - Skipping Telegram auth");
        return;
      }

      console.log("📱 Telegram Mini App detected");

      // Agar allaqachon token bor bo'lsa, auth qilmaslik
      const token = getAccessToken();
      if (token) {
        console.log("✅ Token already exists - Skipping auth");
        return;
      }

      // Agar allaqachon attempt qilingan bo'lsa
      if (hasAttempted) {
        console.log("⏭️ Already attempted auth - Skipping");
        return;
      }

      // Agar allaqachon auth qilinayotgan bo'lsa
      if (isAuthenticating) {
        console.log("⏳ Already authenticating...");
        return;
      }

      setIsAuthenticating(true);
      setHasAttempted(true);
      console.log("🔐 Starting Telegram authentication...");

      try {
        const result = await loginWithTelegram();
        if (result) {
          console.log("✅ Telegram authentication successful:", result.user);
          // Redirect to home or intended page
          const next = new URLSearchParams(location.search).get("next");
          navigate(next || "/", { replace: true });
        } else {
          console.warn("⚠️ loginWithTelegram returned null");
        }
      } catch (error) {
        console.error("❌ Telegram authentication failed:", error);
        // Mini App'da login sahifasi yo'q, shuning uchun bosh sahifaga yo'naltirish
        navigate("/", { replace: true });
      } finally {
        setIsAuthenticating(false);
      }
    };

    // Small delay to ensure Telegram SDK is loaded
    const timer = setTimeout(() => {
      handleTelegramAuth();
    }, 100);

    return () => clearTimeout(timer);
  }, []); // ← Faqat component mount'da bir marta

  return null;
};

const App = () => {
  // Initialize Telegram Mini App on mount
  useEffect(() => {
    if (isTelegramMiniApp()) {
      initTelegramMiniApp();
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TranslationProvider>
        <TooltipProvider>
          <BrowserRouter>
            <TelegramAuthHandler />
            <Routes>
              <Route
                path="/login"
                element={
                  <PublicOnlyRoute>
                    <AuthPage />
                  </PublicOnlyRoute>
                }
              />

              <Route path="/" element={<Index />} />
              <Route path="/search-by-ingredients" element={<SearchByIngredientsPage />} />
              <Route path="/nutrition-experts" element={<NutritionExpertsPage />} />
              <Route path="/expert/:id" element={<ExpertProfilePage />} />

              <Route
                path="/recipe/:id"
                element={
                  <ProtectedRoute>
                    <RecipePage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/shopping-list"
                element={
                  <ProtectedRoute>
                    <ShoppingListPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/planner"
                element={
                  <ProtectedRoute
                    requireSubscription={["healthy", "premium"]}
                    probeUrl="meal-plan/"
                  >
                    <MealPlannerPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/consultation-request/:expertId"
                element={
                  <ProtectedRoute>
                    <ConsultationRequestPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <UserDashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/nutrition-chat"
                element={
                  <ProtectedRoute>
                    <NutritionChatPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route path="/plan/:planName" element={<PlanDetail />} />

              <Route path="*" element={<NotFound />} />
            </Routes>

            <LanguageModal />
            <AIChatFloatingButton />
            <Sonner position="top-right" />
            <Toaster />
          </BrowserRouter>
        </TooltipProvider>
      </TranslationProvider>
    </QueryClientProvider>
  );
};

export default App;