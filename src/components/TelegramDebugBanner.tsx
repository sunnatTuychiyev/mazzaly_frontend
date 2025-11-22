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

  return (
    <div className="bg-yellow-100 border-b border-yellow-300 text-yellow-800 text-sm px-4 py-2 text-center">
      🔧 <strong>Debug:</strong> 
      <span className="ml-2">
        Telegram Mini App: {isInTelegram ? '✅ YES' : '❌ NO'}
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
  );
};

export default TelegramDebugBanner;
