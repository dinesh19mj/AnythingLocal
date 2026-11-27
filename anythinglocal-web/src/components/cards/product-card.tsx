"use client";

import * as React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EnquiryDialog } from "@/components/dialogs/enquiry-dialog";
import { formatCurrency } from "@/lib/utils/cn";
import type { BusinessProduct } from "@/types";

export function ProductCard({
  product,
  businessName,
}: {
  product: BusinessProduct;
  businessName: string;
}) {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <Card className="flex flex-col overflow-hidden">
        <div className="relative h-36 bg-muted">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover"
          />
          <Badge
            variant={product.inStock ? "success" : "secondary"}
            className="absolute right-2.5 top-2.5 bg-card/90 backdrop-blur-sm"
          >
            {product.inStock ? "In Stock" : "On Order"}
          </Badge>
        </div>
        <div className="flex flex-1 flex-col justify-between p-4">
          <div>
            <h4 className="text-sm font-bold text-foreground">{product.name}</h4>
            <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
              {product.description}
            </p>
          </div>
          <div className="mt-3 flex items-center justify-between pt-2">
            <p className="text-sm font-extrabold text-foreground">
              {formatCurrency(product.price)}{" "}
              <span className="text-xs font-normal text-muted-foreground">
                / {product.unit}
              </span>
            </p>
            <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
              Enquire
            </Button>
          </div>
        </div>
      </Card>

      <EnquiryDialog
        open={open}
        onOpenChange={setOpen}
        targetName={businessName}
        targetType="business"
        subtitle={`Product enquiry: ${product.name}`}
      />
    </>
  );
}
