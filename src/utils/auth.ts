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

///////////////////////////////////////////////////////////////////////////////////////////////////

// import Cookies from "js-cookie";

// /** ====== API bazasi ====== */
// export const API_BASE_URL = import.meta.env.VITE_LOCAL_API_URL || "https://api.mazzaly.uz/api";

// console.log("🌍 API BASE URL:", API_BASE_URL);

// /** ====== User cookie ====== */
// export type SubscriptionPlan = "standard" | "healthy" | "premium";

// export interface UserCookie {
//   email: string;
//   uid: number | string;
//   access: string;
//   refresh?: string;
//   subscription_plan: SubscriptionPlan;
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

// /** ====== URL helper: relative -> absolute ( /api/api/ bo‘lib ketmasin ) ====== */
// // const withBase = (input: RequestInfo | URL): string => {
// //   const s = String(input);

// //   // Agar absolute URL bo‘lsa, o‘sha-o‘sha
// //   try {
// //     new URL(s);
// //     return s;
// //   } catch {
// //     /* relative bo‘lsa davom etamiz */
// //   }

// //   const base = API_BASE_URL.endsWith("/") ? API_BASE_URL : API_BASE_URL + "/";

// //   let rel = s.replace(/^\//, ""); // boshidagi / ni olib tashlaymiz
// //   if (base.endsWith("/api/") && rel.startsWith("api/")) {
// //     rel = rel.slice(4); // 'api/' prefiksini kesamiz
// //   }

// //   return new URL(rel, base).toString();
// // };

// /** ====== URL helper: relative -> absolute ( /api/api/ bo‘lib ketmasin ) ====== */
// const withBase = (input: RequestInfo | URL): string => {
//   const s = String(input);

//   try {
//     new URL(s);
//     return s;
//   } catch {
//     /* continue */
//   }

//   // API bazasi
//   const base = API_BASE_URL.replace(/\/+$/, ""); // oxiridagi / larni olib tashlaymiz

//   // boshidagi / larni ham tozalaymiz
//   const rel = s.replace(/^\/+/, "");

//   // agar rel allaqachon "api/" bilan boshlansa, qayta qo‘shmaymiz
//   if (rel.startsWith("api/")) {
//     return `${base}/${rel.replace(/^api\//, "")}`;
//   }

//   // agar rel "token/" yoki "auth/" bilan boshlansa — to‘g‘ridan to‘g‘ri biriktiramiz
//   return `${base}/${rel}`;
// };

// /** ====== Token refresh ====== */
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
//         const res = await fetch(withBase("token/refresh/"), {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Accept: "application/json",
//           },
//           body: JSON.stringify({ refresh }),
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

// /** ====== authFetch: Accept-Language + token + refresh ====== */
// export const authFetch = async (
//   input: RequestInfo | URL,
//   init: RequestInit = {}
// ): Promise<Response> => {
//   let token = getAccessToken();
//   const headers = new Headers(init.headers || {});
//   const method = (init.method || "GET").toUpperCase();

//   headers.set("Accept", "application/json");

//   // til — backend ayrim joylarda header'ni kutadi
//   const lang = Cookies.get("language") || "uz";
//   headers.set("Accept-Language", lang);

//   if (!headers.has("Content-Type") && !["GET", "HEAD"].includes(method)) {
//     headers.set("Content-Type", "application/json");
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

//   const doFetch = (h: Headers) =>
//     fetch(withBase(input), { ...baseInit, headers: h });

//   let res = await doFetch(headers);

//   // token yaroqsiz xolatini aniqlash
//   const shouldRefresh = async (r: Response) => {
//     try {
//       const data = await r.clone().json();
//       const detail = String(data?.detail || "").toLowerCase();
//       return (
//         data?.code === "token_not_valid" ||
//         (detail.includes("token") &&
//           (detail.includes("not valid") || detail.includes("expired")))
//       );
//     } catch {
//       return false;
//     }
//   };

//   // 401/403 bo‘lsa va token eskirgan bo‘lsa — refresh
//   if ((res.status === 401 || res.status === 403) && (await shouldRefresh(res))) {
//     const newAccess = await refreshAccessToken();
//     if (newAccess) {
//       token = newAccess;
//       const h2 = new Headers(headers);
//       h2.set("Authorization", `Bearer ${newAccess}`);
//       res = await doFetch(h2);
//       if (res.ok) return res;
//     }
//   }

