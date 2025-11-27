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
    signupTitle: "Ro'yxatdan o'tish",
    loginTitle: "Tizimga kirish",
    signupDescription: "Mazzaly hisobingizni yarating",
    loginDescription: "Mazzaly hisobingizga kiring",
    firstNamePlaceholder: "Ismingiz",
    lastNamePlaceholder: "Familiyangiz",
    emailPlaceholder: "Email",
    passwordPlaceholder: "Parol (kamida 8 ta belgi)",
    verifyCodePlaceholder: "Tasdiqlash kodi (emaildan)",
    verifyButton: "Emailni tasdiqlash",
    signupButton: "Ro'yxatdan o'tish",
    loginButton: "Tizimga kirish",
    hasAccount: "Hisobingiz bormi? Kirish",
    noAccount: "Hisob yo'qmi? Ro'yxatdan o'tish",
    emailNotVerifiedTitle: "Email tasdiqlanmagan",
    emailNotVerifiedDescription: "Pochta orqali yuborilgan kodni kiriting.",
    loginError: "Kirishda xatolik.",
    loginSuccessTitle: "Kirish muvaffaqiyatli",
    loginSuccessDescription: "Xush kelibsiz!",
    tokenError: "Tokenlar olinmadi.",
    signupError: "Ro'yxatdan o'tishda xatolik.",
    signupSuccessTitle: "Ro'yxatdan o'tildi",
    signupSuccessDescription: "Emailingizga yuborilgan kodni tasdiqlang.",
    verificationError: "Tasdiqlashda xatolik.",
    verificationSuccessTitle: "Email tasdiqlandi",
    verificationSuccessDescription: "Endi tizimga kirishingiz mumkin.",
    invalidJson: "Noto'g'ri javob formati (JSON emas).",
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
  const [language, setLanguage] = useState(() => Cookies.get("language") || "uz");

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
          console.log("⏰ Auth timeout - showing login form");
        }, 5000);
        return () => clearTimeout(timeoutId);
      } else {
        console.log("⚠️ No init data found - showing regular login form");
      }
    };

    checkTelegramAuth();
  }, [navigate]);

  const handleSignup = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/register/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          first_name: firstName,
          last_name: lastName,
        }),
      });

      const text = await res.text();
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

      // ✅ Email tasdiqlangandan so'ng avtomatik login qilish
      try {
        const loginRes = await fetch(`${API_BASE_URL}/login/`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        const loginText = await loginRes.text();
        let loginData = null;
        try {
          loginData = JSON.parse(loginText);
        } catch {
          throw new Error(t.invalidJson);
        }

        if (!loginRes.ok) {
          throw new Error(loginData.detail || t.loginError);
        }

        const access = loginData.access || loginData.access_access;
        const refresh = loginData.refresh;
        const user = loginData.user || { email };
        const plan = loginData.subscription_plan || "standard";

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
        
        // Login bo'lgandan keyin asosiy sahifaga o'tish
        navigate("/");
        
      } catch (loginError: any) {
        console.error("Auto-login failed after verification:", loginError);
        toast({
          variant: "destructive",
          title: t.loginError,
          description: loginError.message,
        });
      }
      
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

  // Show loading state if Telegram is authenticating
  if (isTelegramMiniApp() && isAuthenticating) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-md">
          <CardContent className="flex flex-col items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin mb-4" />
            <h2 className="text-lg font-medium text-center mb-2">
              {language === "uz" ? "Telegram orqali autentifikatsiya qilinmoqda..." : "Аутентификация через Telegram..."}
            </h2>
            <p className="text-muted-foreground text-center">
              {language === "uz" ? "Iltimos, kuting..." : "Пожалуйста, подождите..."}
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-4">
      <Card className="w-full max-w-md shadow-sm border bg-card text-card-foreground">
        <CardHeader className="text-center pb-6">
          <CardTitle className="font-semibold tracking-tight text-2xl text-center">
            {isSignup ? t.signupTitle : t.loginTitle}
          </CardTitle>
          <CardDescription className="text-sm text-muted-foreground text-center">
            {isSignup ? t.signupDescription : t.loginDescription}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 pt-0">
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (showVerificationInput) {
                handleVerifyEmail();
              } else if (isSignup) {
                handleSignup();
              } else {
                handleLogin();
              }
            }}
          >
            {isSignup && (
              <>
                <Input
                  type="text"
                  placeholder={t.firstNamePlaceholder}
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                  className="h-10"
                />
                <Input
                  type="text"
                  placeholder={t.lastNamePlaceholder}
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                  className="h-10"
                />
              </>
            )}
            
            <Input
              type="email"
              placeholder={t.emailPlaceholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-10"
            />
            
            <Input
              type="password"
              placeholder={t.passwordPlaceholder}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="h-10"
            />
            
            {showVerificationInput && (
              <Input
                type="text"
                placeholder={t.verifyCodePlaceholder}
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                required
                className="h-10"
              />
            )}
            
            <Button
              type="submit"
              className="w-full h-10 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {language === "uz" ? "Yuborilmoqda..." : "Отправка..."}
                </>
              ) : showVerificationInput ? (
                t.verifyButton
              ) : isSignup ? (
                t.signupButton
              ) : (
                t.loginButton
              )}
            </Button>
          </form>
          
          <div className="text-center mt-4">
            <Button
              variant="link"
              onClick={() => {
                setIsSignup(!isSignup);
                setShowVerificationInput(false);
              }}
              className="text-sm text-primary underline-offset-4 hover:underline h-10 px-4 py-2"
            >
              {isSignup ? t.hasAccount : t.noAccount}
            </Button>
          </div>
          
          <div className="mt-4 flex justify-center">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as "uz" | "ru")}
              className="px-3 py-1 text-sm border border-gray-300 rounded-md bg-white text-gray-700"
            >
              <option value="uz">🇺🇿 Uzbek</option>
              <option value="ru">🇷🇺 Русский</option>
            </select>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AuthPage;
