// import { Navigate, useLocation } from "react-router-dom";
// import { useToast } from "@/hooks/use-toast";
// import { useTranslation } from "@/contexts/TranslationContext";
// import { getUserSubscriptionPlan } from "@/data/recipes";
// import Cookies from "js-cookie";

// interface ProtectedRouteProps {
//   children: JSX.Element;
//   requireSubscription?: string[];
// }

// const ProtectedRoute = ({ children, requireSubscription }: ProtectedRouteProps) => {
//   const { t } = useTranslation();
//   const { toast } = useToast();
//   const location = useLocation();
//   const isAuthenticated = !!Cookies.get("user"); // Autentifikatsiyani tekshirish
//   const userSubscriptionPlan = getUserSubscriptionPlan();

//   // Agar foydalanuvchi autentifikatsiya qilinmagan bo'lsa
//   if (!isAuthenticated) {
//     return <Navigate to="/login" state={{ from: location }} replace />;
//   }

//   // Agar requireSubscription belgilangan bo'lsa va foydalanuvchi obunasi mos kelmasa
//   if (requireSubscription && !requireSubscription.includes(userSubscriptionPlan)) {
//     toast({
//       variant: "destructive",
//       title: t("recipeCard.accessDenied"),
//       description: t("recipeCard.accessDeniedDesc", {
//         plan: t(`common.${requireSubscription[0] || "premium"}`),
//       }),
//     });
//     return <Navigate to="/profile" replace />;
//   }

//   return children;
// };

// export default ProtectedRoute;

import { Navigate, useLocation } from "react-router-dom";
import { ReactNode, useEffect, useState } from "react";
import Cookies from "js-cookie";
import { getAccessToken, authFetch, getSubscriptionPlan, isTelegramMiniApp } from "@/utils/auth";
import { useTelegramAuth } from "@/hooks/useTelegramAuth";

type Props = {
  children: ReactNode;
  /** Agar subscription kerak bo‘lsa, masalan: ["healthy","premium"] */
  requireSubscription?: Array<"standard" | "healthy" | "premium">;
  /**
   * Backend ruxsatini tekshiradigan soddalashtirilgan endpoint.
   * Masalan planner uchun: "meal-plan/"
   * Komponent o‘zi ?lang= qo‘shib yuboradi.
   */
  probeUrl?: string;
};

const ProtectedRoute = ({ children, requireSubscription, probeUrl }: Props) => {
  const location = useLocation();
  const token = getAccessToken();
  
  // Use Telegram auth hook to check authentication status
  const { isAuthenticating, isAuthenticated } = useTelegramAuth();

  const [checking, setChecking] = useState<boolean>(!!(requireSubscription && probeUrl));
  const [allowedByProbe, setAllowedByProbe] = useState<boolean | null>(null);

  useEffect(() => {
    let mounted = true;
    const runProbe = async () => {
      if (!(requireSubscription && probeUrl) || !token) {
        setChecking(false);
        return;
      }
      try {
        const lang = Cookies.get("language") || "uz";
        const res = await authFetch(`${probeUrl}?lang=${lang}`, { method: "GET" });
        if (!mounted) return;
        setAllowedByProbe(res.ok);
      } catch {
        if (!mounted) return;
        setAllowedByProbe(false);
      } finally {
        if (mounted) setChecking(false);
      }
    };
    runProbe();
    return () => {
      mounted = false;
    };
  }, [token, location.pathname, requireSubscription, probeUrl]);

  // If in Telegram Mini App and still authenticating, show loading
  if (isTelegramMiniApp() && isAuthenticating) {
    console.log('⏳ ProtectedRoute: Telegram authentication in progress...');
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Telegram'dan kirish...</p>
        </div>
      </div>
    );
  }

  // Check if we have a token
  if (!token) {
    console.log('🚫 ProtectedRoute: No token found, redirecting to login');
    console.log('🔍 Token check details:', {
      token: token,
      isTelegramMiniApp: isTelegramMiniApp(),
      // For web users, token is in sessionStorage, for Telegram users in localStorage
      storageType: isTelegramMiniApp() ? 'localStorage' : 'sessionStorage'
    });
    return (
      <Navigate
        to="/login"
        state={{ next: location.pathname + location.search }}
        replace
      />
    );
  }

  console.log('✅ ProtectedRoute: Token found, allowing access');
  console.log('🔍 ProtectedRoute token details:', {
    token: token.substring(0, 20) + '...',
    isTelegramMiniApp: isTelegramMiniApp(),
    storageType: isTelegramMiniApp() ? 'localStorage' : 'sessionStorage'
  });

  if (!requireSubscription || requireSubscription.length === 0) {
    return <>{children}</>;
  }

  if (!probeUrl) {
    const plan = getSubscriptionPlan();
    if (!requireSubscription.includes(plan)) {
      return (
        <Navigate
          to="/profile"
          state={{ subscriptionError: true, need: requireSubscription }}
          replace
        />
      );
    }
    return <>{children}</>;
  }

  if (checking || allowedByProbe === null) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted-foreground">
        Loading...
      </div>
    );
  }

  if (!allowedByProbe) {
    return (
      <Navigate
        to="/profile"
        state={{ subscriptionError: true, need: requireSubscription }}
        replace
      />
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