//   // qo‘shimcha fallback auth sarlavhalari (ba’zi DRF loyihalari uchun)
//   if ((res.status === 401 || res.status === 403) && token) {
//     const hJWT = new Headers(headers);
//     hJWT.set("Authorization", `JWT ${token}`);
//     let res2 = await doFetch(hJWT);
//     if (res2.ok) return res2;

//     const hTok = new Headers(headers);
//     hTok.set("Authorization", `Token ${token}`);
//     res2 = await doFetch(hTok);
//     if (res2.ok) return res2;
//   }

//   if (res.status === 401) logout();
//   return res;
// };

// /** ====== Profilni backend’dan olish (bir nechta endpoint fallback) ====== */
// export type ProfileMinimal = {
//   uid: number | string;
//   email: string;
//   subscription_plan: SubscriptionPlan;
// };

// const PROFILE_ENDPOINTS = [
//   "users/me/",
//   "auth/me/",
//   "me/",
//   "user/me/",
//   "user/profile/",
//   "profile/",
//   "accounts/me/",
// ];

// const normalizeProfile = (raw: any): ProfileMinimal | null => {
//   if (!raw) return null;

//   const uid =
//     raw.uid ?? raw.id ?? raw.user_id ?? raw.pk ?? null;

//   const email =
//     raw.email ?? raw.username ?? raw.user?.email ?? null;

//   const planRaw =
//     raw.subscription_plan ??
//     raw.plan ??
//     raw.subscription ??
//     raw.user?.subscription_plan ??
//     "standard";

//   const plan: SubscriptionPlan =
//     planRaw === "premium" || planRaw === "healthy" ? planRaw : "standard";

//   if (!uid || !email) return null;
//   return { uid, email, subscription_plan: plan };
// };

// export const fetchProfile = async (): Promise<ProfileMinimal | null> => {
//   for (const ep of PROFILE_ENDPOINTS) {
//     try {
//       const url = withBase(`${ep}`);
//       const res = await authFetch(url, { method: "GET" });
//       if (!res.ok) continue;
//       const data = await res.json().catch(() => null);
//       const norm = normalizeProfile(data);
//       if (norm) return norm;
//     } catch {
//       /* next endpoint */
//     }
//   }
//   return null;
// };

// /** ====== Cookie’ni backend’dagi profil bilan sync qilish ====== */
// export const syncUserProfile = async (): Promise<ProfileMinimal | null> => {
//   const token = getAccessToken();
//   if (!token) return null;

//   const profile = await fetchProfile();
//   if (profile) {
//     const uc = getUserCookie();
//     if (uc) {
//       setUserCookie({
//         ...uc,
//         email: profile.email,
//         uid: profile.uid,
//         subscription_plan: profile.subscription_plan,
//       });
//     } else {
//       // kamdan-kam holat: token bor, cookie yo‘q — baribir saqlab qo‘yamiz
//       setUserCookie({
//         email: profile.email,
//         uid: profile.uid,
//         access: token,
//         refresh: getRefreshToken() || undefined,
//         subscription_plan: profile.subscription_plan,
//       });
//     }
//   }
//   return profile;
// };

// /** ====== Qo‘shimcha util: obuna talab qilinsa login va profil sync ====== */
// export const requireAuth = (loginPath = "/login"): boolean => {
//   const token = getAccessToken?.();
//   if (token) return true;

//   try {
//     const next = window.location.pathname + window.location.search;
//     window.location.assign(`${loginPath}?next=${encodeURIComponent(next)}`);
//   } catch {
//     window.location.assign(loginPath);
//   }
//   return false;
// };

// // Cookie’dagi subscription_plan qiymatini qaytarish uchun (ProtectedRoute foydalanadi)
// export const getSubscriptionPlan = (): "standard" | "healthy" | "premium" => {
//   return (getUserCookie?.()?.subscription_plan as any) ?? "standard";
// };

///////////////////////////////////////////////////////////////////////////////////////////////////

// import Cookies from "js-cookie";

// /** ====== API bazasi ====== */
// export const API_BASE_URL = import.meta.env.VITE_LOCAL_API_URL || "https://api.mazzaly.uz/api";

