// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Loader2 } from "lucide-react";
// import Cookies from "js-cookie";
// import { useToast } from "@/hooks/use-toast";

// const API_BASE_URL = "https://api.mazzaly.uz/api";

// const translations = {
//   uz: {
//     signupTitle: "Ro‘yxatdan o‘tish",
//     loginTitle: "Tizimga kirish",
//     signupDescription: "Mazzaly hisobingizni yarating",
//     loginDescription: "Mazzaly hisobingizga kiring",
//     firstNamePlaceholder: "Ismingiz",
//     lastNamePlaceholder: "Familiyangiz",
//     emailPlaceholder: "Email",
//     passwordPlaceholder: "Parol (kamida 8 ta belgi)",
//     verifyCodePlaceholder: "Tasdiqlash kodi (emaildan)",
//     verifyButton: "Emailni tasdiqlash",
//     signupButton: "Ro‘yxatdan o‘tish",
//     loginButton: "Tizimga kirish",
//     hasAccount: "Hisobingiz bormi? Kirish",
//     noAccount: "Hisob yo‘qmi? Ro‘yxatdan o‘tish",
//     emailNotVerifiedTitle: "Email tasdiqlanmagan",
//     emailNotVerifiedDescription: "Pochta orqali yuborilgan kodni kiriting.",
//     loginError: "Kirishda xatolik.",
//     loginSuccessTitle: "Kirish muvaffaqiyatli",
//     loginSuccessDescription: "Xush kelibsiz!",
//     tokenError: "Tokenlar olinmadi.",
//     signupError: "Ro‘yxatdan o‘tishda xatolik.",
//     signupSuccessTitle: "Ro‘yxatdan o‘tildi",
//     signupSuccessDescription: "Emailingizga yuborilgan kodni tasdiqlang.",
//     verificationError: "Tasdiqlashda xatolik.",
//     verificationSuccessTitle: "Email tasdiqlandi",
//     verificationSuccessDescription: "Endi tizimga kirishingiz mumkin.",
//     invalidJson: "Noto‘g‘ri javob formati (JSON emas).",
//   },
//   ru: {
//     signupTitle: "Регистрация",
//     loginTitle: "Вход",
//     signupDescription: "Создайте свой аккаунт Mazzaly",
//     loginDescription: "Войдите в свой аккаунт Mazzaly",
//     firstNamePlaceholder: "Имя",
//     lastNamePlaceholder: "Фамилия",
//     emailPlaceholder: "Электронная почта",
//     passwordPlaceholder: "Пароль (минимум 8 символов)",
//     verifyCodePlaceholder: "Код подтверждения (из почты)",
//     verifyButton: "Подтвердить почту",
//     signupButton: "Зарегистрироваться",
//     loginButton: "Войти",
//     hasAccount: "Уже есть аккаунт? Войти",
//     noAccount: "Нет аккаунта? Зарегистрироваться",
//     emailNotVerifiedTitle: "Электронная почта не подтверждена",
//     emailNotVerifiedDescription: "Введите код, отправленный на вашу почту.",
//     loginError: "Ошибка при входе.",
//     loginSuccessTitle: "Вход успешен",
//     loginSuccessDescription: "Добро пожаловать!",
//     tokenError: "Токены не получены.",
//     signupError: "Ошибка при регистрации.",
//     signupSuccessTitle: "Вы успешно зарегистрировались",
//     signupSuccessDescription: "Подтвердите код, отправленный на вашу почту.",
//     verificationError: "Ошибка при подтверждении.",
//     verificationSuccessTitle: "Электронная почта подтверждена",
//     verificationSuccessDescription: "Теперь вы можете войти в систему.",
//     invalidJson: "Неверный формат ответа (не JSON).",
//   },
// };

// const AuthPage = () => {
//   const [isSignup, setIsSignup] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [firstName, setFirstName] = useState("");
//   const [lastName, setLastName] = useState("");
//   const [verificationCode, setVerificationCode] = useState("");
//   const [showVerificationInput, setShowVerificationInput] = useState(false);
//   const [language, setLanguage] = useState(() => Cookies.get("language")); // Cookie'dan tilni olamiz

//   const navigate = useNavigate();
//   const { toast } = useToast();

//   const t = translations[language];

