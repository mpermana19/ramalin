"use client";

import { useState, useEffect } from "react";
import { Download, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function InstallPWA() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstall, setShowInstall] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Cek apakah sudah diinstall
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setIsInstalled(true);
      setShowInstall(false);
      return;
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowInstall(true);
    };

    window.addEventListener("beforeinstallprompt", handler);

    // Cek jika sudah terinstall
    window.addEventListener("appinstalled", () => {
      setIsInstalled(true);
      setShowInstall(false);
      setDeferredPrompt(null);
    });

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    try {
      await deferredPrompt.prompt();
      const result = await deferredPrompt.userChoice;
      
      if (result.outcome === "accepted") {
        setShowInstall(false);
        setIsInstalled(true);
        setDeferredPrompt(null);
      } else {
        setShowInstall(false);
      }
    } catch (error) {
      console.error("Installation error:", error);
    }
  };

  const handleDismiss = () => {
    setShowInstall(false);
  };

  // iOS detection
  const isIOS = () => {
    const userAgent = window.navigator.userAgent.toLowerCase();
    return /iphone|ipad|ipod/.test(userAgent);
  };

  if (isInstalled || !showInstall) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-in slide-in-from-bottom-4 duration-500">
      {isIOS() ? (
        // iOS: tampilkan instruksi
        <div className="bg-gray-800 p-4 rounded-2xl shadow-2xl border border-gray-700 max-w-xs">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className="text-3xl">📱</div>
              <div>
                <p className="text-white text-sm font-medium">Install Ramal.in</p>
                <p className="text-gray-400 text-xs mt-1">
                  Tap <span className="text-white font-semibold">Share</span> lalu <span className="text-white font-semibold">Add to Home Screen</span>
                </p>
              </div>
            </div>
            <button
              onClick={handleDismiss}
              className="text-gray-500 hover:text-white transition-colors ml-2"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        // Android: tombol install langsung
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-4 rounded-2xl shadow-2xl border border-white/10 max-w-xs">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className="text-3xl">🚀</div>
              <div>
                <p className="text-white text-sm font-medium">Install Ramal.in</p>
                <p className="text-white/80 text-xs mt-1">Akses lebih cepat di HP</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleInstall}
                className="bg-white/20 hover:bg-white/30 text-white px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1"
              >
                <Download className="w-3 h-3" />
                Install
              </button>
              <button
                onClick={handleDismiss}
                className="text-white/50 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}