// console.log("🌍 API BASE URL:", API_BASE_URL);

// /** ====== User cookie ====== */
// export type SubscriptionPlan = "standard" | "healthy" | "premium";

// export interface UserCookie {
//   email: string;
//   uid: number | string;
//   access: string;
//   refresh?: string;
//   subscription_plan: SubscriptionPlan;
// }

// const COOKIE_NAME = "user";

// // ====== Cookie (Web) funksiyalari ======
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

// // ====== localStorage (Mini App) funksiyalari ======
// export export const getUserLocalStorage = (): UserCookie | null => {
//   if (typeof window === "undefined" || !window.localStorage) return null;
  
//   try {
//     const access = localStorage.getItem("access_token");
//     const refresh = localStorage.getItem("refresh_token");
//     const userStr = localStorage.getItem("user");
    
//     if (!access || !userStr) return null;
    
//     const user = JSON.parse(userStr);
    
//     return {
//       email: user.email || `telegram_${user.telegram_id}@mazzaly.uz`,
//       uid: user.id,
//       access: access,
//       refresh: refresh || undefined,
//       subscription_plan: user.subscription_plan || "standard",
//     };
//   } catch {
//     return null;
//   }
// };

// export const setUserLocalStorage = (data: UserCookie) => {
//   if (typeof window === "undefined" || !window.localStorage) return;
  
//   try {
//     localStorage.setItem("access_token", data.access);
//     if (data.refresh) {
//       localStorage.setItem("refresh_token", data.refresh);
//     }
//     localStorage.setItem("user", JSON.stringify({
//       id: data.uid,
//       email: data.email,
//       telegram_id: data.email.includes("telegram_") ? data.email.split("_")[1].split("@")[0] : null,
//       subscription_plan: data.subscription_plan,
//     }));
//   } catch (e) {
//     console.error("Failed to save to localStorage:", e);
//   }
// };

// // ====== Universal funksiyalar (Mini App yoki Web) ======
// export const logout = () => {
//   // Cookie'ni o'chirish (Web)
//   Cookies.remove(COOKIE_NAME);
  
//   // localStorage'ni o'chirish (Mini App)
//   if (typeof window !== "undefined" && window.localStorage) {
//     localStorage.removeItem("access_token");
//     localStorage.removeItem("refresh_token");
//     localStorage.removeItem("user");
//   }
  
//   window.location.reload();
// };

// export const getAccessToken = (): string | null => {
//   // Telegram Mini App'da localStorage'dan
//   if (isTelegramMiniApp()) {
//     return localStorage.getItem("access_token");
//   }
//   // Web saytda Cookie'dan
//   return getUserCookie()?.access || null;
// };

// export const getRefreshToken = (): string | null => {
//   // Telegram Mini App'da localStorage'dan
//   if (isTelegramMiniApp()) {
//     return localStorage.getItem("refresh_token");
//   }
//   // Web saytda Cookie'dan
//   return getUserCookie()?.refresh || null;
// };

// /** ====== URL helper: relative -> absolute ( /api/api/ bo‘lib ketmasin ) ====== */
// // const withBase = (input: RequestInfo | URL): string => {
// //   const s = String(input);

// //   // Agar absolute URL bo‘lsa, o‘sha-o‘sha
// //   try {
// //     new URL(s);
// //     return s;
// //   } catch {
// //     /* relative bo‘lsa davom etamiz */
// //   }

// //   const base = API_BASE_URL.endsWith("/") ? API_BASE_URL : API_BASE_URL + "/";

// //   let rel = s.replace(/^\//, ""); // boshidagi / ni olib tashlaymiz
// //   if (base.endsWith("/api/") && rel.startsWith("api/")) {
// //     rel = rel.slice(4); // 'api/' prefiksini kesamiz
// //   }

// //   return new URL(rel, base).toString();
// // };

// /** ====== URL helper: relative -> absolute ( /api/api/ bo‘lib ketmasin ) ====== */
// const withBase = (input: RequestInfo | URL): string => {
//   const s = String(input);

//   try {
//     new URL(s);
//     return s;
//   } catch {
//     /* continue */
//   }

//   // API bazasi
//   const base = API_BASE_URL.replace(/\/+$/, ""); // oxiridagi / larni olib tashlaymiz

