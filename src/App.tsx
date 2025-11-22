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

import { useEffect, useState, Suspense, lazy } from "react";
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

// Lazy load pages for better performance
const Index = lazy(() => import("@/pages/Index"));
const RecipePage = lazy(() => import("@/pages/RecipePage"));
const ShoppingListPage = lazy(() => import("@/pages/ShoppingListPage"));
const SearchByIngredientsPage = lazy(() => import("@/pages/SearchByIngredientsPage"));
const NutritionExpertsPage = lazy(() => import("@/pages/NutritionExpertsPage"));
const ExpertProfilePage = lazy(() => import("@/pages/ExpertProfilePage"));
const ConsultationRequestPage = lazy(() => import("@/pages/ConsultationRequestPage"));
const NutritionChatPage = lazy(() => import("@/pages/NutritionChatPage"));
const UserDashboardPage = lazy(() => import("@/pages/UserDashboardPage"));
const MealPlannerPage = lazy(() => import("@/pages/MealPlannerPage"));
const AuthPage = lazy(() => import("@/pages/AuthPage"));
const NotFound = lazy(() => import("@/pages/NotFound"));
const Profile = lazy(() => import("@/pages/Profile"));

// Guardlar
import ProtectedRoute from "@/components/ProtectedRoute";
import PublicOnlyRoute from "@/components/PublicOnlyRoute";

// Modal and other
import LanguageModal from "@/components/LanguageSelector";
import AIChatFloatingButton from "@/components/AIChatFloatingButton";
import TelegramDebugBanner from "@/components/TelegramDebugBanner";
import PlanDetail from "./pages/planDetail";

// Telegram utilities
import { initTelegramMiniApp } from "@/utils/telegram";
import { useTelegramAuth } from "@/hooks/useTelegramAuth";
import { getAccessToken, isTelegramMiniApp } from "@/utils/auth";

const queryClient = new QueryClient();

// Loading component
const LoadingFallback = () => (
  <div className="min-h-screen bg-white flex items-center justify-center">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
  </div>
);

// Error boundary component
const ErrorBoundary = ({ children }: { children: React.ReactNode }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const handleError = () => setHasError(true);
    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  if (hasError) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Xatolik yuz berdi</h1>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Sahifani yangilash
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

const TelegramAuthHandler = () => {
  // Use the clean Telegram auth hook
  const { isAuthenticating, isAuthenticated, error } = useTelegramAuth();
  
  useEffect(() => {
    console.log('🔄 TelegramAuthHandler status update:', {
      isAuthenticating,
      isAuthenticated,
      hasToken: !!getAccessToken(),
      error: error ? error.substring(0, 50) : null
    });
  }, [isAuthenticating, isAuthenticated, error]);

  // Optional: Show a small error toast if authentication fails
  useEffect(() => {
    if (error) {
      console.log('📝 Telegram auth error (user can continue normally):', error);
      // Could show a non-blocking toast here if desired
    }
  }, [error]);

  // This handler no longer needs to do much - the hook handles everything
  return null;
};

const App = () => {
  // Initialize Telegram Mini App on mount (including calling ready())
  useEffect(() => {
    // Wait a bit for Telegram WebApp SDK to load
    const timer = setTimeout(() => {
      if (isTelegramMiniApp()) {
        console.log('🚀 Initializing Telegram Mini App on app startup');
        initTelegramMiniApp();
      } else {
        console.log('🌐 Not in Telegram Mini App or SDK not loaded yet');
      }
    }, 1000); // Wait 1 second for SDK to load

    return () => clearTimeout(timer);
  }, []);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TranslationProvider>
          <TooltipProvider>
            <BrowserRouter>
              <TelegramDebugBanner />
              <TelegramAuthHandler />
              <Suspense fallback={<LoadingFallback />}>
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
              </Suspense>

              <LanguageModal />
              <AIChatFloatingButton />
              <Sonner position="top-right" />
              <Toaster />
            </BrowserRouter>
          </TooltipProvider>
        </TranslationProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
};

export default App;