//   useEffect(() => {
//     Cookies.set("language", language, { expires: 365 });
//   }, [language]);

//   const saveUserToCookie = (
//     user: any,
//     access: string,
//     refresh: string,
//     plan: string
//   ) => {
//     Cookies.set(
//       "user",
//       JSON.stringify({
//         email: user.email,
//         uid: user.id || "no-id",
//         access,
//         refresh,
//         subscription_plan: plan || "standard",
//       }),
//       { expires: 7 }
//     );
//   };

//   const handleLogin = async () => {
//     setIsLoading(true);
//     try {
//       const res = await fetch(`${API_BASE_URL}/login/`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });

//       const text = await res.text();
//       let data = null;
//       try {
//         data = JSON.parse(text);
//       } catch {
//         throw new Error(t.invalidJson);
//       }

//       if (!res.ok) {
//         if (data.detail?.includes("Email not verified")) {
//           setShowVerificationInput(true);
//           toast({
//             variant: "destructive",
//             title: t.emailNotVerifiedTitle,
//             description: t.emailNotVerifiedDescription,
//           });
//           return;
//         }
//         throw new Error(data.detail || t.loginError);
//       }

//       const access = data.access || data.access_access;
//       const refresh = data.refresh;
//       const user = data.user || { email };
//       const plan = data.subscription_plan || "standard";

//       if (!access || !refresh) throw new Error(t.tokenError);

