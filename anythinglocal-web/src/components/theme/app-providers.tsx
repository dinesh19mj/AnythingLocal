"use client";

import * as React from "react";
import { ThemeProvider, useTheme } from "next-themes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { PwaInstallPrompt } from "@/components/common/pwa-install-prompt";

function MobileLightThemeGuard() {
  const { setTheme, resolvedTheme } = useTheme();

  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");

    const enforce = () => {
      if (mq.matches) {
        if (resolvedTheme !== "light") {
          setTheme("light");
        }
        document.documentElement.classList.remove("dark");
        document.documentElement.style.colorScheme = "light";
      }
    };

    enforce();
    mq.addEventListener("change", enforce);
    return () => mq.removeEventListener("change", enforce);
  }, [resolvedTheme, setTheme]);

  return null;
}

function PwaRegistrar() {
  React.useEffect(() => {
    if (
      typeof window !== "undefined" &&
      "serviceWorker" in navigator &&
      process.env.NODE_ENV === "production"
    ) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Silent fallback when SW registration is unavailable
      });
    }
  }, []);
  return null;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [queryClient] = React.useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            refetchOnWindowFocus: false,
            retry: 1,
          },
        },
      })
  );

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
    >
      <QueryClientProvider client={queryClient}>
        <MobileLightThemeGuard />
        <PwaRegistrar />
        {children}
        <PwaInstallPrompt />
        <Toaster position="top-right" richColors closeButton />
      </QueryClientProvider>
    </ThemeProvider>
  );
}
