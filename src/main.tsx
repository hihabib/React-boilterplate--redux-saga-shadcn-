import { createRoot } from 'react-dom/client';
import { Bounce, ToastContainer } from 'react-toastify';
import ToastCloseButton from './components/ToastCloseButton/ToastCloseButton.tsx';
import './index.css';
import { contextClass } from './lib/toastTheme.ts';
import StoreProvider from './store/StoreProvider.tsx';
import App from './App.tsx';

// 🚀 Build version injected at build time by vite plugin
const buildVersion = import.meta.env.VITE_APP_BUILD_VERSION;
const storedVersion = localStorage.getItem("app_version");

async function emptyCacheAndHardReload() {
  try {
    // Clear storages
    localStorage.clear();
    sessionStorage.clear();

    // Clear caches (Service Worker / PWA)
    if ("caches" in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map(k => caches.delete(k)));
    }

    // Clear cookies
    document.cookie.split(";").forEach(cookie => {
      const eqPos = cookie.indexOf("=");
      const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
      document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
    });

    // Force reload bypassing cache
    window.location.href =
      window.location.origin +
      window.location.pathname +
      "?v=" +
      Date.now();
  } catch (err) {
    console.error("Failed to clear data:", err);
    window.location.reload(); // fallback
  }
}

function renderApp() {
  createRoot(document.getElementById('root')!).render(
      <StoreProvider>
        <ToastContainer
          toastClassName={(context) =>
            contextClass[context?.type || "default"] +
            " relative flex items-center justify-between gap-3 p-4 pr-10 rounded-md min-h-12 cursor-pointer"
          }
          className="text-sm font-medium !space-y-3"
          position="bottom-left"
          hideProgressBar={true}
          closeButton={ToastCloseButton}
          transition={Bounce}
        />
        <App />
      </StoreProvider>
  );
}

// ✅ Only run version check in production
if (import.meta.env.PROD) {
  if (storedVersion && storedVersion !== buildVersion) {
    console.log("🔄 New build detected → wiping all site data...");
    emptyCacheAndHardReload();
  } else {
    localStorage.setItem("app_version", buildVersion);
    renderApp();
  }
} else {
  // dev mode → always just render
  renderApp();
}
