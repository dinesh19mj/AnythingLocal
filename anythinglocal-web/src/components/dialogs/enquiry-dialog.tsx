"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { enquirySchema, type EnquiryValues } from "@/lib/validations/schemas";
import { toast } from "sonner";

export function EnquiryDialog({
  open,
  onOpenChange,
  targetName,
  targetType,
  subtitle,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  targetName: string;
  targetType: "worker" | "business" | "service";
  subtitle?: string;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
  });

  const onSubmit = async (values: EnquiryValues) => {
    await new Promise((r) => setTimeout(r, 350));
    toast.success(`Request sent to ${targetName}!`, {
      description: `They will contact you at +91 ${values.phone} shortly.`,
    });
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {targetType === "worker"
              ? `Send Work Request to ${targetName}`
              : `Contact ${targetName}`}
          </DialogTitle>
          {subtitle && <DialogDescription>{subtitle}</DialogDescription>}
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="enq-name">Your Name</Label>
            <Input
              id="enq-name"
              placeholder="e.g. Rajesh Nair"
              {...register("name")}
            />
            {errors.name && (
              <p className="text-xs text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="enq-phone">Mobile Number</Label>
              <Input
                id="enq-phone"
                placeholder="10-digit mobile"
                {...register("phone")}
              />
              {errors.phone && (
                <p className="text-xs text-destructive">{errors.phone.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="enq-date">Preferred Date</Label>
              <Input id="enq-date" type="date" {...register("serviceDate")} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="enq-msg">Work / Enquiry Details</Label>
            <Textarea
              id="enq-msg"
              placeholder="Describe the work, location landmark, or items you need a quote for..."
              {...register("message")}
            />
            {errors.message && (
              <p className="text-xs text-destructive">{errors.message.message}</p>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send Enquiry"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
