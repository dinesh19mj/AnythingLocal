"use client";

import Link from "next/link";
import { WifiOff, RefreshCw } from "lucide-react";
import { BrandLogo } from "@/components/common/brand-logo";
import { Button } from "@/components/ui/button";

export default function OfflinePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
      <BrandLogo height={40} />
      <div className="mt-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <WifiOff className="h-8 w-8" />
      </div>
      <h1 className="mt-5 text-2xl font-extrabold text-foreground">
        You&apos;re Currently Offline
      </h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        AnythingLocal needs an internet connection to fetch live worker
        availability, nearby shops, and local job openings.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button onClick={() => window.location.reload()}>
          <RefreshCw className="h-4 w-4" />
          Retry Connection
        </Button>
        <Button variant="outline" asChild>
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    </div>
  );
}