//   // boshidagi / larni ham tozalaymiz
//   const rel = s.replace(/^\/+/, "");

//   // agar rel allaqachon "api/" bilan boshlansa, qayta qo‘shmaymiz
//   if (rel.startsWith("api/")) {
//     return `${base}/${rel.replace(/^api\//, "")}`;
//   }

//   // agar rel "token/" yoki "auth/" bilan boshlansa — to‘g‘ridan to‘g‘ri biriktiramiz
//   return `${base}/${rel}`;
// };

// /** ====== Token refresh ====== */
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
//         const res = await fetch(withBase("token/refresh/"), {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Accept: "application/json",
//           },
//           body: JSON.stringify({ refresh }),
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

// /** ====== authFetch: Accept-Language + token + refresh ====== */
// export const authFetch = async (
//   input: RequestInfo | URL,
//   init: RequestInit = {}
// ): Promise<Response> => {
//   let token = getAccessToken();
//   const headers = new Headers(init.headers || {});
//   const method = (init.method || "GET").toUpperCase();

//   headers.set("Accept", "application/json");

//   // til — backend ayrim joylarda header'ni kutadi
//   const lang = Cookies.get("language") || "uz";
//   headers.set("Accept-Language", lang);

//   if (!headers.has("Content-Type") && !["GET", "HEAD"].includes(method)) {
//     headers.set("Content-Type", "application/json");
//   }
//   if (token && !headers.has("Authorization")) {
//     // Guide bo'yicha: Bearer prefiksi KERAK EMAS
//     headers.set("Authorization", token);
//   }

//   const baseInit: RequestInit = {
//     ...init,
//     headers,
//     mode: "cors",
//     credentials: "include",
//   };

//   const doFetch = (h: Headers) =>
//     fetch(withBase(input), { ...baseInit, headers: h });

//   let res = await doFetch(headers);

//   // token yaroqsiz xolatini aniqlash
//   const shouldRefresh = async (r: Response) => {
//     try {
//       const data = await r.clone().json();
//       const detail = String(data?.detail || "").toLowerCase();
//       return (
//         data?.code === "token_not_valid" ||
//         (detail.includes("token") &&
//           (detail.includes("not valid") || detail.includes("expired")))
//       );
//     } catch {
//       return false;
//     }
//   };

//   // 401/403 bo‘lsa va token eskirgan bo‘lsa — refresh
//   if ((res.status === 401 || res.status === 403) && (await shouldRefresh(res))) {
//     const newAccess = await refreshAccessToken();
//     if (newAccess) {
//       token = newAccess;
//       const h2 = new Headers(headers);
//       h2.set("Authorization", `Bearer ${newAccess}`);
//       res = await doFetch(h2);
//       if (res.ok) return res;
//     }
//   }

//   // qo‘shimcha fallback auth sarlavhalari (ba’zi DRF loyihalari uchun)
//   if ((res.status === 401 || res.status === 403) && token) {
//     const hJWT = new Headers(headers);
//     hJWT.set("Authorization", `JWT ${token}`);
//     let res2 = await doFetch(hJWT);
//     if (res2.ok) return res2;

//     const hTok = new Headers(headers);
//     hTok.set("Authorization", `Token ${token}`);
//     res2 = await doFetch(hTok);
//     if (res2.ok) return res2;
//   }

//   if (res.status === 401) logout();
//   return res;
// };

// /** ====== Profilni backend’dan olish (bir nechta endpoint fallback) ====== */
// export type ProfileMinimal = {
//   uid: number | string;
//   email: string;
//   subscription_plan: SubscriptionPlan;
// };

// const PROFILE_ENDPOINTS = [
//   "users/me/",
//   "auth/me/",
//   "me/",
//   "user/me/",
//   "user/profile/",
//   "profile/",
//   "accounts/me/",
// ];

// const normalizeProfile = (raw: any): ProfileMinimal | null => {
//   if (!raw) return null;

//   const uid =
//     raw.uid ?? raw.id ?? raw.user_id ?? raw.pk ?? null;

//   const email =
//     raw.email ?? raw.username ?? raw.user?.email ?? null;

//   const planRaw =
//     raw.subscription_plan ??
//     raw.plan ??
//     raw.subscription ??
//     raw.user?.subscription_plan ??
//     "standard";

