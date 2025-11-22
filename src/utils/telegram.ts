// import { getTelegramWebApp, isTelegramMiniApp, type TelegramWebApp } from "./auth";

// export const initTelegramMiniApp = (): void => {
//   if (!isTelegramMiniApp()) return;

//   const tg = getTelegramWebApp();
//   if (!tg) return;

//   tg.expand();

//   tg.ready();

//   applyTelegramTheme(tg);
// };

// export const applyTelegramTheme = (tg?: TelegramWebApp): void => {
//   const webApp = tg || getTelegramWebApp();
//   if (!webApp) return;

//   const root = document.documentElement;
//   const theme = webApp.themeParams;

//   if (theme.bg_color) {
//     root.style.setProperty("--tg-theme-bg-color", theme.bg_color);
//   }
//   if (theme.text_color) {
//     root.style.setProperty("--tg-theme-text-color", theme.text_color);
//   }
//   if (theme.hint_color) {
//     root.style.setProperty("--tg-theme-hint-color", theme.hint_color);
//   }
//   if (theme.link_color) {
//     root.style.setProperty("--tg-theme-link-color", theme.link_color);
//   }
//   if (theme.button_color) {
//     root.style.setProperty("--tg-theme-button-color", theme.button_color);
//   }
//   if (theme.button_text_color) {
//     root.style.setProperty("--tg-theme-button-text-color", theme.button_text_color);
//   }

//   if (webApp.backgroundColor) {
//     document.body.style.backgroundColor = webApp.backgroundColor;
//   }
// };

// export const showTelegramAlert = (message: string): void => {
//   const tg = getTelegramWebApp();
//   if (tg) {
//     tg.showAlert(message);
//   } else {
//     alert(message);
//   }
// };

// export const showTelegramConfirm = async (message: string): Promise<boolean> => {
//   const tg = getTelegramWebApp();
//   if (tg) {
//     return await tg.showConfirm(message);
//   } else {
//     return confirm(message);
//   }
// };

// export const setupTelegramBackButton = (onBack: () => void): (() => void) => {
//   const tg = getTelegramWebApp();
//   if (!tg) return () => {};

//   tg.BackButton.show();
//   tg.BackButton.onClick(onBack);

//   return () => {
//     tg.BackButton.hide();
//   };
// };

// export const setupTelegramMainButton = (
//   text: string,
//   onClick: () => void
// ): (() => void) => {
//   const tg = getTelegramWebApp();
//   if (!tg) return () => {};

//   tg.MainButton.text = text;
//   tg.MainButton.show();
//   tg.MainButton.onClick(onClick);

//   return () => {
//     tg.MainButton.hide();
//   };
// };

// export const showTelegramLoading = (show: boolean = true): void => {
//   const tg = getTelegramWebApp();
//   if (!tg) return;

//   if (show) {
//     tg.MainButton.showProgress();
//   } else {
//     tg.MainButton.hideProgress();
//   }
////////////////////////////////////////////////////////////////////
// telegram.ts
import { getTelegramWebApp, isTelegramMiniApp, type TelegramWebApp } from "./auth";

export const initTelegramMiniApp = (): void => {
  if (!isTelegramMiniApp()) {
    console.log('🌐 Not in Telegram Mini App - skipping initialization');
    return;
  }

  const tg = getTelegramWebApp();
  if (!tg) {
    console.warn('❌ Telegram WebApp object not available');
    return;
  }

  console.log('📱 Initializing Telegram Mini App...');

  // Expand the web app to full height
  tg.expand();

  // Call ready() to signal that the Mini App is ready
  tg.ready();
  
  // Apply Telegram theme colors (optional)
  applyTelegramTheme(tg);

  console.log('✅ Telegram Mini App initialized successfully');
};

export const applyTelegramTheme = (tg?: TelegramWebApp): void => {
  const webApp = tg || getTelegramWebApp();
  if (!webApp) return;

  const root = document.documentElement;
  const theme = webApp.themeParams;

  if (theme.bg_color) {
    root.style.setProperty("--tg-theme-bg-color", theme.bg_color);
  }
  if (theme.text_color) {
    root.style.setProperty("--tg-theme-text-color", theme.text_color);
  }
  if (theme.hint_color) {
    root.style.setProperty("--tg-theme-hint-color", theme.hint_color);
  }
  if (theme.link_color) {
    root.style.setProperty("--tg-theme-link-color", theme.link_color);
  }
  if (theme.button_color) {
    root.style.setProperty("--tg-theme-button-color", theme.button_color);
  }
  if (theme.button_text_color) {
    root.style.setProperty("--tg-theme-button-text-color", theme.button_text_color);
  }

  if (webApp.backgroundColor) {
    document.body.style.backgroundColor = webApp.backgroundColor;
  }
};

export const showTelegramAlert = (message: string): void => {
  const tg = getTelegramWebApp();
  if (tg) {
    tg.showAlert(message);
  } else {
    alert(message);
  }
};

export const showTelegramConfirm = async (message: string): Promise<boolean> => {
  const tg = getTelegramWebApp();
  if (tg) {
    return await tg.showConfirm(message);
  } else {
    return confirm(message);
  }
};

export const setupTelegramBackButton = (onBack: () => void): (() => void) => {
  const tg = getTelegramWebApp();
  if (!tg) return () => {};

  tg.BackButton.show();
  tg.BackButton.onClick(onBack);

  return () => {
    tg.BackButton.hide();
  };
};

export const setupTelegramMainButton = (
  text: string,
  onClick: () => void
): (() => void) => {
  const tg = getTelegramWebApp();
  if (!tg) return () => {};

  tg.MainButton.text = text;
  tg.MainButton.show();
  tg.MainButton.onClick(onClick);

  return () => {
    tg.MainButton.hide();
  };
};

export const showTelegramLoading = (show: boolean = true, message?: string): void => {
  const tg = getTelegramWebApp();
  if (!tg) return;

  if (show) {
    // Guide bo'yicha: MainButton text ham o'zgartirish
    if (message) {
      tg.MainButton.text = message;
    }
    tg.MainButton.showProgress();
  } else {
    tg.MainButton.hideProgress();
  }
};