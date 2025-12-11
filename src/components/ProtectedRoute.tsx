import { Navigate, useLocation } from "react-router-dom";
import { ReactNode, useEffect, useState } from "react";
import Cookies from "js-cookie";
import { getAccessToken, getSubscriptionPlan, isTelegramMiniApp, authFetch } from "@/utils/auth";

type Props = {
  children: ReactNode;
  requireSubscription?: Array<"standard" | "healthy" | "premium">;

  probeUrl?: string;
};

const ProtectedRoute = ({ children, requireSubscription, probeUrl }: Props) => {
  const location = useLocation();
  const token = getAccessToken();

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
        const path = String(probeUrl || '').replace(/^\/+/, '');
        const res = await authFetch(`${path}?lang=${lang}`, { method: 'GET' });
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

  // Check if we have a token
  if (!token) {
    console.log('🚫 ProtectedRoute: No token found, redirecting to login');
    console.log('🔍 Token check details:', {
      token: token,
      isTelegramMiniApp: isTelegramMiniApp(),
      // For web users, token is in cookies, for Telegram users in localStorage
      storageType: isTelegramMiniApp() ? 'localStorage' : 'cookie'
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
    storageType: isTelegramMiniApp() ? 'localStorage' : 'cookie'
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
