# Telegram Mini App Integration

## Overview

This implementation enables seamless automatic authentication when Mazzaly.uz is opened inside a Telegram Mini App, while preserving the existing web functionality.

## Features Implemented

### ✅ 1️⃣ Check for Telegram Init Data
- Detects if `window.Telegram.WebApp.initData` exists
- Checks if init data is not empty
- Automatically proceeds to authentication if data is available
- Falls back to normal web mode if no data is present

### ✅ 2️⃣ Automatic Telegram Authentication
- Sends POST request to `/telegram-auth/` endpoint
- Uses the exact API format: `{ "init_data": window.Telegram.WebApp.initData }`
- Expects standard response: `{ "access": "...", "refresh": "...", "user": { ... } }`
- Saves tokens to localStorage (Mini App) and cookies (web compatibility)
- Automatically redirects to home page on successful authentication

### ✅ 3️⃣ Graceful Authentication Failure Handling
- Handles 400 "Invalid init data" responses gracefully
- Shows optional error message (non-blocking)
- Continues in normal web mode if authentication fails
- Never blocks the user experience

### ✅ 4️⃣ Unchanged Web Version
- Normal login/registration pages work exactly as before
- All existing authentication flows preserved
- No breaking changes to web functionality

### ✅ 5️⃣ Additional Requirements
- Calls `Telegram.WebApp.ready()` during initialization
- Optional Telegram theme adaptation for better UX
- Clean, modular architecture with reusable hooks

## Files Modified

### Core Authentication Logic
- **`src/utils/auth.ts`**: Added `authenticateWithTelegram()`, `hasTelegramInitData()`
- **`src/hooks/useTelegramAuth.ts`**: New custom hook for clean Telegram auth management

### App Integration
- **`src/App.tsx`**: Updated to use new auth hook and initialize Telegram Mini App
- **`src/pages/AuthPage.tsx`**: Updated to gracefully handle Telegram vs web modes
- **`src/utils/telegram.ts`**: Enhanced initialization and theme handling

### Type Definitions
- **`src/types/telegram.d.ts`**: TypeScript declarations for Telegram WebApp API

## Usage Examples

### Detecting Telegram Mini App
```typescript
import { isTelegramMiniApp, hasTelegramInitData } from '@/utils/auth';

if (isTelegramMiniApp() && hasTelegramInitData()) {
  // User is in Telegram with valid init data
  console.log('Telegram Mini App mode with authentication');
} else {
  // Normal web mode or Telegram without init data
  console.log('Web mode');
}
```

### Using the Auth Hook
```typescript
import useTelegramAuth from '@/hooks/useTelegramAuth';

function MyComponent() {
  const { isAuthenticating, isAuthenticated, error } = useTelegramAuth();
  
  if (isAuthenticating) return <div>Authenticating...</div>;
  if (error) console.log('Auth failed, but app continues normally');
  
  return <div>App content</div>;
}
```

## API Endpoint

The implementation expects a backend endpoint at `/telegram-auth/`:

```
POST /telegram-auth/
Content-Type: application/json

{
  "init_data": "query_id=AAH...&user=%7B%22id%22%3A123..."
}
```

**Success Response (200):**
```json
{
  "access": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "user": {
    "id": 123,
    "email": "user@example.com",
    "telegram_id": "123456789",
    "first_name": "John",
    "last_name": "Doe",
    "username": "johndoe",
    "login_method": "telegram",
    "is_email_verified": false
  }
}
```

**Error Response (400):**
```json
{
  "detail": "Invalid init data"
}
```

## Testing

### Test Scenarios
1. **Normal Web Browser**: Should work exactly as before
2. **Telegram Mini App with Init Data**: Should auto-authenticate and redirect to home
3. **Telegram Mini App without Init Data**: Should fall back to web mode
4. **Telegram Mini App with Invalid Init Data**: Should show error but continue in web mode
5. **Authentication Failure**: Should gracefully continue in web mode

### Development Testing
```bash
# Test in regular browser
npm run dev

# Test Telegram Mini App simulation (if you have Telegram Web App testing tools)
# Open in Telegram Bot with your Mini App configured
```

## Notes

- **Backward Compatibility**: All existing web functionality remains unchanged
- **Progressive Enhancement**: Telegram features enhance the experience without breaking fallbacks
- **Error Resilience**: Authentication failures never block the user
- **Clean Architecture**: Modular hooks and utilities for easy maintenance

## Future Enhancements

- **Theme Integration**: Further customize UI based on Telegram theme
- **Deep Linking**: Handle Telegram-specific navigation patterns
- **Offline Support**: Cache authentication state for better reliability
- **Analytics**: Track Telegram vs web usage patterns
