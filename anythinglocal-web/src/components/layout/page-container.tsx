import * as React from "react";
import { cn } from "@/lib/utils/cn";

export function PageContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("container py-8 md:py-10", className)}>{children}</div>
  );
}
