import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  isTelegramMiniApp, 
  hasTelegramInitData, 
  authenticateWithTelegram, 
  getAccessToken,
  TelegramAuthResponse 
} from '@/utils/auth';

export interface UseTelegramAuthReturn {
  isAuthenticating: boolean;
  isAuthenticated: boolean;
  error: string | null;
  authData: TelegramAuthResponse | null;
}

export const useTelegramAuth = (): UseTelegramAuthReturn => {
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [authData, setAuthData] = useState<TelegramAuthResponse | null>(null);
  const navigate = useNavigate();
  const hasAttempted = useRef(false);

  const handleTelegramAuth = useCallback(async () => {
      // Prevent multiple simultaneous auth attempts
      if (hasAttempted.current) {
        return;
      }
      hasAttempted.current = true;

      // 1️⃣ Check for Telegram Init Data
      if (!isTelegramMiniApp()) {
        console.log('🌐 Not in Telegram Mini App - website works in normal mode');
        return;
      }

      console.log('📱 Running in Telegram Mini App!');

      // Check if already authenticated
      const existingToken = getAccessToken();
      if (existingToken) {
        console.log('✅ Already authenticated - skipping auth', { token: existingToken.substring(0, 20) + '...' });
        setIsAuthenticated(true);
        return;
      }

      console.log('🔑 No existing token found, checking init data...');

      // Check if init data exists and is not empty
      if (!hasTelegramInitData()) {
        console.log('📝 No Telegram init data - website works in normal mode');
        console.log('   This might happen if: 1) Running in web browser, 2) Telegram SDK not loaded, 3) No user data available');
        return;
      }

      console.log('✨ Telegram init data found! Proceeding with authentication...');

      // 2️⃣ Automatic Telegram Authentication
      console.log('🔐 Telegram init data found - starting automatic authentication...');
      setIsAuthenticating(true);
      setError(null);

      try {
        const result = await authenticateWithTelegram();
        
        if (result) {
          console.log('✅ Telegram authentication successful');
          setAuthData(result);
          setIsAuthenticated(true);
          
          // Don't navigate here - let the protected routes handle navigation
          console.log('✅ Authentication complete - access token available');
          
        } else {
          // 3️⃣ If authentication fails - continue normally in web mode
          console.log('📝 Telegram auth returned null - continuing in web mode');
        }
        
      } catch (authError: any) {
        // 4️⃣ If authentication fails - show optional error message but don't block
        console.warn('⚠️ Telegram authentication failed:', authError);
        setError(authError.message || 'Telegram authentication failed');
        
        // Continue normally in web mode (do NOT block the user)
        console.log('📝 Continuing in normal web mode after auth failure');
        
      } finally {
        setIsAuthenticating(false);
      }
  }, [navigate]);

  useEffect(() => {
    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      handleTelegramAuth();
    }, 100);

    return () => {
      clearTimeout(timer);
      hasAttempted.current = false;
    };
  }, [handleTelegramAuth]);

  return {
    isAuthenticating,
    isAuthenticated,
    error,
    authData
  };
};

export default useTelegramAuth;
