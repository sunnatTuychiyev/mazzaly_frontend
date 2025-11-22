
import Cookies from "js-cookie";

/** ====== API bazasi ====== */
export const API_BASE_URL = import.meta.env.VITE_LOCAL_API_URL || "https://api.mazzaly.uz/api";

// Development'da API URL'ni ko'rsatish
if (import.meta.env.DEV) {
  console.log("🌍 API BASE URL:", API_BASE_URL);
}

/** ====== User cookie ====== */
export type SubscriptionPlan = "standard" | "healthy" | "premium";

export interface UserCookie {
  email: string;
  uid: number | string;
  access: string;
  refresh?: string;
  subscription_plan: SubscriptionPlan;
}

const COOKIE_NAME = "user";

/** ====== Helper: normalize Authorization header ====== */
const formatAuthHeader = (token: string): string =>
  token.startsWith("Bearer ") ? token : `Bearer ${token}`;

// ====== Cookie (Web) funksiyalari ======
export const getUserCookie = (): UserCookie | null => {
  const value = Cookies.get(COOKIE_NAME);
  console.log('🍪 getUserCookie: Raw cookie value exists:', !!value);
  if (value) {
    console.log('🍪 Cookie raw value (first 50 chars):', value.substring(0, 50));
  }
  if (!value) return null;
  try {
    const parsed = JSON.parse(value) as UserCookie;
    console.log('🍪 getUserCookie: Parsed successfully, has access:', !!parsed.access);
    return parsed;
  } catch (error) {
    console.error('🍪 getUserCookie: Parse error:', error);
    return null;
  }
};

export const setUserCookie = (data: UserCookie) => {
  Cookies.set(COOKIE_NAME, JSON.stringify(data), { 
    expires: 7,
    path: '/',
    // sameSite: 'Lax' // Temporarily remove sameSite to test
  });
};

// ====== Web storage (sessionStorage for web users) ======
export const getUserSessionStorage = (): UserCookie | null => {
  if (typeof window === "undefined" || !window.sessionStorage) return null;
  
  try {
    const access = sessionStorage.getItem("access_token");
    const refresh = sessionStorage.getItem("refresh_token");
    const userStr = sessionStorage.getItem("user");
    
    // Return null if access token is missing or invalid
    if (!access || access === 'null' || access === 'undefined' || !userStr) return null;
    
    const user = JSON.parse(userStr);
    
    return {
      email: user.email || `web_${user.email}@mazzaly.uz`,
      uid: user.id,
      access: access,
      refresh: refresh || undefined,
      subscription_plan: user.subscription_plan || "standard",
    };
  } catch {
    return null;
  }
};

export const setUserSessionStorage = (data: UserCookie) => {
  if (typeof window === "undefined" || !window.sessionStorage) return;
  
  try {
    sessionStorage.setItem("access_token", data.access);
    if (data.refresh) {
      sessionStorage.setItem("refresh_token", data.refresh);
    }
    sessionStorage.setItem("user", JSON.stringify({
      id: data.uid,
      email: data.email,
      subscription_plan: data.subscription_plan,
    }));
  } catch (e) {
    console.error("Failed to save to sessionStorage:", e);
  }
};

export const setUserLocalStorage = (data: UserCookie) => {
  if (typeof window === "undefined" || !window.localStorage) return;
  
  try {
    localStorage.setItem("access_token", data.access);
    if (data.refresh) {
      localStorage.setItem("refresh_token", data.refresh);
    }
    localStorage.setItem("user", JSON.stringify({
      id: data.uid,
      email: data.email,
      telegram_id: data.email.includes("telegram_") ? data.email.split("_")[1].split("@")[0] : null,
      subscription_plan: data.subscription_plan,
    }));
  } catch (e) {
    console.error("Failed to save to localStorage:", e);
  }
};

export const getUserLocalStorage = (): UserCookie | null => {
  if (typeof window === "undefined" || !window.localStorage) return null;
  
  try {
    const access = localStorage.getItem("access_token");
    const refresh = localStorage.getItem("refresh_token");
    const userStr = localStorage.getItem("user");
    
    // Return null if access token is missing or invalid
    if (!access || access === 'null' || access === 'undefined' || !userStr) return null;
    
    const user = JSON.parse(userStr);
    
    return {
      email: user.email || `telegram_${user.telegram_id}@mazzaly.uz`,
      uid: user.id,
      access: access,
      refresh: refresh || undefined,
      subscription_plan: user.subscription_plan || "standard",
    };
  } catch {
    return null;
  }
};

