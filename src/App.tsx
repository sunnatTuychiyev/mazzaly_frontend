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


import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TranslationProvider } from "@/contexts/TranslationContext";

// Sahifalar ...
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

// Modal va boshqalar
import LanguageModal from "@/components/LanguageSelector";
import AIChatFloatingButton from "@/components/AIChatFloatingButton";
import PlanDetail from "./pages/planDetail";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TranslationProvider>
        <TooltipProvider>
          <BrowserRouter>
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

              {/* MUHIM: planner — backend ruxsatini probe bilan tekshiramiz */}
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
