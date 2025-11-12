import Cookies from "js-cookie";

/** ====== API bazasi ====== */
export const API_BASE_URL = import.meta.env.VITE_LOCAL_API_URL || "https://api.mazzaly.uz/api";

console.log("🌍 API BASE URL:", API_BASE_URL);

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

export const getUserCookie = (): UserCookie | null => {
  const value = Cookies.get(COOKIE_NAME);
  if (!value) return null;
  try {
    return JSON.parse(value) as UserCookie;
  } catch {
    return null;
  }
};

export const setUserCookie = (data: UserCookie) => {
  Cookies.set(COOKIE_NAME, JSON.stringify(data), { expires: 7 });
};

export const logout = () => {
  Cookies.remove(COOKIE_NAME);
  window.location.reload();
};

export const getAccessToken = (): string | null =>
  getUserCookie()?.access || null;
export const getRefreshToken = (): string | null =>
  getUserCookie()?.refresh || null;

/** ====== URL helper: relative -> absolute ( /api/api/ bo‘lib ketmasin ) ====== */
// const withBase = (input: RequestInfo | URL): string => {
//   const s = String(input);

//   // Agar absolute URL bo‘lsa, o‘sha-o‘sha
//   try {
//     new URL(s);
//     return s;
//   } catch {
//     /* relative bo‘lsa davom etamiz */
//   }

//   const base = API_BASE_URL.endsWith("/") ? API_BASE_URL : API_BASE_URL + "/";

//   let rel = s.replace(/^\//, ""); // boshidagi / ni olib tashlaymiz
//   if (base.endsWith("/api/") && rel.startsWith("api/")) {
//     rel = rel.slice(4); // 'api/' prefiksini kesamiz
//   }

//   return new URL(rel, base).toString();
// };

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
        logout();
        return null;
      }
      try {
        const res = await fetch(withBase("token/refresh/"), {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ refresh }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          if (res.status === 401) logout();
          return null;
        }
        if (data.access) {
          const user = getUserCookie();
          if (user) setUserCookie({ ...user, access: data.access });
          return data.access as string;
        }
      } catch (e) {
        console.error(e);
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
  const method = (init.method || "GET").toUpperCase();

  headers.set("Accept", "application/json");

  // til — backend ayrim joylarda header'ni kutadi
  const lang = Cookies.get("language") || "uz";
  headers.set("Accept-Language", lang);

  if (!headers.has("Content-Type") && !["GET", "HEAD"].includes(method)) {
    headers.set("Content-Type", "application/json");
  }
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const baseInit: RequestInit = {
    ...init,
    headers,
    mode: "cors",
    credentials: "include",
  };

  const doFetch = (h: Headers) =>
    fetch(withBase(input), { ...baseInit, headers: h });

  let res = await doFetch(headers);

  // token yaroqsiz xolatini aniqlash
  const shouldRefresh = async (r: Response) => {
    try {
      const data = await r.clone().json();
      const detail = String(data?.detail || "").toLowerCase();
      return (
        data?.code === "token_not_valid" ||
        (detail.includes("token") &&
          (detail.includes("not valid") || detail.includes("expired")))
      );
    } catch {
      return false;
    }
  };

  // 401/403 bo‘lsa va token eskirgan bo‘lsa — refresh
  if ((res.status === 401 || res.status === 403) && (await shouldRefresh(res))) {
    const newAccess = await refreshAccessToken();
    if (newAccess) {
      token = newAccess;
      const h2 = new Headers(headers);
      h2.set("Authorization", `Bearer ${newAccess}`);
      res = await doFetch(h2);
      if (res.ok) return res;
    }
  }

  // qo‘shimcha fallback auth sarlavhalari (ba’zi DRF loyihalari uchun)
  if ((res.status === 401 || res.status === 403) && token) {
    const hJWT = new Headers(headers);
    hJWT.set("Authorization", `JWT ${token}`);
    let res2 = await doFetch(hJWT);
    if (res2.ok) return res2;

    const hTok = new Headers(headers);
    hTok.set("Authorization", `Token ${token}`);
    res2 = await doFetch(hTok);
    if (res2.ok) return res2;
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
  return (getUserCookie?.()?.subscription_plan as any) ?? "standard";
};

/** ====== Telegram Mini App Detection ====== */
export const isTelegramMiniApp = (): boolean => {
  return typeof window !== "undefined" && 
         typeof (window as any).Telegram !== "undefined" && 
         typeof (window as any).Telegram.WebApp !== "undefined";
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
  if (!isTelegramMiniApp()) return null;
  return (window as any).Telegram.WebApp as TelegramWebApp;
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

export const loginWithTelegram = async (): Promise<TelegramAuthResponse | null> => {
  const tg = getTelegramWebApp();
  if (!tg) {
    console.warn("Not running in Telegram Mini App");
    return null;
  }

  const initData = tg.initData;
  if (!initData) {
    console.error("No initData available from Telegram");
    return null;
  }

  try {
    const response = await fetch(withBase("telegram-auth/"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ init_data: initData }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.detail || "Telegram authentication failed");
    }

    const data = await response.json() as TelegramAuthResponse;

    // Save tokens to cookie (same format as email/password login)
    setUserCookie({
      email: data.user.email || `telegram_${data.user.telegram_id}@mazzaly.uz`,
      uid: data.user.id,
      access: data.access,
      refresh: data.refresh,
      subscription_plan: "standard", // Default, backend will update if needed
    });

    // Also save to localStorage for Telegram Mini App compatibility
    if (typeof window !== "undefined" && window.localStorage) {
      try {
        localStorage.setItem("access_token", data.access);
        localStorage.setItem("refresh_token", data.refresh);
        localStorage.setItem("user", JSON.stringify(data.user));
      } catch (e) {
        console.warn("Failed to save to localStorage:", e);
      }
    }

    return data;
  } catch (error) {
    console.error("Telegram login error:", error);
    throw error;
  }
};

/** ====== Email Linking (for Telegram users) ====== */
export const sendEmailOTP = async (email: string): Promise<{ message: string; email: string; expires_in: number }> => {
  const token = getAccessToken();
  if (!token) throw new Error("Not authenticated");

  const response = await fetch(withBase("mini-app/auth/connect-email/"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token, // No "Bearer " prefix per guide
    },
    body: JSON.stringify({ email }),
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

  // Update tokens
  setUserCookie({
    email: data.user.email || "",
    uid: data.user.id,
    access: data.access,
    refresh: data.refresh,
    subscription_plan: "standard",
  });

  // Update localStorage
  if (typeof window !== "undefined" && window.localStorage) {
    try {
      localStorage.setItem("access_token", data.access);
      localStorage.setItem("refresh_token", data.refresh);
      localStorage.setItem("user", JSON.stringify(data.user));
    } catch (e) {
      console.warn("Failed to update localStorage:", e);
    }
  }

  return data;
};

/** ====== Telegram Account Linking (for web users) ====== */
export interface TelegramLinkResponse {
  deep_link: string;
  expires_in: number;
  expires_at: string;
}

export const getTelegramLinkURL = async (): Promise<TelegramLinkResponse> => {
  const token = getAccessToken();
  if (!token) throw new Error("Not authenticated");

  const response = await fetch(withBase("mini-app/auth/connect-telegram/link/"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token,
    },
    body: JSON.stringify({}),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || "Failed to generate Telegram link");
  }

  return await response.json();
};