// ====== Universal funksiyalar (Mini App yoki Web) ======
export const logout = () => {
  // Cookie'ni o'chirish (Web)
  Cookies.remove(COOKIE_NAME);
  
  // localStorage'ni o'chirish (Mini App)
  if (typeof window !== "undefined" && window.localStorage) {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user");
  }
  
  window.location.reload();
};

export const getAccessToken = (): string | null => {
  try {
    // Telegram Mini App'da localStorage'dan
    if (isTelegramMiniApp()) {
      const token = localStorage.getItem("access_token");
      const validToken = token && token !== 'null' && token !== 'undefined' ? token : null;
      console.log('🔑 getAccessToken: Telegram Mini App mode, token:', validToken ? 'EXISTS' : 'NOT FOUND');
      return validToken;
    }
    // Web saytda cookie'dan (persistent storage)
    const userCookie = getUserCookie();
    const token = userCookie?.access || null;
    console.log('🔑 getAccessToken: Web mode (cookie), data exists:', !!userCookie, 'token exists:', !!token);
    if (userCookie) {
      console.log('🔑 Cookie data:', { email: userCookie.email, uid: userCookie.uid, hasAccess: !!userCookie.access });
    }
    return token;
  } catch (error) {
    console.error('❌ Error getting access token:', error);
    return null;
  }
};

export const getRefreshToken = (): string | null => {
  try {
    // Telegram Mini App'da localStorage'dan
    if (isTelegramMiniApp()) {
      const token = localStorage.getItem("refresh_token");
      return token && token !== 'null' && token !== 'undefined' ? token : null;
    }
    // Web saytda cookie'dan
    const userCookie = getUserCookie();
    const token = userCookie?.refresh || null;
    console.log('🔄 getRefreshToken: Web mode (cookie), token exists:', !!token);
    return token;
  } catch (error) {
    console.error('❌ Error getting refresh token:', error);
    return null;
  }
};


/** ====== URL helper: relative -> absolute ( /api/api/ bo‘lib ketmasin ) ====== */
const withBase = (input: RequestInfo | URL): string => {
  const s = String(input);

  try {
    new URL(s);
    return s;
  } catch {
    /* continue */
  }

  // API bazasi
  const base = API_BASE_URL.replace(/\/+$/, ""); // oxiridagi / larni olib tashlaymiz

  // boshidagi / larni ham tozalaymiz
  const rel = s.replace(/^\/+/, "");

  // agar rel allaqachon "api/" bilan boshlansa, qayta qo‘shmaymiz
  if (rel.startsWith("api/")) {
    return `${base}/${rel.replace(/^api\//, "")}`;
  }

  // agar rel "token/" yoki "auth/" bilan boshlansa — to‘g‘ridan to‘g‘ri biriktiramiz
  return `${base}/${rel}`;
};

/** ====== Token refresh ====== */
let refreshPromise: Promise<string | null> | null = null;

export const refreshAccessToken = async (): Promise<string | null> => {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      const refresh = getRefreshToken();
      if (!refresh) {
        console.warn('⚠️ No refresh token available');
        logout();
        return null;
      }
      
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout
        
        const res = await fetch(withBase("token/refresh/"), {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ refresh }),
          signal: controller.signal,
        });
        
        clearTimeout(timeoutId);
        
        if (!res.ok) {
          if (res.status === 401) {
            console.warn('⚠️ Refresh token expired - logging out');
            logout();
          }
          return null;
        }
        
        const data = await res.json().catch(() => ({}));
        if (data.access) {
          // Update cookie for web users
          const user = getUserCookie();
          if (user) {
            setUserCookie({ ...user, access: data.access });
          }
          
          // Update localStorage for Telegram Mini App
          if (isTelegramMiniApp()) {
            localStorage.setItem("access_token", data.access);
          }
          
          console.log('✅ Token refreshed successfully');
          return data.access as string;
        }
        
      } catch (e: any) {
        if (e.name === 'AbortError') {
          console.error('❌ Token refresh timed out');
        } else {
          console.error('❌ Token refresh failed:', e);
        }
      }
      return null;
    })().finally(() => {
      refreshPromise = null;
    });
  }
  return refreshPromise;
};