//   const plan: SubscriptionPlan =
//     planRaw === "premium" || planRaw === "healthy" ? planRaw : "standard";

//   if (!uid || !email) return null;
//   return { uid, email, subscription_plan: plan };
// };

// export const fetchProfile = async (): Promise<ProfileMinimal | null> => {
//   for (const ep of PROFILE_ENDPOINTS) {
//     try {
//       const url = withBase(`${ep}`);
//       const res = await authFetch(url, { method: "GET" });
//       if (!res.ok) continue;
//       const data = await res.json().catch(() => null);
//       const norm = normalizeProfile(data);
//       if (norm) return norm;
//     } catch {
//       /* next endpoint */
//     }
//   }
//   return null;
// };

// /** ====== Cookie’ni backend’dagi profil bilan sync qilish ====== */
// export const syncUserProfile = async (): Promise<ProfileMinimal | null> => {
//   const token = getAccessToken();
//   if (!token) return null;

//   const profile = await fetchProfile();
//   if (profile) {
//     const uc = getUserCookie();
//     if (uc) {
//       setUserCookie({
//         ...uc,
//         email: profile.email,
//         uid: profile.uid,
//         subscription_plan: profile.subscription_plan,
//       });
//     } else {
//       // kamdan-kam holat: token bor, cookie yo‘q — baribir saqlab qo‘yamiz
//       setUserCookie({
//         email: profile.email,
//         uid: profile.uid,
//         access: token,
//         refresh: getRefreshToken() || undefined,
//         subscription_plan: profile.subscription_plan,
//       });
//     }
//   }
//   return profile;
// };

// /** ====== Qo‘shimcha util: obuna talab qilinsa login va profil sync ====== */
// export const requireAuth = (loginPath = "/login"): boolean => {
//   const token = getAccessToken?.();
//   if (token) return true;

//   try {
//     const next = window.location.pathname + window.location.search;
//     window.location.assign(`${loginPath}?next=${encodeURIComponent(next)}`);
//   } catch {
//     window.location.assign(loginPath);
//   }
//   return false;
// };

// // Cookie'dagi subscription_plan qiymatini qaytarish uchun (ProtectedRoute foydalanadi)
// export const getSubscriptionPlan = (): "standard" | "healthy" | "premium" => {
//   if (isTelegramMiniApp()) {
//     const userData = getUserLocalStorage();
//     return (userData?.subscription_plan as any) ?? "standard";
//   }
//   return (getUserCookie?.()?.subscription_plan as any) ?? "standard";
// };

// /** ====== Telegram Mini App Detection ====== */
// export const isTelegramMiniApp = (): boolean => {
//   return typeof window !== "undefined" && 
//          typeof (window as any).Telegram !== "undefined" && 
//          typeof (window as any).Telegram.WebApp !== "undefined";
// };

// /** ====== Telegram WebApp Interface ====== */
// export interface TelegramWebApp {
//   initData: string;
//   initDataUnsafe: {
//     user?: {
//       id: number;
//       first_name: string;
//       last_name?: string;
//       username?: string;
//       language_code?: string;
//       photo_url?: string;
//     };
//     auth_date?: number;
//     hash?: string;
//   };
//   ready: () => void;
//   expand: () => void;
//   close: () => void;
//   showAlert: (message: string) => void;
//   showConfirm: (message: string) => Promise<boolean>;
//   MainButton: {
//     text: string;
//     show: () => void;
//     hide: () => void;
//     showProgress: () => void;
//     hideProgress: () => void;
//     onClick: (callback: () => void) => void;
//   };
//   BackButton: {
//     show: () => void;
//     hide: () => void;
//     onClick: (callback: () => void) => void;
//   };
//   themeParams: {
//     bg_color?: string;
//     text_color?: string;
//     hint_color?: string;
//     link_color?: string;
//     button_color?: string;
//     button_text_color?: string;
//   };
//   backgroundColor: string;
//   colorScheme: "light" | "dark";
// }

// export const getTelegramWebApp = (): TelegramWebApp | null => {
//   if (!isTelegramMiniApp()) return null;
//   return (window as any).Telegram.WebApp as TelegramWebApp;
// };

