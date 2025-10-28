// import Cookies from "js-cookie";

// const API_BASE_URL =
//   import.meta.env.VITE_LOCAL_API_URL || "https://api.mazzaly.uz/api";

// interface UserCookie {
//   email: string;
//   uid: number | string;
//   access: string;
//   refresh?: string;
//   subscription_plan: "standard" | "healthy" | "premium";
// }

// const COOKIE_NAME = "user";

// export const getUserCookie = (): UserCookie | null => {
//   const value = Cookies.get(COOKIE_NAME);
//   if (!value) return null;
//   try {
//     return JSON.parse(value) as UserCookie;
//   } catch {
//     return null;
//   }
// };

// export const setUserCookie = (data: UserCookie) => {
//   Cookies.set(COOKIE_NAME, JSON.stringify(data), { expires: 7 });
// };

// export const logout = () => {
//   Cookies.remove(COOKIE_NAME);
//   window.location.reload();
// };

// export const getAccessToken = (): string | null =>
//   getUserCookie()?.access || null;
// export const getRefreshToken = (): string | null =>
//   getUserCookie()?.refresh || null;

// let refreshPromise: Promise<string | null> | null = null;

// export const refreshAccessToken = async (): Promise<string | null> => {
//   if (!refreshPromise) {
//     refreshPromise = (async () => {
//       const refresh = getRefreshToken();
//       if (!refresh) {
//         logout();
//         return null;
//       }
//       try {
//         const res = await fetch(`${API_BASE_URL}/token/refresh/`, {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Accept: "application/json",
//           },
//           body: JSON.stringify({ refresh }),
//           credentials: "include",
//           mode: "cors",
//         });
//         const data = await res.json().catch(() => ({}));
//         if (!res.ok) {
//           if (res.status === 401) logout();
//           return null;
//         }
//         if (data.access) {
//           const user = getUserCookie();
//           if (user) setUserCookie({ ...user, access: data.access });
//           return data.access as string;
//         }
//       } catch (e) {
//         console.error(e);
//       }
//       return null;
//     })().finally(() => {
//       refreshPromise = null;
//     });
//   }
//   return refreshPromise;
// };

// /* ---------- URL builder: relative → absolute (oldini oladi: /api/api/...) ---------- */
// const toAbsoluteUrl = (input: RequestInfo | URL): string => {
//   if (input instanceof Request) {
//     return toAbsoluteUrl(input.url);
//   }
//   const s = String(input);
//   try {
//     // absolute bo'lsa shu zahoti qaytaramiz
//     new URL(s);
//     return s;
//   } catch {
//     // relative bo'lsa davom etamiz
//   }
//   const base = API_BASE_URL.endsWith("/") ? API_BASE_URL : API_BASE_URL + "/";

//   let rel = s.replace(/^\//, ""); // boshidagi / ni olib tashlaymiz
//   // base /api/ bilan tugasa va rel 'api/' bilan boshlansa — 'api/' ni kesamiz
//   if (base.endsWith("/api/") && rel.startsWith("api/")) {
//     rel = rel.slice(4);
//   }
//   return new URL(rel, base).toString();
// };

// /* --------- public helperlar (UI guard uchun foydali) ---------- */
// export const isLoggedIn = (): boolean => {
//   const u = getUserCookie();
//   return !!u?.access;
// };

// export const requireAuth = (redirect = "/auth") => {
//   if (!isLoggedIn()) {
//     window.location.href = redirect;
//     return false;
//   }
//   return true;
// };

// /* ---------- Asosiy fetch wrapper ---------- */
// export const authFetch = async (
//   input: RequestInfo | URL,
//   init: RequestInit = {}
// ): Promise<Response> => {
//   let token = getAccessToken();
//   const headers = new Headers(init.headers || {});
//   const method = (init.method || "GET").toUpperCase();

//   headers.set("Accept", "application/json");
//   if (!headers.has("Content-Type") && !["GET", "HEAD"].includes(method)) {
//     headers.set("Content-Type", "application/json");
//   }

//   // Session CSRF (agar backendda kerak bo'lsa)
//   const csrf = Cookies.get("csrftoken");
//   if (!["GET", "HEAD", "OPTIONS"].includes(method) && csrf && !headers.has("X-CSRFToken")) {
//     headers.set("X-CSRFToken", csrf);
//   }

//   if (token && !headers.has("Authorization")) {
//     headers.set("Authorization", `Bearer ${token}`);
//   }

//   const baseInit: RequestInit = {
//     ...init,
//     headers,
//     mode: "cors",
//     credentials: "include",
//   };

//   const doFetch = (h: Headers) => fetch(toAbsoluteUrl(input), { ...baseInit, headers: h });

//   // 1-urinish: Bearer
//   let res = await doFetch(headers);

//   // refresh + retry helper
//   const refreshAndRetry = async (): Promise<Response> => {
//     const newAccess = await refreshAccessToken();
//     if (!newAccess) return res;
//     token = newAccess;
//     const h2 = new Headers(headers);
//     h2.set("Authorization", `Bearer ${newAccess}`);
//     return doFetch(h2);
//   };

//   // expired token ayrim deploylarda 403 ham qaytaradi — bir marta refresh qilib urinamiz
//   if (res.status === 401 || res.status === 403) {
//     const retried = await refreshAndRetry();
//     if (retried !== res && retried.ok) return retried;
//     res = retried;
//   }

//   // Hali ham 401/403 va token bor — prefiks fallback'lar
//   if ((res.status === 401 || res.status === 403) && token) {
//     // Authorization: JWT <token>
//     const hJWT = new Headers(headers);
//     hJWT.set("Authorization", `JWT ${token}`);
//     let res2 = await doFetch(hJWT);
//     if (res2.ok) return res2;

//     // Authorization: Token <token> (DRF TokenAuth)
//     const hTok = new Headers(headers);
//     hTok.set("Authorization", `Token ${token}`);
//     res2 = await doFetch(hTok);
//     if (res2.ok) return res2;
//   }

//   if (res.status === 401) logout();
//   return res;
// };

import Cookies from "js-cookie";

/** ====== API bazasi ====== */
// export const API_BASE_URL = import.meta.env.VITE_LOCAL_API_URL || "https://api.mazzaly.uz/api";

// ====== API bazasi ======
const isLocal = typeof window !== "undefined" && window.location.hostname.includes("localhost");

export const API_BASE_URL = isLocal
  // ? "http://localhost:8080/api" : "https://api.mazzaly.uz/api";
  ? "https://api.mazzaly.uz/api" : "http://localhost:8080/api";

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

  // Agar absolute URL bo‘lsa, o‘sha-o‘sha qaytaramiz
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

// Cookie’dagi subscription_plan qiymatini qaytarish uchun (ProtectedRoute foydalanadi)
export const getSubscriptionPlan = (): "standard" | "healthy" | "premium" => {
  return (getUserCookie?.()?.subscription_plan as any) ?? "standard";
};