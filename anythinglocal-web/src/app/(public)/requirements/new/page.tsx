"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ImagePlus,
  MapPin,
  MessageCircle,
  MessageSquare,
  PhoneCall,
  X,
} from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  requirementSchema,
  type RequirementValues,
} from "@/lib/validations/schemas";
import { POPULAR_LOCATIONS } from "@/config/site";
import { MOCK_CATEGORIES } from "@/services/mock-data";
import { useLocationStore } from "@/stores/use-location-store";
import { cn } from "@/lib/utils/cn";
import { toast } from "sonner";

const BUDGET_PRESETS = [
  { label: "₹1k – ₹5k", min: 1000, max: 5000 },
  { label: "₹5k – ₹15k", min: 5000, max: 15000 },
  { label: "₹15k – ₹50k", min: 15000, max: 50000 },
  { label: "₹50k+", min: 50000, max: 150000 },
];

const CONTACT_OPTIONS = [
  { id: "whatsapp" as const, label: "WhatsApp", icon: MessageCircle },
  { id: "phone" as const, label: "Call", icon: PhoneCall },
  { id: "in_app" as const, label: "In-App", icon: MessageSquare },
];

export default function NewRequirementPage() {
  const { selectedLocation } = useLocationStore();
  const [submitted, setSubmitted] = React.useState(false);
  const [mobileStep, setMobileStep] = React.useState<1 | 2>(1);
  const [previewUrls, setPreviewUrls] = React.useState<string[]>([]);

  const todayStr = React.useMemo(
    () => new Date().toISOString().split("T")[0],
    []
  );

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<RequirementValues>({
    resolver: zodResolver(requirementSchema),
    defaultValues: {
      category: MOCK_CATEGORIES[0].name,
      location: selectedLocation || POPULAR_LOCATIONS[0],
      requiredDate: todayStr,
      budgetMin: 2000,
      budgetMax: 8000,
      contactPreference: "whatsapp",
    },
  });

  const activeCategory = watch("category");
  const activeContact = watch("contactPreference");
  const budgetMin = watch("budgetMin");
  const budgetMax = watch("budgetMax");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    const valid = files.filter(
      (f) => f.type.startsWith("image/") && f.size <= 5 * 1024 * 1024
    );
    if (valid.length < files.length) {
      toast.error("Only images under 5MB are allowed.");
    }
    const urls = valid.map((f) => URL.createObjectURL(f));
    setPreviewUrls((prev) => [...prev, ...urls].slice(0, 4));
  };

  const removePreview = (index: number) => {
    setPreviewUrls((prev) => prev.filter((_, i) => i !== index));
  };

  const handleNextStep = async () => {
    const ok = await trigger(["title", "category", "description"]);
    if (ok) {
      setMobileStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 350));
    setSubmitted(true);
    toast.success("Requirement posted! Matching local providers notified.");
  };

  if (submitted) {
    return (
      <PageContainer className="max-w-2xl pb-28 lg:pb-12">
        <Card className="p-7 text-center sm:p-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <Badge variant="success" className="mt-4">
            Open &middot; Receiving Quotes
          </Badge>
          <h1 className="mt-3 text-xl font-extrabold sm:text-2xl">
            Your Requirement is Live!
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Nearby verified workers and businesses are being notified and will
            send quotes directly to your dashboard.
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <Button className="rounded-xl" asChild>
              <Link href="/customer/quotations">Compare Quotations</Link>
            </Button>
            <Button variant="outline" className="rounded-xl" asChild>
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        </Card>
      </PageContainer>
    );
  }

  return (
    <>
      {/* DEDICATED MOBILE APP 2-STEP WIZARD (< lg) */}
      <div className="px-4 pb-28 pt-3 lg:hidden">
        {/* Compact Top Header + Step Progress */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {mobileStep === 2 ? (
              <button
                type="button"
                onClick={() => setMobileStep(1)}
                aria-label="Back to step 1"
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-border bg-card text-foreground"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            ) : (
              <Link
                href="/"
                aria-label="Back home"
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-border bg-card text-foreground"
              >
                <ArrowLeft className="h-4 w-4" />
              </Link>
            )}
            <h1 className="text-base font-extrabold text-foreground">
              Post Requirement
            </h1>
          </div>
          <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-bold text-primary">
            Step {mobileStep} of 2
          </span>
        </div>

        {/* Thin 2-segment progress bar */}
        <div className="mb-5 grid grid-cols-2 gap-1.5">
          <div className="h-1.5 rounded-full bg-primary" />
          <div
            className={cn(
              "h-1.5 rounded-full transition-colors",
              mobileStep === 2 ? "bg-primary" : "bg-border"
            )}
          />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {mobileStep === 1 ? (
            <>
              {/* Category Chips */}
              <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
                <p className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
                  Category
                </p>
                <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
                  {MOCK_CATEGORIES.map((c) => {
                    const selected = activeCategory === c.name;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() =>
                          setValue("category", c.name, { shouldValidate: true })
                        }
                        className={cn(
                          "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors",
                          selected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background text-foreground"
                        )}
                      >
                        {c.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Title & Details */}
              <div className="space-y-3.5 rounded-2xl border border-border bg-card p-4 shadow-soft">
                <div className="space-y-1.5">
                  <Label htmlFor="m-req-title" className="text-xs font-bold">
                    What do you need?
                  </Label>
                  <Input
                    id="m-req-title"
                    placeholder="e.g. Carpenter for kitchen cabinet repair"
                    className="h-11 rounded-xl"
                    {...register("title")}
                  />
                  {errors.title && (
                    <p className="text-[11px] text-destructive">
                      {errors.title.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="m-req-desc" className="text-xs font-bold">
                    Details
                  </Label>
                  <Textarea
                    id="m-req-desc"
                    placeholder="Scope of work, quantity, or any specific needs..."
                    className="min-h-[96px] rounded-xl"
                    {...register("description")}
                  />
                  {errors.description && (
                    <p className="text-[11px] text-destructive">
                      {errors.description.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Photos Strip */}
              <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
                <p className="mb-2.5 text-xs font-bold text-foreground">
                  Photos{" "}
                  <span className="font-normal text-muted-foreground">
                    (Optional)
                  </span>
                </p>
                <div className="flex items-center gap-2.5 overflow-x-auto pb-0.5">
                  <label className="flex h-16 w-16 shrink-0 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-primary/50 bg-primary/5 text-primary">
                    <ImagePlus className="h-5 w-5" />
                    <span className="mt-0.5 text-[9px] font-bold">Add</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                  {previewUrls.map((url, idx) => (
                    <div
                      key={idx}
                      className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-border"
                    >
                      <img
                        src={url}
                        alt={`Upload ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removePreview(idx)}
                        aria-label="Remove photo"
                        className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-black/70 text-white"
                      >
                        <X className="h-2.5 w-2.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <Button
                type="button"
                size="lg"
                className="h-12 w-full rounded-2xl text-sm font-bold"
                onClick={handleNextStep}
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              {/* Location & Date */}
              <div className="space-y-3.5 rounded-2xl border border-border bg-card p-4 shadow-soft">
                <div className="space-y-1.5">
                  <Label htmlFor="m-req-loc" className="text-xs font-bold">
                    Location
                  </Label>
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
                    <Input
                      id="m-req-loc"
                      className="h-11 rounded-xl pl-9"
                      {...register("location")}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="m-req-date" className="text-xs font-bold">
                    Required Date
                  </Label>
                  <Input
                    id="m-req-date"
                    type="date"
                    className="h-11 rounded-xl"
                    {...register("requiredDate")}
                  />
                  {errors.requiredDate && (
                    <p className="text-[11px] text-destructive">
                      {errors.requiredDate.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Budget Presets + Min/Max */}
              <div className="space-y-3 rounded-2xl border border-border bg-card p-4 shadow-soft">
                <p className="text-xs font-bold text-foreground">
                  Estimated Budget
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {BUDGET_PRESETS.map((preset) => {
                    const active =
                      Number(budgetMin) === preset.min &&
                      Number(budgetMax) === preset.max;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setValue("budgetMin", preset.min);
                          setValue("budgetMax", preset.max);
                        }}
                        className={cn(
                          "rounded-xl border py-2 text-xs font-bold transition-colors",
                          active
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-background text-foreground"
                        )}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <div className="space-y-1">
                    <Label htmlFor="m-bmin" className="text-[11px] text-muted-foreground">
                      Min (₹)
                    </Label>
                    <Input
                      id="m-bmin"
                      type="number"
                      className="h-10 rounded-xl"
                      {...register("budgetMin")}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="m-bmax" className="text-[11px] text-muted-foreground">
                      Max (₹)
                    </Label>
                    <Input
                      id="m-bmax"
                      type="number"
                      className="h-10 rounded-xl"
                      {...register("budgetMax")}
                    />
                  </div>
                </div>
              </div>

              {/* Contact Preference Chips */}
              <div className="space-y-2.5 rounded-2xl border border-border bg-card p-4 shadow-soft">
                <p className="text-xs font-bold text-foreground">
                  Preferred Contact
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {CONTACT_OPTIONS.map(({ id, label, icon: Icon }) => {
                    const selected = activeContact === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setValue("contactPreference", id)}
                        className={cn(
                          "flex flex-col items-center gap-1 rounded-xl border py-2.5 text-xs font-bold transition-colors",
                          selected
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-background text-muted-foreground"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="h-12 w-full rounded-2xl text-sm font-bold"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Posting..." : "Post Requirement & Get Quotes"}
              </Button>
            </>
          )}
        </form>
      </div>

      {/* DESKTOP VIEW (>= lg) */}
      <PageContainer className="hidden max-w-3xl lg:block">
        <div className="mb-6">
          <Badge className="mb-2">Free Local Quotations</Badge>
          <h1 className="text-2xl font-extrabold text-foreground sm:text-3xl">
            Post Your Local Requirement
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Tell us what you need. Receive transparent quotes from verified
            nearby workers, shops, and service providers.
          </p>
        </div>

        <Card className="p-6 sm:p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="req-title">Requirement Title</Label>
              <Input
                id="req-title"
                placeholder="e.g. Need carpenter for modular kitchen cabinet repair"
                {...register("title")}
              />
              {errors.title && (
                <p className="text-xs text-destructive">
                  {errors.title.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="req-cat">Category</Label>
                <select
                  id="req-cat"
                  {...register("category")}
                  className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                >
                  {MOCK_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="req-date">Required Date</Label>
                <Input id="req-date" type="date" {...register("requiredDate")} />
                {errors.requiredDate && (
                  <p className="text-xs text-destructive">
                    {errors.requiredDate.message}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="req-loc">Location / Locality</Label>
              <Input id="req-loc" {...register("location")} />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label htmlFor="req-bmin">Min Budget (₹)</Label>
                <Input id="req-bmin" type="number" {...register("budgetMin")} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="req-bmax">Max Budget (₹)</Label>
                <Input id="req-bmax" type="number" {...register("budgetMax")} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="req-pref">Contact Preference</Label>
                <select
                  id="req-pref"
                  {...register("contactPreference")}
                  className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                >
                  <option value="whatsapp">WhatsApp</option>
                  <option value="phone">Phone Call</option>
                  <option value="in_app">In-App Quotes Only</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="req-desc">Detailed Description</Label>
              <Textarea
                id="req-desc"
                placeholder="Explain the work scope, quantities, materials needed, or event guest count..."
                {...register("description")}
              />
              {errors.description && (
                <p className="text-xs text-destructive">
                  {errors.description.message}
                </p>
              )}
            </div>

            {/* Image upload with preview */}
            <div className="space-y-2">
              <Label>Reference Photos (Optional, max 4 images under 5MB)</Label>
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/40 p-5 text-center transition-colors hover:border-primary/50">
                <ImagePlus className="h-6 w-6 text-primary" />
                <span className="mt-2 text-xs font-semibold text-foreground">
                  Click to upload site or reference photos
                </span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
              {previewUrls.length > 0 && (
                <div className="grid grid-cols-4 gap-2 pt-2">
                  {previewUrls.map((url, idx) => (
                    <img
                      key={idx}
                      src={url}
                      alt={`Upload preview ${idx + 1}`}
                      className="h-20 w-full rounded-lg border border-border object-cover"
                    />
                  ))}
                </div>
              )}
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Publish Requirement & Get Quotes"}
            </Button>
          </form>
        </Card>
      </PageContainer>
    </>
  );
}