// /** ====== Telegram Authentication ====== */
// export interface TelegramAuthResponse {
//   access: string;
//   refresh: string;
//   user: {
//     id: number;
//     email: string | null;
//     telegram_id: string;
//     first_name: string;
//     last_name?: string;
//     username?: string;
//     login_method: "telegram" | "email" | "both";
//     is_email_verified: boolean;
//   };
// }

// export const loginWithTelegram = async (): Promise<TelegramAuthResponse | null> => {
//   const tg = getTelegramWebApp();
//   if (!tg) {
//     console.warn("Not running in Telegram Mini App");
//     return null;
//   }

//   const initData = tg.initData;
//   if (!initData) {
//     console.error("No initData available from Telegram");
//     return null;
//   }

//   try {
//     const response = await fetch(withBase("telegram-auth/"), {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Accept: "application/json",
//       },
//       body: JSON.stringify({ init_data: initData }),
//     });

//     if (!response.ok) {
//       const error = await response.json().catch(() => ({}));
//       throw new Error(error.detail || "Telegram authentication failed");
//     }

//     const data = await response.json() as TelegramAuthResponse;

//     // Mini App uchun - localStorage'ga saqlash (Guide bo'yicha)
//     setUserLocalStorage({
//       email: data.user.email || `telegram_${data.user.telegram_id}@mazzaly.uz`,
//       uid: data.user.id,
//       access: data.access,
//       refresh: data.refresh,
//       subscription_plan: "standard", // Default, backend will update if needed
//     });

//     // Cookie'ga ham saqlash (agar kerak bo'lsa)
//     setUserCookie({
//       email: data.user.email || `telegram_${data.user.telegram_id}@mazzaly.uz`,
//       uid: data.user.id,
//       access: data.access,
//       refresh: data.refresh,
//       subscription_plan: "standard",
//     });

//     return data;
//   } catch (error) {
//     console.error("Telegram login error:", error);
//     throw error;
//   }
// };

// /** ====== Email Linking (for Telegram users) ====== */
// export const sendEmailOTP = async (email: string): Promise<{ message: string; email: string; expires_in: number }> => {
//   const token = getAccessToken();
//   if (!token) throw new Error("Not authenticated");

//   const response = await fetch(withBase("mini-app/auth/connect-email/"), {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: token, // No "Bearer " prefix per guide
//     },
//     body: JSON.stringify({ email }),
//   });

//   if (!response.ok) {
//     const error = await response.json().catch(() => ({}));
//     throw new Error(error.detail || "Failed to send OTP");
//   }

//   return await response.json();
// };

// export const verifyEmailOTP = async (email: string, otp: string): Promise<TelegramAuthResponse> => {
//   const token = getAccessToken();
//   if (!token) throw new Error("Not authenticated");

//   const response = await fetch(withBase("mini-app/auth/OTP/"), {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: token,
//     },
//     body: JSON.stringify({ email, otp }),
//   });

//   if (!response.ok) {
//     const error = await response.json().catch(() => ({}));
//     throw new Error(error.detail || "Invalid OTP");
//   }

//   const data = await response.json() as TelegramAuthResponse;

//   // Mini App uchun localStorage'ga yangilash
//   if (isTelegramMiniApp()) {
//     setUserLocalStorage({
//       email: data.user.email || "",
//       uid: data.user.id,
//       access: data.access,
//       refresh: data.refresh,
//       subscription_plan: "standard",
//     });
//   }

//   // Web uchun Cookie'ga yangilash
//   setUserCookie({
//     email: data.user.email || "",
//     uid: data.user.id,
//     access: data.access,
//     refresh: data.refresh,
//     subscription_plan: "standard",
//   });

//   return data;
// };

// /** ====== Telegram Account Linking (for web users) ====== */
// export interface TelegramLinkResponse {
//   deep_link: string;
//   expires_in: number;
//   expires_at: string;
// }

// export const getTelegramLinkURL = async (): Promise<TelegramLinkResponse> => {
//   const token = getAccessToken();
//   if (!token) throw new Error("Not authenticated");

//   const response = await fetch(withBase("mini-app/auth/connect-telegram/link/"), {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: token,
//     },
//     body: JSON.stringify({}),
//   });

//   if (!response.ok) {
//     const error = await response.json().catch(() => ({}));
//     throw new Error(error.detail || "Failed to generate Telegram link");
//   }