/** ====== authFetch: Accept-Language + token + refresh ====== */
export const authFetch = async (
  input: RequestInfo | URL,
  init: RequestInit = {}
): Promise<Response> => {
  let token = getAccessToken();
  const headers = new Headers(init.headers || {});

  headers.set("Accept", "application/json");
  if (!headers.has("Content-Type") && !["GET", "HEAD"].includes(init.method || "GET")) {
    headers.set("Content-Type", "application/json");
  }

  if (token) {
    headers.set("Authorization", formatAuthHeader(token));
    console.log("🔑 Authorization header set");
  }

  const baseInit: RequestInit = {
    ...init,
    headers,
    mode: "cors",
    credentials: "include",
  };

  const doFetch = (h: Headers) => fetch(withBase(input), { ...baseInit, headers: h });
  let res = await doFetch(headers);

  // Token expired bo'lsa refresh qilish
  const shouldRefresh = async (r: Response) => {
    try {
      const data = await r.clone().json();
      const detail = String(data?.detail || "").toLowerCase();
      return data?.code === "token_not_valid" || detail.includes("token") && (detail.includes("not valid") || detail.includes("expired"));
    } catch {
      return false;
    }
  };

  if ((res.status === 401 || res.status === 403) && (await shouldRefresh(res))) {
    const newAccess = await refreshAccessToken();
    if (newAccess) {
      headers.set("Authorization", `Bearer ${newAccess}`);
      res = await doFetch(headers);
    }
  }

  if (res.status === 401) logout();
  return res;
};

/** ====== Profilni backend’dan olish (bir nechta endpoint fallback) ====== */
export type ProfileMinimal = {
  uid: number | string;
  email: string;
  subscription_plan: SubscriptionPlan;
};

const PROFILE_ENDPOINTS = [
  "users/me/",
  "auth/me/",
  "me/",
  "user/me/",
  "user/profile/",
  "profile/",
  "accounts/me/",
];

const normalizeProfile = (raw: any): ProfileMinimal | null => {
  if (!raw) return null;

  const uid =
    raw.uid ?? raw.id ?? raw.user_id ?? raw.pk ?? null;

  const email =
    raw.email ?? raw.username ?? raw.user?.email ?? null;

  const planRaw =
    raw.subscription_plan ??
    raw.plan ??
    raw.subscription ??
    raw.user?.subscription_plan ??
    "standard";

  const plan: SubscriptionPlan =
    planRaw === "premium" || planRaw === "healthy" ? planRaw : "standard";

  if (!uid || !email) return null;
  return { uid, email, subscription_plan: plan };
};

export const fetchProfile = async (): Promise<ProfileMinimal | null> => {
  for (const ep of PROFILE_ENDPOINTS) {
    try {
      const url = withBase(`${ep}`);
      const res = await authFetch(url, { method: "GET" });
      if (!res.ok) continue;
      const data = await res.json().catch(() => null);
      const norm = normalizeProfile(data);
      if (norm) return norm;
    } catch {
      /* next endpoint */
    }
  }
  return null;
};

/** ====== Cookie’ni backend’dagi profil bilan sync qilish ====== */
export const syncUserProfile = async (): Promise<ProfileMinimal | null> => {
  const token = getAccessToken();
  if (!token) return null;

  const profile = await fetchProfile();
  if (profile) {
    const uc = getUserCookie();
    if (uc) {
      setUserCookie({
        ...uc,
        email: profile.email,
        uid: profile.uid,
        subscription_plan: profile.subscription_plan,
      });
    } else {
      // kamdan-kam holat: token bor, cookie yo‘q — baribir saqlab qo‘yamiz
      setUserCookie({
        email: profile.email,
        uid: profile.uid,
        access: token,
        refresh: getRefreshToken() || undefined,
        subscription_plan: profile.subscription_plan,
      });
    }
  }
  return profile;
};

