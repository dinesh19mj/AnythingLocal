"use client";

import * as React from "react";
import { Download, Share, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

const DISMISS_KEY = "anythinglocal_pwa_prompt_dismissed";

export function PwaInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] =
    React.useState<BeforeInstallPromptEvent | null>(null);
  const [showIosTip, setShowIosTip] = React.useState(false);
  const [dismissed, setDismissed] = React.useState(true);

  React.useEffect(() => {
    if (typeof window === "undefined") return;

    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone ===
        true;

    if (isStandalone) return;
    if (window.sessionStorage.getItem(DISMISS_KEY) === "1") return;

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setDismissed(false);
    };

    const handleInstalled = () => {
      setDeferredPrompt(null);
      setDismissed(true);
      toast.success("AnythingLocal installed! Open it from your home screen.");
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);

    // iOS Safari does not fire beforeinstallprompt
    const ua = window.navigator.userAgent;
    const isIos = /iPad|iPhone|iPod/.test(ua);
    const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
    if (isIos && isSafari) {
      setShowIosTip(true);
      setDismissed(false);
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(DISMISS_KEY, "1");
    }
  };

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === "accepted") {
      setDeferredPrompt(null);
      setDismissed(true);
    }
  };

  if (dismissed || (!deferredPrompt && !showIosTip)) return null;

  return (
    <div className="fixed inset-x-3 bottom-[84px] z-50 mx-auto max-w-md lg:bottom-5 lg:left-auto lg:right-5 lg:mx-0 lg:w-96">
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-primary/25 bg-white/95 p-3 shadow-[0_14px_34px_-10px_rgba(0,59,53,0.25)] backdrop-blur-xl">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src="/icons/icon-192.png"
            alt="AnythingLocal App"
            className="h-11 w-11 shrink-0 rounded-xl border border-border object-contain bg-[#F5F8F5]"
          />
          <div className="min-w-0">
            <p className="truncate text-xs font-extrabold text-foreground">
              Install AnythingLocal App
            </p>
            {showIosTip ? (
              <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted-foreground">
                Tap <Share className="inline h-3 w-3 text-primary" /> then{" "}
                <strong className="text-foreground">Add to Home Screen</strong>
              </p>
            ) : (
              <p className="truncate text-[11px] text-muted-foreground">
                Faster access right from your home screen
              </p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {deferredPrompt && (
            <Button
              size="sm"
              className="h-8 rounded-xl px-3 text-xs font-bold"
              onClick={handleInstall}
            >
              <Download className="h-3.5 w-3.5" />
              Install
            </Button>
          )}
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss install banner"
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