//       saveUserToCookie(user, access, refresh, plan);
//       toast({
//         title: t.loginSuccessTitle,
//         description: t.loginSuccessDescription,
//       });
//       navigate("/");
//     } catch (err: any) {
//       toast({
//         variant: "destructive",
//         title: t.loginError,
//         description: err.message,
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleSignup = async () => {
//   setIsLoading(true);
//   try {
//     const payload = {
//       email,
//       password,
//       first_name: firstName,
//       last_name: lastName,
//     };

//     console.log("Signup payload:", payload);

//     const res = await fetch(`${API_BASE_URL}/register/`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(payload), 
//     });

//     const text = await res.text();
//     console.log("Signup response text:", text); 
    
//     let data = null;
//     try {
//       data = JSON.parse(text);
//     } catch {
//       throw new Error(t.invalidJson);
//     }

//     if (!res.ok) {
//       const errorMessage =
//         data.detail || Object.values(data).flat().join(", ") || t.signupError;
//       throw new Error(errorMessage);
//     }

//     toast({
//       title: t.signupSuccessTitle,
//       description: t.signupSuccessDescription,
//     });

//     setShowVerificationInput(true);
//   } catch (err: any) {
//     toast({
//       variant: "destructive",
//       title: t.signupError,
//       description: err.message,
//     });
//   } finally {
//     setIsLoading(false);
//   }
// };

//   const handleVerifyEmail = async () => {
//     setIsLoading(true);
//     try {
//       const res = await fetch(`${API_BASE_URL}/verify-email/`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, code: verificationCode }),
//       });

//       const text = await res.text();
//       let data = null;
//       try {
//         data = JSON.parse(text);
//       } catch {
//         throw new Error(t.invalidJson);
//       }

//       if (!res.ok) {
//         throw new Error(data.detail || t.verificationError);
//       }

//       toast({
//         title: t.verificationSuccessTitle,
//         description: t.verificationSuccessDescription,
//       });
//       setShowVerificationInput(false);
//       // navigate("/");
//     } catch (err: any) {
//       toast({
//         variant: "destructive",
//         title: t.verificationError,
//         description: err.message,
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-white flex items-center justify-center p-4">
//       <Card className="w-full max-w-md">
//         <CardHeader>
//           <CardTitle className="text-2xl text-center">
//             {isSignup ? t.signupTitle : t.loginTitle}
//           </CardTitle>
//           <CardDescription className="text-center">
//             {isSignup ? t.signupDescription : t.loginDescription}
//           </CardDescription>
//         </CardHeader>
//         <CardContent>
//           <form
//             className="space-y-4"
//             onSubmit={(e) => {
//               e.preventDefault();
//               if (showVerificationInput) {
//                 handleVerifyEmail();
//               } else {
//                 isSignup ? handleSignup() : handleLogin();
//               }
//             }}
//           >
//             {isSignup && !showVerificationInput && (
//               <>
//                 <Input
//                   placeholder={t.firstNamePlaceholder}
//                   value={firstName}
//                   onChange={(e) => setFirstName(e.target.value)}
//                   required
//                 />
//                 <Input
//                   placeholder={t.lastNamePlaceholder}
//                   value={lastName}
//                   onChange={(e) => setLastName(e.target.value)}
//                   required
//                 />
//               </>
//             )}

//             {!showVerificationInput && (
//               <>
//                 <Input
//                   type="email"
//                   placeholder={t.emailPlaceholder}
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                 />
//                 <Input
//                   type="password"
//                   placeholder={t.passwordPlaceholder}
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   required
//                 />
//               </>
//             )}

//             {showVerificationInput && (
//               <Input
//                 placeholder={t.verifyCodePlaceholder}
//                 value={verificationCode}
//                 onChange={(e) => setVerificationCode(e.target.value)}
//                 required
//               />
//             )}

//             <Button type="submit" className="w-full" disabled={isLoading}>
//               {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
//               {showVerificationInput
//                 ? t.verifyButton
//                 : isSignup
//                 ? t.signupButton
//                 : t.loginButton}
//             </Button>
//           </form>

//           {!showVerificationInput && (
//             <div className="text-center mt-4">
//               <Button
//                 variant="link"
//                 className="text-sm"
//                 onClick={() => setIsSignup(!isSignup)}
//               >
//                 {isSignup ? t.hasAccount : t.noAccount}
//               </Button>
//             </div>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default AuthPage;

////////////////////////////////////////////////////////////////////////////////////////////////////////

// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Loader2 } from "lucide-react";
// import Cookies from "js-cookie";
// import { useToast } from "@/hooks/use-toast";
// import { isTelegramMiniApp, loginWithTelegram, getAccessToken, setUserSessionStorage } from "@/utils/auth";

// const API_BASE_URL = "https://api.mazzaly.uz/api";

// const translations = {
//   uz: {
//     signupTitle: "Ro‘yxatdan o‘tish",
//     loginTitle: "Tizimga kirish",
//     signupDescription: "Mazzaly hisobingizni yarating",
//     loginDescription: "Mazzaly hisobingizga kiring",
//     firstNamePlaceholder: "Ismingiz",
//     lastNamePlaceholder: "Familiyangiz",
//     emailPlaceholder: "Email",
//     passwordPlaceholder: "Parol (kamida 8 ta belgi)",
//     verifyCodePlaceholder: "Tasdiqlash kodi (emaildan)",
//     verifyButton: "Emailni tasdiqlash",
//     signupButton: "Ro‘yxatdan o‘tish",
//     loginButton: "Tizimga kirish",
//     hasAccount: "Hisobingiz bormi? Kirish",
//     noAccount: "Hisob yo‘qmi? Ro‘yxatdan o‘tish",
//     emailNotVerifiedTitle: "Email tasdiqlanmagan",
//     emailNotVerifiedDescription: "Pochta orqali yuborilgan kodni kiriting.",
//     loginError: "Kirishda xatolik.",
//     loginSuccessTitle: "Kirish muvaffaqiyatli",
//     loginSuccessDescription: "Xush kelibsiz!",
//     tokenError: "Tokenlar olinmadi.",
//     signupError: "Ro‘yxatdan o‘tishda xatolik.",
//     signupSuccessTitle: "Ro‘yxatdan o‘tildi",
//     signupSuccessDescription: "Emailingizga yuborilgan kodni tasdiqlang.",
//     verificationError: "Tasdiqlashda xatolik.",
//     verificationSuccessTitle: "Email tasdiqlandi",
//     verificationSuccessDescription: "Endi tizimga kirishingiz mumkin.",
//     invalidJson: "Noto‘g‘ri javob formati (JSON emas).",
//   },
//   ru: {
//     signupTitle: "Регистрация",
//     loginTitle: "Вход",
//     signupDescription: "Создайте свой аккаунт Mazzaly",
//     loginDescription: "Войдите в свой аккаунт Mazzaly",
//     firstNamePlaceholder: "Имя",
//     lastNamePlaceholder: "Фамилия",
//     emailPlaceholder: "Электронная почта",
//     passwordPlaceholder: "Пароль (минимум 8 символов)",
//     verifyCodePlaceholder: "Код подтверждения (из почты)",
//     verifyButton: "Подтвердить почту",
//     signupButton: "Зарегистрироваться",
//     loginButton: "Войти",
//     hasAccount: "Уже есть аккаунт? Войти",
//     noAccount: "Нет аккаунта? Зарегистрироваться",
//     emailNotVerifiedTitle: "Электронная почта не подтверждена",
//     emailNotVerifiedDescription: "Введите код, отправленный на вашу почту.",
//     loginError: "Ошибка при входе.",
//     loginSuccessTitle: "Вход успешен",
//     loginSuccessDescription: "Добро пожаловать!",
//     tokenError: "Токены не получены.",
//     signupError: "Ошибка при регистрации.",
//     signupSuccessTitle: "Вы успешно зарегистрировались",
//     signupSuccessDescription: "Подтвердите код, отправленный на вашу почту.",
//     verificationError: "Ошибка при подтверждении.",
//     verificationSuccessTitle: "Электронная почта подтверждена",
//     verificationSuccessDescription: "Теперь вы можете войти в систему.",
//     invalidJson: "Неверный формат ответа (не JSON).",
//   },
// };

// const AuthPage = () => {
//   const [isSignup, setIsSignup] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [firstName, setFirstName] = useState("");
//   const [lastName, setLastName] = useState("");
//   const [verificationCode, setVerificationCode] = useState("");
//   const [showVerificationInput, setShowVerificationInput] = useState(false);
//   const [language, setLanguage] = useState(() => Cookies.get("language")); // Cookie'dan tilni olamiz

//   const navigate = useNavigate();
//   const { toast } = useToast();

//   const t = translations[language];

//   useEffect(() => {
//     Cookies.set("language", language, { expires: 365 });
//   }, [language]);

//   // Telegram Mini App: Redirect to home (no login page needed)
//   useEffect(() => {
//     if (isTelegramMiniApp()) {
//       console.log("📱 Running in Telegram Mini App - Redirecting to home");
//       navigate("/", { replace: true });
//     }
//   }, [navigate]);

//   // Telegram Mini App: Auto-authenticate and redirect
//   useEffect(() => {
//     const handleTelegramAuth = async () => {
//       if (!isTelegramMiniApp()) return;

//       // If already authenticated, redirect
//       const token = getAccessToken();
//       if (token) {
//         navigate("/", { replace: true });
//         return;
//       }

//       // Try to authenticate with Telegram
//       try {
//         setIsLoading(true);
//         const result = await loginWithTelegram();
//         if (result) {
//           toast({
//             title: t.loginSuccessTitle,
//             description: t.loginSuccessDescription,
//           });
//           navigate("/", { replace: true });
//         }
//       } catch (error: any) {
//         console.error("Telegram auth error:", error);
//         toast({
//           variant: "destructive",
//           title: t.loginError,
//           description: error.message || "Telegram authentication failed",
//         });
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     handleTelegramAuth();
//   }, [navigate, toast, t]);

//   const saveUserToCookie = (
//     user: any,
//     access: string,
//     refresh: string,
//     plan: string
//   ) => {
//     Cookies.set(
//       "user",
//       JSON.stringify({
//         email: user.email,
//         uid: user.id || "no-id",
//         access,
//         refresh,
//         subscription_plan: plan || "standard",
//       }),
//       { expires: 7 }
//     );
//   };

//   const handleLogin = async () => {
//     setIsLoading(true);
//     try {
//       const res = await fetch(`${API_BASE_URL}/login/`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });

//       const text = await res.text();
//       let data = null;
//       try {
//         data = JSON.parse(text);
//       } catch {
//         throw new Error(t.invalidJson);
//       }

//       if (!res.ok) {
//         if (data.detail?.includes("Email not verified")) {
//           setShowVerificationInput(true);
//           toast({
//             variant: "destructive",
//             title: t.emailNotVerifiedTitle,
//             description: t.emailNotVerifiedDescription,
//           });
//           return;
//         }
//         throw new Error(data.detail || t.loginError);
//       }

//       const access = data.access || data.access_access;
//       const refresh = data.refresh;
//       const user = data.user || { email };
//       const plan = data.subscription_plan || "standard";

//       if (!access || !refresh) throw new Error(t.tokenError);

//       saveUserToCookie(user, access, refresh, plan);
//       toast({
//         title: t.loginSuccessTitle,
//         description: t.loginSuccessDescription,
//       });
//       navigate("/");
//     } catch (err: any) {
//       toast({
//         variant: "destructive",
//         title: t.loginError,
//         description: err.message,
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleSignup = async () => {
//   setIsLoading(true);
//   try {
//     const payload = {
//       email,
//       password,
//       first_name: firstName,
//       last_name: lastName,
//     };

//     console.log("Signup payload:", payload);

//     const res = await fetch(`${API_BASE_URL}/register/`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(payload), 
//     });

//     const text = await res.text();
//     console.log("Signup response text:", text); 
    
//     let data = null;
//     try {
//       data = JSON.parse(text);
//     } catch {
//       throw new Error(t.invalidJson);
//     }

//     if (!res.ok) {
//       const errorMessage =
//         data.detail || Object.values(data).flat().join(", ") || t.signupError;
//       throw new Error(errorMessage);
//     }

//     toast({
//       title: t.signupSuccessTitle,
//       description: t.signupSuccessDescription,
//     });

//     setShowVerificationInput(true);
//   } catch (err: any) {
//     toast({
//       variant: "destructive",
//       title: t.signupError,
//       description: err.message,
//     });
//   } finally {
//     setIsLoading(false);
//   }
// };

//   const handleVerifyEmail = async () => {
//     setIsLoading(true);
//     try {
//       const res = await fetch(`${API_BASE_URL}/verify-email/`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, code: verificationCode }),
//       });

//       const text = await res.text();
//       let data = null;
//       try {
//         data = JSON.parse(text);
//       } catch {
//         throw new Error(t.invalidJson);
//       }

//       if (!res.ok) {
//         throw new Error(data.detail || t.verificationError);
//       }

//       toast({
//         title: t.verificationSuccessTitle,
//         description: t.verificationSuccessDescription,
//       });
//       setShowVerificationInput(false);
//       // navigate("/");
//     } catch (err: any) {
//       toast({
//         variant: "destructive",
//         title: t.verificationError,
//         description: err.message,
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // If Telegram Mini App, show loading while authenticating
//   if (isTelegramMiniApp()) {
//     return (
//       <div className="min-h-screen bg-white flex items-center justify-center p-4">
//         <Card className="w-full max-w-md">
//           <CardContent className="pt-6">
//             <div className="flex flex-col items-center justify-center space-y-4">
//               <Loader2 className="h-8 w-8 animate-spin text-primary" />
//               <p className="text-muted-foreground text-center">
//                 {isLoading ? "Telegram orqali autentifikatsiya qilinmoqda..." : "Yuklanmoqda..."}
//               </p>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-white flex items-center justify-center p-4">
//       <Card className="w-full max-w-md">
//         <CardHeader>
//           <CardTitle className="text-2xl text-center">
//             {isSignup ? t.signupTitle : t.loginTitle}
//           </CardTitle>
//           <CardDescription className="text-center">
//             {isSignup ? t.signupDescription : t.loginDescription}
//           </CardDescription>
//         </CardHeader>
//         <CardContent>
//           <form
//             className="space-y-4"
//             onSubmit={(e) => {
//               e.preventDefault();
//               if (showVerificationInput) {
//                 handleVerifyEmail();
//               } else {
//                 isSignup ? handleSignup() : handleLogin();
//               }
//             }}
//           >
//             {isSignup && !showVerificationInput && (
//               <>
//                 <Input
//                   placeholder={t.firstNamePlaceholder}
//                   value={firstName}
//                   onChange={(e) => setFirstName(e.target.value)}
//                   required
//                 />
//                 <Input
//                   placeholder={t.lastNamePlaceholder}
//                   value={lastName}
//                   onChange={(e) => setLastName(e.target.value)}
//                   required
//                 />
//               </>
//             )}

//             {!showVerificationInput && (
//               <>
//                 <Input
//                   type="email"
//                   placeholder={t.emailPlaceholder}
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                 />
//                 <Input
//                   type="password"
//                   placeholder={t.passwordPlaceholder}
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   required
//                 />
//               </>
//             )}

//             {showVerificationInput && (
//               <Input
//                 placeholder={t.verifyCodePlaceholder}
//                 value={verificationCode}
//                 onChange={(e) => setVerificationCode(e.target.value)}
//                 required
//               />
//             )}

//             <Button type="submit" className="w-full" disabled={isLoading}>
//               {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
//               {showVerificationInput
//                 ? t.verifyButton
//                 : isSignup
//                 ? t.signupButton
//                 : t.loginButton}
//             </Button>
//           </form>

//           {!showVerificationInput && (
//             <div className="text-center mt-4">
//               <Button
//                 variant="link"
//                 className="text-sm"
//                 onClick={() => setIsSignup(!isSignup)}
//               >
//                 {isSignup ? t.hasAccount : t.noAccount}
//               </Button>
//             </div>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default AuthPage;

//////////////////////////////////////////////////////////////////////////////////////////////////////////
// AuthPage.tsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import Cookies from "js-cookie";
import { useToast } from "@/hooks/use-toast";
import { isTelegramMiniApp, setUserCookie, setUserLocalStorage, getAccessToken, hasTelegramInitData } from "@/utils/auth";
import { useTelegramAuth } from "@/hooks/useTelegramAuth";

const API_BASE_URL = "https://api.mazzaly.uz/api";

const translations = {
  uz: {
    signupTitle: "Ro‘yxatdan o‘tish",
    loginTitle: "Tizimga kirish",
    signupDescription: "Mazzaly hisobingizni yarating",
    loginDescription: "Mazzaly hisobingizga kiring",
    firstNamePlaceholder: "Ismingiz",
    lastNamePlaceholder: "Familiyangiz",
    emailPlaceholder: "Email",
    passwordPlaceholder: "Parol (kamida 8 ta belgi)",
    verifyCodePlaceholder: "Tasdiqlash kodi (emaildan)",
    verifyButton: "Emailni tasdiqlash",
    signupButton: "Ro‘yxatdan o‘tish",
    loginButton: "Tizimga kirish",
    hasAccount: "Hisobingiz bormi? Kirish",
    noAccount: "Hisob yo‘qmi? Ro‘yxatdan o‘tish",
    emailNotVerifiedTitle: "Email tasdiqlanmagan",
    emailNotVerifiedDescription: "Pochta orqali yuborilgan kodni kiriting.",
    loginError: "Kirishda xatolik.",
    loginSuccessTitle: "Kirish muvaffaqiyatli",
    loginSuccessDescription: "Xush kelibsiz!",
    tokenError: "Tokenlar olinmadi.",
    signupError: "Ro‘yxatdan o‘tishda xatolik.",
    signupSuccessTitle: "Ro‘yxatdan o‘tildi",
    signupSuccessDescription: "Emailingizga yuborilgan kodni tasdiqlang.",
    verificationError: "Tasdiqlashda xatolik.",
    verificationSuccessTitle: "Email tasdiqlandi",
    verificationSuccessDescription: "Endi tizimga kirishingiz mumkin.",
    invalidJson: "Noto‘g‘ri javob formati (JSON emas).",
  },
  ru: {
    signupTitle: "Регистрация",
    loginTitle: "Вход",
    signupDescription: "Создайте свой аккаунт Mazzaly",
    loginDescription: "Войдите в свой аккаунт Mazzaly",
    firstNamePlaceholder: "Имя",
    lastNamePlaceholder: "Фамилия",
    emailPlaceholder: "Электронная почта",
    passwordPlaceholder: "Пароль (минимум 8 символов)",
    verifyCodePlaceholder: "Код подтверждения (из почты)",
    verifyButton: "Подтвердить почту",
    signupButton: "Зарегистрироваться",
    loginButton: "Войти",
    hasAccount: "Уже есть аккаунт? Войти",
    noAccount: "Нет аккаунта? Зарегистрироваться",
    emailNotVerifiedTitle: "Электронная почта не подтверждена",
    emailNotVerifiedDescription: "Введите код, отправленный на вашу почту.",
    loginError: "Ошибка при входе.",
    loginSuccessTitle: "Вход успешен",
    loginSuccessDescription: "Добро пожаловать!",
    tokenError: "Токены не получены.",
    signupError: "Ошибка при регистрации.",
    signupSuccessTitle: "Вы успешно зарегистрировались",
    signupSuccessDescription: "Подтвердите код, отправленный на вашу почту.",
    verificationError: "Ошибка при подтверждении.",
    verificationSuccessTitle: "Электронная почта подтверждена",
    verificationSuccessDescription: "Теперь вы можете войти в систему.",
    invalidJson: "Неверный формат ответа (не JSON).",
  },
};

const AuthPage = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [showVerificationInput, setShowVerificationInput] = useState(false);
  const [language, setLanguage] = useState(() => Cookies.get("language")); // Cookie'dan tilni olamiz

  const navigate = useNavigate();
  const { toast } = useToast();

  // Use Telegram auth hook for status monitoring
  const { isAuthenticating, isAuthenticated } = useTelegramAuth();

  // Auto redirect if authenticated via Telegram
  useEffect(() => {
    if (isAuthenticated || getAccessToken()) {
      console.log('✅ AuthPage: User is authenticated, redirecting to home');
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const t = translations[language];

  useEffect(() => {
    Cookies.set("language", language, { expires: 365 });
  }, [language]);

  // Telegram Mini App: Handle authentication redirect
  useEffect(() => {
    const checkTelegramAuth = () => {
      if (!isTelegramMiniApp()) {
        console.log("🌐 Not in Telegram Mini App - showing login form");
        return;
      }

      console.log("📱 In Telegram Mini App - checking authentication...");

      // If we're in Telegram with init data, check if already authenticated
      const token = getAccessToken();
      if (token) {
        console.log("✅ Telegram Mini App user already authenticated - redirecting to home");
        navigate("/", { replace: true });
        return;
      }

      // If we have init data, wait for useTelegramAuth hook to handle auth
      if (hasTelegramInitData()) {
        console.log("🔑 Init data found - waiting for automatic authentication...");
        // Set a timeout to redirect if auth doesn't work after 5 seconds
        const timeoutId = setTimeout(() => {
          const tokenAfterDelay = getAccessToken();
          if (tokenAfterDelay) {
            console.log("⏱️ Authentication completed during delay - redirecting");
            navigate("/", { replace: true });
          } else {
            console.log("⏱️ No authentication after delay - showing login as fallback");
          }
        }, 5000);

        // Cleanup timeout if component unmounts
        return () => clearTimeout(timeoutId);
      } else {
        console.log("❌ No init data - showing login form as fallback");
      }
    };

    checkTelegramAuth();
  }, [navigate]);

  // Note: Telegram authentication is now handled by the global useTelegramAuth hook in App.tsx
  // This page will only be reached if:
  // 1. Not in Telegram Mini App (normal web mode)
  // 2. In Telegram Mini App but no init data (fallback to web mode)
  // 3. In Telegram Mini App but authentication failed (fallback to web mode)

  const saveUserToCookie = (
    user: any,
    access: string,
    refresh: string,
    plan: string
  ) => {
    const cookieData = {
      email: user.email,
      uid: user.id || "no-id",
      id: user.id || "no-id", // Backup field
      access,
      refresh,
      first_name: user.first_name || user.name || user.email?.split('@')[0] || '',
      subscription_plan: plan || "standard",
    };
    
    console.log('💾 Saving to cookie:', cookieData);
    console.log('💾 Cookie settings:', { expires: 7, path: '/', /* sameSite: 'Lax' */ });
    
    Cookies.set(
      "user",
      JSON.stringify(cookieData),
      { 
        expires: 7,
        path: '/',
        // sameSite: 'Lax'
      }
    );
    
    // Verify cookie was set
    const verifyCookie = Cookies.get("user");
    console.log('✅ Cookie saved, verification:', !!verifyCookie);
    if (verifyCookie) {
      console.log('✅ Cookie content (first 50 chars):', verifyCookie.substring(0, 50));
    }
    
    console.log('✅ Cookie saved successfully');
  };

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const text = await res.text();
      let data = null;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(t.invalidJson);
      }

      if (!res.ok) {
        if (data.detail?.includes("Email not verified")) {
          setShowVerificationInput(true);
          toast({
            variant: "destructive",
            title: t.emailNotVerifiedTitle,
            description: t.emailNotVerifiedDescription,
          });
          return;
        }
        throw new Error(data.detail || t.loginError);
      }

      const access = data.access || data.access_access;
      const refresh = data.refresh;
      const user = data.user || { email };
      const plan = data.subscription_plan || "standard";

      if (!access || !refresh) throw new Error(t.tokenError);

      // Save to appropriate storage based on platform
      if (isTelegramMiniApp()) {
        setUserLocalStorage({
          email: user.email,
          uid: user.id || "no-id",
          access,
          refresh,
          subscription_plan: plan || "standard",
        });
      } else {
        setUserCookie({
          email: user.email,
          uid: user.id || "no-id",
          access,
          refresh,
          subscription_plan: plan || "standard",
        });
      }
      
      toast({
        title: t.loginSuccessTitle,
        description: t.loginSuccessDescription,
      });
      
      // Debug: Token saqlanishini tekshirish
      console.log('🔐 Login successful - checking token storage:', {
        savedToken: access.substring(0, 20) + '...',
        getAccessToken: getAccessToken(),
        storageType: isTelegramMiniApp() ? 'localStorage' : 'cookie',
        isTelegramMiniApp: isTelegramMiniApp()
      });
      
      navigate("/");
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: t.loginError,
        description: err.message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async () => {
  setIsLoading(true);
  try {
    const payload = {
      email,
      password,
      first_name: firstName,
      last_name: lastName,
    };

    console.log("Signup payload:", payload);

    const res = await fetch(`${API_BASE_URL}/register/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload), 
    });

    const text = await res.text();
    console.log("Signup response text:", text); 
    
    let data = null;
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error(t.invalidJson);
    }

    if (!res.ok) {
      const errorMessage =
        data.detail || Object.values(data).flat().join(", ") || t.signupError;
      throw new Error(errorMessage);
    }

    toast({
      title: t.signupSuccessTitle,
      description: t.signupSuccessDescription,
    });

    setShowVerificationInput(true);
  } catch (err: any) {
    toast({
      variant: "destructive",
      title: t.signupError,
      description: err.message,
    });
  } finally {
    setIsLoading(false);
  }
};

  const handleVerifyEmail = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/verify-email/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code: verificationCode }),
      });

      const text = await res.text();
      let data = null;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(t.invalidJson);
      }

      if (!res.ok) {
        throw new Error(data.detail || t.verificationError);
      }

      toast({
        title: t.verificationSuccessTitle,
        description: t.verificationSuccessDescription,
      });
      setShowVerificationInput(false);
      // navigate("/");
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: t.verificationError,
        description: err.message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Show loading state if Telegram is authenticating
  if (isTelegramMiniApp() && isAuthenticating) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-md">
          <CardContent className="flex flex-col items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin mb-4" />
            <h2 className="text-lg font-medium text-center mb-2">
              Telegram'dan kirish...
            </h2>
            <p className="text-sm text-muted-foreground text-center">
              Avtomatik tizimga kirishingizni kutmoqdamiz
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Only show loading if we're actually performing login/signup operations
  // Telegram auth is handled globally, so this page works normally

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">
            {isSignup ? t.signupTitle : t.loginTitle}
          </CardTitle>
          <CardDescription className="text-center">
            {isSignup ? t.signupDescription : t.loginDescription}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (showVerificationInput) {
                handleVerifyEmail();
              } else {
                isSignup ? handleSignup() : handleLogin();
              }
            }}
          >
            {isSignup && !showVerificationInput && (
              <>
                <Input
                  placeholder={t.firstNamePlaceholder}
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
                <Input
                  placeholder={t.lastNamePlaceholder}
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </>
            )}

            {!showVerificationInput && (
              <>
                <Input
                  type="email"
                  placeholder={t.emailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <Input
                  type="password"
                  placeholder={t.passwordPlaceholder}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </>
            )}

            {showVerificationInput && (
              <Input
                placeholder={t.verifyCodePlaceholder}
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                required
              />
            )}

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {showVerificationInput
                ? t.verifyButton
                : isSignup
                ? t.signupButton
                : t.loginButton}
            </Button>
          </form>

          {!showVerificationInput && (
            <div className="text-center mt-4">
              <Button
                variant="link"
                className="text-sm"
                onClick={() => setIsSignup(!isSignup)}
              >
                {isSignup ? t.hasAccount : t.noAccount}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AuthPage;