/** ====== Qo‘shimcha util: obuna talab qilinsa login va profil sync ====== */
export const requireAuth = (loginPath = "/login"): boolean => {
  const token = getAccessToken?.();
  if (token) return true;

  try {
    const next = window.location.pathname + window.location.search;
    window.location.assign(`${loginPath}?next=${encodeURIComponent(next)}`);
  } catch {
    window.location.assign(loginPath);
  }
  return false;
};

// Cookie'dagi subscription_plan qiymatini qaytarish uchun (ProtectedRoute foydalanadi)
export const getSubscriptionPlan = (): "standard" | "healthy" | "premium" => {
  if (isTelegramMiniApp()) {
    const userData = getUserLocalStorage();
    return (userData?.subscription_plan as any) ?? "standard";
  }
  // Web users - check cookies
  const userCookie = getUserCookie();
  return (userCookie?.subscription_plan as any) ?? "standard";
};

/** ====== Telegram Mini App Detection ====== */
export const isTelegramMiniApp = (): boolean => {
  // Primary detection: Check for Telegram WebApp object
  const hasWebAppSDK = typeof window !== "undefined" && 
                       typeof (window as any).Telegram !== "undefined" && 
                       typeof (window as any).Telegram.WebApp !== "undefined";
  
  // Only check UserAgent if we're actually in a webview context
  // This prevents false positives when opening Telegram links in regular browsers
  const isTelegramUserAgent = typeof navigator !== "undefined" && 
                              navigator.userAgent.includes('Telegram') &&
                              hasWebAppSDK; // Only consider UA if WebApp SDK exists
  
  // Final decision: require WebApp SDK for Mini App detection
  const isInTelegram = hasWebAppSDK;
  
  console.log('🔍 isTelegramMiniApp:', isInTelegram ? 'YES' : 'NO', {
    hasWindow: typeof window !== "undefined",
    hasTelegram: typeof (window as any)?.Telegram !== "undefined",
    hasWebApp: typeof (window as any)?.Telegram?.WebApp !== "undefined",
    userAgent: navigator?.userAgent || 'undefined',
    isTelegramUA: isTelegramUserAgent,
    finalResult: isInTelegram
  });
  
  return isInTelegram;
};

/** ====== Check if Telegram Init Data is Available ====== */
export const hasTelegramInitData = (): boolean => {
  if (!isTelegramMiniApp()) {
    console.log('🔍 hasTelegramInitData: Not in Telegram Mini App');
    return false;
  }
  
  const tg = getTelegramWebApp();
  if (!tg) {
    console.log('🔍 hasTelegramInitData: Telegram WebApp not available');
    return false;
  }
  
  const hasData = !!(tg.initData && tg.initData.length > 0);
  console.log('🔍 hasTelegramInitData:', hasData ? `YES (length: ${tg.initData.length})` : 'NO or EMPTY');
  
  return hasData;
};

/** ====== Telegram WebApp Interface ====== */
export interface TelegramWebApp {
  initData: string;
  initDataUnsafe: {
    user?: {
      id: number;
      first_name: string;
      last_name?: string;
      username?: string;
      language_code?: string;
      photo_url?: string;
    };
    auth_date?: number;
    hash?: string;
  };
  ready: () => void;
  expand: () => void;
  close: () => void;
  showAlert: (message: string) => void;
  showConfirm: (message: string) => Promise<boolean>;
  MainButton: {
    text: string;
    show: () => void;
    hide: () => void;
    showProgress: () => void;
    hideProgress: () => void;
    onClick: (callback: () => void) => void;
  };
  BackButton: {
    show: () => void;
    hide: () => void;
    onClick: (callback: () => void) => void;
  };
  themeParams: {
    bg_color?: string;
    text_color?: string;
    hint_color?: string;
    link_color?: string;
    button_color?: string;
    button_text_color?: string;
  };
  backgroundColor: string;
  colorScheme: "light" | "dark";
}

export const getTelegramWebApp = (): TelegramWebApp | null => {
  if (!isTelegramMiniApp()) {
    console.log('🔍 getTelegramWebApp: Not in Telegram Mini App');
    return null;
  }
  
  const webApp = (window as any).Telegram.WebApp as TelegramWebApp;
  console.log('🔍 getTelegramWebApp: WebApp object found', {
    hasInitData: !!webApp?.initData,
    initDataLength: webApp?.initData?.length || 0,
    hasUser: !!webApp?.initDataUnsafe?.user
  });
  
  return webApp;
};

