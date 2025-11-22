import { useEffect, useState } from "react";
import { isTelegramMiniApp, hasTelegramInitData, getAccessToken } from "@/utils/auth";

const TelegramDebugBanner = () => {
  const [debugInfo, setDebugInfo] = useState({
    isInTelegram: false,
    hasInitData: false,
    hasToken: false,
  });

  // Update debug info every second for real-time monitoring
  useEffect(() => {
    const updateDebugInfo = () => {
      // Detailed debug logging
      console.log('🔧 TelegramDebugBanner - Detailed Check:', {
        hasWindow: typeof window !== "undefined",
        hasTelegram: typeof (window as any)?.Telegram !== "undefined",
        hasWebApp: typeof (window as any)?.Telegram?.WebApp !== "undefined",
        windowTelegram: (window as any)?.Telegram,
        webAppObject: (window as any)?.Telegram?.WebApp,
        initData: (window as any)?.Telegram?.WebApp?.initData,
        userAgent: navigator.userAgent,
      });

      setDebugInfo({
        isInTelegram: isTelegramMiniApp(),
        hasInitData: hasTelegramInitData(),
        hasToken: !!getAccessToken(),
      });
    };

    updateDebugInfo(); // Initial call
    const interval = setInterval(updateDebugInfo, 1000); // Update every second

    return () => clearInterval(interval);
  }, []);

  const { isInTelegram, hasInitData, hasToken } = debugInfo;

  // Check detailed status for display
  const windowTelegram = typeof window !== "undefined" ? (window as any)?.Telegram : null;
  const webApp = windowTelegram?.WebApp;
  const userAgent = typeof navigator !== "undefined" ? navigator.userAgent : "";

  return (
    <div className="bg-yellow-100 border-b border-yellow-300 text-yellow-800 text-xs px-4 py-3">
      <div className="text-center">
        🔧 <strong>Telegram Debug:</strong> 
        <span className="ml-2">
          Mini App: {isInTelegram ? '✅ YES' : '❌ NO'}
        </span>
        <span className="mx-2">|</span>
        <span>
          Init Data: {hasInitData ? '✅ BOR' : '❌ YO\'Q'}
        </span>
        {isInTelegram && (
          <>
            <span className="mx-2">|</span>
            <span>
              Token: {hasToken ? '✅ BOR' : '❌ YO\'Q'}
            </span>
          </>
        )}
      </div>
      
      <div className="text-center mt-1 text-xs opacity-75">
        📱 window.Telegram: {windowTelegram ? '✅ BOR' : '❌ YO\'Q'} | 
        WebApp: {webApp ? '✅ BOR' : '❌ YO\'Q'} | 
        InitData Length: {webApp?.initData?.length || 0} | 
        UserAgent: {userAgent.includes('Telegram') ? '✅ Telegram' : '❌ Other'}
      </div>
    </div>
  );
};

export default TelegramDebugBanner;