//   return await response.json();
// };

//////////////////////////////////////////////////////////////////////////////////////////////////////
// auth.ts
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
    
    if (!access || !userStr) return null;
    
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
    
    if (!access || !userStr) return null;
    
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
  
  // sessionStorage'ni o'chirish (Web)
  if (typeof window !== "undefined" && window.sessionStorage) {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("refresh_token");
    sessionStorage.removeItem("user");
  }
  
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
    // Web saytda sessionStorage'dan (temporary test)
    const userSession = getUserSessionStorage();
    const token = userSession?.access || null;
    console.log('🔑 getAccessToken: Web mode (sessionStorage), data exists:', !!userSession, 'token exists:', !!token);
    if (userSession) {
      console.log('🔑 Session data:', { email: userSession.email, uid: userSession.uid, hasAccess: !!userSession.access });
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
    // Web saytda sessionStorage'dan
    const userSession = getUserSessionStorage();
    const token = userSession?.refresh || null;
    console.log('🔄 getRefreshToken: Web mode (sessionStorage), token exists:', !!token);
    return token;
  } catch (error) {
    console.error('❌ Error getting refresh token:', error);
    return null;
  }
};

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
          // Update both storage types
          const user = getUserCookie();
          if (user) {
            setUserCookie({ ...user, access: data.access });
          }
          
          // Update sessionStorage for web users
          const userSession = getUserSessionStorage();
          if (userSession) {
            setUserSessionStorage({ ...userSession, access: data.access });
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
  const method = (init.method || "GET").toUpperCase();

  headers.set("Accept", "application/json");

  // til — backend ayrim joylarda header'ni kutadi
  const lang = Cookies.get("language") || "uz";
  headers.set("Accept-Language", lang);

  if (!headers.has("Content-Type") && !["GET", "HEAD"].includes(method)) {
    headers.set("Content-Type", "application/json");
  }
  if (token && !headers.has("Authorization")) {
    // ✅ Bearer prefiksini qo'shish (standard REST API format)
    headers.set("Authorization", `Bearer ${token}`);
    console.log("🔑 Authorization header set:", `Bearer ${token.substring(0, 20)}...`);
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
  if (isTelegramMiniApp()) {
    const userData = getUserLocalStorage();
    return (userData?.subscription_plan as any) ?? "standard";
  }
  // Web users - check sessionStorage first, then cookies
  const userSession = getUserSessionStorage();
  if (userSession?.subscription_plan) {
    return userSession.subscription_plan as any;
  }
  const userCookie = getUserCookie();
  return (userCookie?.subscription_plan as any) ?? "standard";
};

/** ====== Telegram Mini App Detection ====== */
export const isTelegramMiniApp = (): boolean => {
  // Primary detection: Check for Telegram WebApp object
  const hasWebAppSDK = typeof window !== "undefined" && 
                       typeof (window as any).Telegram !== "undefined" && 
                       typeof (window as any).Telegram.WebApp !== "undefined";
  
  // Fallback detection: Check UserAgent for Telegram
  const isTelegramUserAgent = typeof navigator !== "undefined" && 
                              navigator.userAgent.includes('Telegram');
  
  // Final decision: prefer WebApp SDK, fallback to UserAgent
  const isInTelegram = hasWebAppSDK || isTelegramUserAgent;
  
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
  const token = getAccessToken();
  if (!token) {
    console.error("❌ No auth token found");
    throw new Error("Not authenticated");
  }

  console.log("🔗 Requesting Telegram link from backend...");

  const response = await fetch(withBase("mini-app/auth/connect-telegram/link/"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token,
    },
    body: JSON.stringify({}),
  });

  console.log("📡 Response status:", response.status);

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    console.error("❌ Failed to get Telegram link:", error);
    
    // Agar allaqachon bog'langan bo'lsa
    if (response.status === 400 && error.detail?.toLowerCase().includes("already linked")) {
      console.log("✅ Account already linked to Telegram");
      throw new Error("Account already linked to Telegram");
    }
    
    throw new Error(error.detail || error.message || "Failed to generate Telegram link");
  }

  const data = await response.json();
  console.log("✅ Telegram link generated successfully:", data.deep_link);
  
  return data;
};
