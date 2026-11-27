"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

interface BrandLogoProps {
  variant?: "auto" | "light" | "dark" | "icon";
  className?: string;
  height?: number;
}

export function BrandLogo({
  variant = "auto",
  className,
  height = 46,
}: BrandLogoProps) {
  if (variant === "icon") {
    return (
      <img
        src="/logos/logo-icon.svg"
        alt="AnythingLocal"
        style={{ height, width: height }}
        className={cn("select-none object-contain", className)}
      />
    );
  }

  return (
    <img
      src="/logos/logo-light.png"
      alt="AnythingLocal — Your Local World, One Platform."
      style={{ height }}
      className={cn("w-auto max-w-none select-none object-contain", className)}
    />
  );
}