/** ====== Telegram Authentication ====== */
export interface TelegramAuthResponse {
  access: string;
  refresh: string;
  user: {
    id: number;
    email: string | null;
    telegram_id: string;
    first_name: string;
    last_name?: string;
    username?: string;
    login_method: "telegram" | "email" | "both";
    is_email_verified: boolean;
  };
}

/** ====== Telegram Auto Authentication ====== */
export const authenticateWithTelegram = async (): Promise<TelegramAuthResponse | null> => {
  try {
    // Check if we're in Telegram Mini App
    if (!isTelegramMiniApp()) {
      console.log("🌐 Not running in Telegram Mini App - skipping Telegram auth");
      return null;
    }

    const tg = getTelegramWebApp();
    if (!tg) {
      console.warn("❌ Telegram WebApp object not available");
      return null;
    }

    // Call Telegram.WebApp.ready() as required
    try {
      tg.ready();
      console.log("📱 Telegram WebApp.ready() called");
    } catch (e) {
      console.warn("⚠️ Failed to call Telegram.WebApp.ready():", e);
    }
    
    // Check if init data exists and is not empty
    const initData = tg.initData;
    console.log("🔑 Checking initData:", initData ? `EXISTS (length: ${initData.length})` : "EMPTY or MISSING");
    
    if (!initData || initData.length === 0) {
      console.log("⚠️ No init_data available - continuing in normal web mode");
      return null;
    }

    console.log("🔐 Starting automatic Telegram authentication...");

    // Add request timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      controller.abort();
      console.warn("⚠️ Telegram auth request timed out");
    }, 15000); // 15s timeout

    console.log("🚀 Sending POST request to /telegram-auth/");
    
    const response = await fetch(withBase("telegram-auth/"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ init_data: initData }),
      signal: controller.signal,
    });
    
    clearTimeout(timeoutId);
    console.log("📡 Response status:", response.status);

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: "Unknown error" }));
      console.warn("⚠️ Telegram auth failed:", error);
      
      // If 400 Invalid init data - continue in web mode gracefully
      if (response.status === 400) {
        console.log("📝 Invalid init data (400) - continuing in web mode");
        return null;
      }
      
      // For other errors, also continue gracefully
      console.log("📝 Auth failed - continuing in web mode");
      return null;
    }

    const data = await response.json() as TelegramAuthResponse;
    
    // Validate response data
    if (!data.access || !data.user || !data.user.id) {
      console.error("❌ Invalid response format from /telegram-auth/");
      return null;
    }
    
    console.log("✅ Telegram authentication successful!", {
      user_id: data.user.id,
      email: data.user.email,
      telegram_id: data.user.telegram_id
    });

    try {
      // Save access token to localStorage (as per requirements)
      localStorage.setItem("access_token", data.access);
      if (data.refresh) {
        localStorage.setItem("refresh_token", data.refresh);
      }
      
      // Store user object in localStorage for Telegram Mini App
      const userData = {
        id: data.user.id,
        email: data.user.email,
        telegram_id: data.user.telegram_id,
        first_name: data.user.first_name,
        last_name: data.user.last_name,
        username: data.user.username,
        subscription_plan: "standard" // Backend will update if needed
      };
      localStorage.setItem("user", JSON.stringify(userData));

      // Also save to cookie for compatibility
      setUserCookie({
        email: data.user.email || `telegram_${data.user.telegram_id}@mazzaly.uz`,
        uid: data.user.id,
        access: data.access,
        refresh: data.refresh,
        subscription_plan: "standard",
      });

      console.log("💾 User data saved to localStorage and cookies");
      
    } catch (storageError) {
      console.error("❌ Failed to save user data:", storageError);
      // Clear any partial data
      try {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        localStorage.removeItem("user");
      } catch (e) {
        // Ignore cleanup errors
      }
      return null;
    }
    
    return data;
    
  } catch (error: any) {
    if (error.name === 'AbortError') {
      console.warn("⚠️ Telegram authentication timed out");
    } else {
      console.warn("⚠️ Telegram authentication error:", error);
    }
    // Don't throw - continue in web mode gracefully
    return null;
  }
};

// Keep the old function for backward compatibility
export const loginWithTelegram = authenticateWithTelegram;

/** ====== Email Linking (for Telegram users) ====== */
export const sendEmailOTP = async (email: string, password: string): Promise<{ message: string; email: string; expires_in: number }> => {
  const token = getAccessToken();
  if (!token) throw new Error("Not authenticated");

  const response = await fetch(withBase("mini-app/auth/connect-email/"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token, // No "Bearer " prefix per guide
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || "Failed to send OTP");
  }

  return await response.json();
};

export const verifyEmailOTP = async (email: string, otp: string): Promise<TelegramAuthResponse> => {
  const token = getAccessToken();
  if (!token) throw new Error("Not authenticated");

  const response = await fetch(withBase("mini-app/auth/OTP/"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token,
    },
    body: JSON.stringify({ email, otp }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || "Invalid OTP");
  }

  const data = await response.json() as TelegramAuthResponse;

  // Mini App uchun localStorage'ga yangilash
  if (isTelegramMiniApp()) {
    setUserLocalStorage({
      email: data.user.email || "",
      uid: data.user.id,
      access: data.access,
      refresh: data.refresh,
      subscription_plan: "standard",
    });
  }

  // Web uchun Cookie'ga yangilash
  setUserCookie({
    email: data.user.email || "",
    uid: data.user.id,
    access: data.access,
    refresh: data.refresh,
    subscription_plan: "standard",
  });

  return data;
};

/** ====== Telegram Account Linking (for web users) ====== */
export interface TelegramLinkResponse {
  deep_link: string;
  expires_in: number;
  expires_at: string;
}

export const getTelegramLinkURL = async (): Promise<TelegramLinkResponse> => {
  // 1️⃣ Access token olish
  let token = getAccessToken();
  console.log("🔑 Initial token:", token);

  // Token yo'q bo'lsa refresh qilishga harakat qilamiz
  if (!token || token === "null" || token === "undefined") {
    console.log("⚠️ Token missing, attempting refresh...");
    token = await refreshAccessToken();
    if (!token) {
      console.error("❌ No valid token available. User is not authenticated.");
      throw new Error("User is not authenticated. Please log in first.");
    }
  }

  console.log("🔑 Using token:", token);

  // 2️⃣ Telegram link so'rovini yuborish (raw header first, then Bearer fallback)
  const doRequest = async (jwt: string, useBearer = false) => {
    return fetch(`${API_BASE_URL}/mini-app/auth/connect-telegram/link/`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: useBearer ? formatAuthHeader(jwt) : jwt,
      },
      body: JSON.stringify({}),
    });
  };

  let res = await doRequest(token, false);

  if (res.status === 401) {
    console.warn("⚠️ 401 received, retrying with Bearer prefix...");
    res = await doRequest(token, true);
  }

  // 3️⃣ Agar 401 bo'lsa tokenni refresh qilib retry qilamiz
  if (res.status === 401) {
    console.warn("⚠️ 401 persists, refreshing token and retrying...");
    const refreshed = await refreshAccessToken();
    if (refreshed) {
      token = refreshed;
      console.log("🔑 Retrying with refreshed token:", token);
      res = await doRequest(token, false);
      if (res.status === 401) {
        console.warn("⚠️ Refreshed token still 401, trying Bearer prefix...");
        res = await doRequest(token, true);
      }
    }
  }

  // 4️⃣ Natijani tekshirish va xatolarni qayta ishlash
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    console.error("❌ Failed to get Telegram link:", error);

    if (res.status === 400 && typeof error.detail === "string" && error.detail.toLowerCase().includes("already linked")) {
      throw new Error("Account already linked to Telegram");
    }
    if (res.status === 401) {
      throw new Error("Authentication credentials were not provided.");
    }

    throw new Error(error.detail || error.message || `Failed to generate Telegram link (status ${res.status})`);
  }

  // 5️⃣ Muvaffaqiyatli natijani qaytarish
  const data = (await res.json()) as TelegramLinkResponse;
  console.log("✅ Telegram link generated successfully:", data.deep_link);
  return data;
};
