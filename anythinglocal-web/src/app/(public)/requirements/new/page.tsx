"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  ImagePlus,
  MapPin,
  MessageCircle,
  MessageSquare,
  PhoneCall,
  ShieldCheck,
  Sparkles,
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
import { CATEGORY_IMAGES } from "@/config/category-images";
import { useLocationStore } from "@/stores/use-location-store";
import { cn, formatCurrency } from "@/lib/utils/cn";
import { toast } from "sonner";

const BUDGET_PRESETS = [
  { label: "₹1k – ₹5k", min: 1000, max: 5000 },
  { label: "₹5k – ₹15k", min: 5000, max: 15000 },
  { label: "₹15k – ₹50k", min: 15000, max: 50000 },
  { label: "₹50k+", min: 50000, max: 150000 },
];

const QUICK_TITLES = [
  "Modular kitchen hinge repair",
  "3BHK interior painting",
  "Housewarming veg catering",
  "3-phase electrical wiring",
];

const CONTACT_OPTIONS = [
  {
    id: "whatsapp" as const,
    label: "WhatsApp",
    sub: "Fastest replies",
    icon: MessageCircle,
  },
  {
    id: "phone" as const,
    label: "Phone Call",
    sub: "Direct call",
    icon: PhoneCall,
  },
  {
    id: "in_app" as const,
    label: "In-App",
    sub: "Quotes only",
    icon: MessageSquare,
  },
];

function addDaysIso(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

export default function NewRequirementPage() {
  const { selectedLocation } = useLocationStore();
  const [submitted, setSubmitted] = React.useState(false);
  const [mobileStep, setMobileStep] = React.useState<1 | 2>(1);
  const [previewUrls, setPreviewUrls] = React.useState<string[]>([]);

  const todayIso = React.useMemo(() => addDaysIso(0), []);
  const tomorrowIso = React.useMemo(() => addDaysIso(1), []);
  const nextWeekIso = React.useMemo(() => addDaysIso(5), []);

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
      requiredDate: todayIso,
      budgetMin: 2000,
      budgetMax: 8000,
      contactPreference: "whatsapp",
    },
  });

  const watchedTitle = watch("title");
  const activeCategoryName = watch("category");
  const watchedDesc = watch("description");
  const watchedLocation = watch("location");
  const watchedDate = watch("requiredDate");
  const activeContact = watch("contactPreference");
  const budgetMin = watch("budgetMin");
  const budgetMax = watch("budgetMax");

  const activeCategoryObj =
    MOCK_CATEGORIES.find((c) => c.name === activeCategoryName) ??
    MOCK_CATEGORIES[0];
  const activeCategoryImg = CATEGORY_IMAGES[activeCategoryObj.slug];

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
    toast.success("Requirement published! Nearby local pros notified.");
  };

  if (submitted) {
    return (
      <PageContainer className="max-w-xl pb-28 lg:pb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="overflow-hidden border-primary/25 p-0 shadow-elevated">
            <div className="bg-gradient-to-br from-[#003B35] via-[#045247] to-[#007A4D] p-7 text-center text-white">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-lime text-[#003B35] shadow-card">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <Badge className="mt-4 border-brand-lime/40 bg-brand-lime/20 text-brand-lime">
                Live &middot; Notifying Nearby Pros
              </Badge>
              <h1 className="mt-3 text-2xl font-extrabold">
                Your Requirement is Live!
              </h1>
              <p className="mt-1.5 text-xs text-emerald-100/85 sm:text-sm">
                Verified workers &amp; local businesses in{" "}
                <strong className="text-white">
                  {watchedLocation.split(",")[0]}
                </strong>{" "}
                are reviewing your request now.
              </p>
            </div>

            <div className="space-y-4 p-6">
              <div className="flex items-center gap-3 rounded-2xl border border-border bg-muted/40 p-3.5">
                {activeCategoryImg && (
                  <img
                    src={activeCategoryImg}
                    alt={activeCategoryObj.name}
                    className="h-12 w-12 shrink-0 rounded-b-xl rounded-t-full object-cover"
                  />
                )}
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-primary">
                    {activeCategoryObj.name}
                  </p>
                  <p className="truncate text-sm font-extrabold text-foreground">
                    {watchedTitle}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatCurrency(Number(budgetMin) || 0)} –{" "}
                    {formatCurrency(Number(budgetMax) || 0)} &middot;{" "}
                    {watchedDate}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <Button className="flex-1 rounded-xl" asChild>
                  <Link href="/customer/quotations">Compare Quotations</Link>
                </Button>
                <Button variant="outline" className="flex-1 rounded-xl" asChild>
                  <Link href="/">Back to Home</Link>
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </PageContainer>
    );
  }

  return (
    <>
      {/* ========================================================= */}
      {/* DEDICATED MODERN MOBILE 2-STEP WIZARD (< lg, Light Theme) */}
      {/* ========================================================= */}
      <div className="space-y-4 px-4 pb-28 pt-3 lg:hidden">
        {/* Stylish Mint Banner Header */}
        <div className="relative overflow-hidden rounded-2xl border border-[#BCEFD0] bg-gradient-to-r from-[#E4FAEC] via-[#F2FDF6] to-white p-4 shadow-soft">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {mobileStep === 2 ? (
                <button
                  type="button"
                  onClick={() => setMobileStep(1)}
                  aria-label="Back to step 1"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-white text-[#0B2E2B] shadow-sm"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
              ) : (
                <img
                  src="/images/actions/post-need.svg"
                  alt="Post Need"
                  className="h-11 w-11 shrink-0 object-contain"
                />
              )}
              <div>
                <h1 className="text-base font-extrabold leading-tight text-[#0B2E2B]">
                  Post a Requirement
                </h1>
                <p className="text-[11px] font-medium text-[#526E6A]">
                  {mobileStep === 1
                    ? "Step 1: Tell us what you need"
                    : "Step 2: Budget, date & contact"}
                </p>
              </div>
            </div>

            <span className="rounded-full bg-primary px-2.5 py-1 text-[10px] font-extrabold text-white shadow-sm">
              {mobileStep}/2
            </span>
          </div>

          {/* Sleek Animated Progress Track */}
          <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-emerald-200/70">
            <motion.div
              className="h-full rounded-full bg-primary"
              initial={false}
              animate={{ width: mobileStep === 1 ? "50%" : "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <AnimatePresence mode="wait">
            {mobileStep === 1 ? (
              <motion.div
                key="m-step-1"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {/* 3D Dome-Arch Category Selector */}
                <div className="rounded-2xl border border-border bg-white p-3.5 shadow-soft">
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="text-xs font-extrabold text-foreground">
                      Choose Category
                    </span>
                    <span className="text-[11px] font-bold text-primary">
                      {activeCategoryObj.name}
                    </span>
                  </div>

                  <div className="no-scrollbar -mx-2 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-2 pb-1 pt-1.5">
                    {MOCK_CATEGORIES.map((cat) => {
                      const selected = activeCategoryName === cat.name;
                      const img = CATEGORY_IMAGES[cat.slug];
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() =>
                            setValue("category", cat.name, {
                              shouldValidate: true,
                            })
                          }
                          className="flex w-[72px] shrink-0 snap-start flex-col items-center text-center active:scale-95"
                        >
                          <div
                            className={cn(
                              "relative h-[66px] w-[66px] rounded-b-2xl rounded-t-full p-[2.5px] transition-all",
                              selected
                                ? "bg-primary shadow-[0_6px_16px_rgba(0,184,63,0.28)]"
                                : "bg-black/[0.06]"
                            )}
                          >
                            <div className="relative h-full w-full overflow-hidden rounded-b-[13px] rounded-t-full bg-white p-[1.5px]">
                              {img && (
                                <img
                                  src={img}
                                  alt={cat.name}
                                  className="h-full w-full rounded-b-[11px] rounded-t-full object-cover"
                                />
                              )}
                              {selected && (
                                <span className="absolute bottom-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-white shadow">
                                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                                </span>
                              )}
                            </div>
                          </div>
                          <span
                            className={cn(
                              "mt-1.5 line-clamp-2 text-[10px] leading-tight",
                              selected
                                ? "font-extrabold text-primary"
                                : "font-semibold text-muted-foreground"
                            )}
                          >
                            {cat.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Title + Quick Chips + Description */}
                <div className="space-y-3.5 rounded-2xl border border-border bg-white p-4 shadow-soft">
                  <div className="space-y-1.5">
                    <Label htmlFor="m-req-title" className="text-xs font-bold">
                      Requirement Title
                    </Label>
                    <Input
                      id="m-req-title"
                      placeholder="e.g. Carpenter for kitchen cabinet repair"
                      className="h-11 rounded-xl bg-muted/30 focus:bg-white"
                      {...register("title")}
                    />
                    {errors.title && (
                      <p className="text-[11px] text-destructive">
                        {errors.title.message}
                      </p>
                    )}

                    {/* Quick Tap Ideas */}
                    <div className="no-scrollbar flex gap-1.5 overflow-x-auto pt-1">
                      {QUICK_TITLES.map((idea) => (
                        <button
                          key={idea}
                          type="button"
                          onClick={() =>
                            setValue("title", idea, { shouldValidate: true })
                          }
                          className="shrink-0 rounded-full border border-border bg-muted/50 px-2.5 py-1 text-[10px] font-semibold text-muted-foreground active:border-primary active:text-primary"
                        >
                          + {idea}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="m-req-desc" className="text-xs font-bold">
                      Work Details
                    </Label>
                    <Textarea
                      id="m-req-desc"
                      placeholder="Briefly describe the work, dimensions, or items you need quotes for..."
                      className="min-h-[92px] rounded-xl bg-muted/30 focus:bg-white"
                      {...register("description")}
                    />
                    {errors.description && (
                      <p className="text-[11px] text-destructive">
                        {errors.description.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Reference Photos */}
                <div className="rounded-2xl border border-border bg-white p-4 shadow-soft">
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="text-xs font-bold text-foreground">
                      Site Photos
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      Optional &middot; up to 4
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 overflow-x-auto pb-0.5">
                    <label className="flex h-16 w-16 shrink-0 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-primary/50 bg-primary/5 text-primary active:scale-95">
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
                  className="h-12 w-full rounded-2xl text-sm font-extrabold shadow-card"
                  onClick={handleNextStep}
                >
                  Continue to Budget &amp; Date
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="m-step-2"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {/* Step 1 Summary Pill */}
                <div className="flex items-center gap-3 rounded-2xl border border-primary/20 bg-primary/[0.05] p-3">
                  {activeCategoryImg && (
                    <img
                      src={activeCategoryImg}
                      alt={activeCategoryObj.name}
                      className="h-10 w-10 shrink-0 rounded-b-xl rounded-t-full object-cover"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-primary">
                      {activeCategoryObj.name}
                    </p>
                    <p className="truncate text-xs font-extrabold text-foreground">
                      {watchedTitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileStep(1)}
                    className="text-[11px] font-bold text-primary underline"
                  >
                    Edit
                  </button>
                </div>

                {/* Location & Quick Date */}
                <div className="space-y-3.5 rounded-2xl border border-border bg-white p-4 shadow-soft">
                  <div className="space-y-1.5">
                    <Label htmlFor="m-req-loc" className="text-xs font-bold">
                      Location
                    </Label>
                    <div className="relative">
                      <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
                      <Input
                        id="m-req-loc"
                        className="h-11 rounded-xl bg-muted/30 pl-9 focus:bg-white"
                        {...register("location")}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="m-req-date" className="text-xs font-bold">
                      When do you need it?
                    </Label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { label: "Today", val: todayIso },
                        { label: "Tomorrow", val: tomorrowIso },
                        { label: "This Week", val: nextWeekIso },
                      ].map((opt) => (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() =>
                            setValue("requiredDate", opt.val, {
                              shouldValidate: true,
                            })
                          }
                          className={cn(
                            "rounded-xl border py-2 text-xs font-bold transition-colors",
                            watchedDate === opt.val
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-border bg-muted/30 text-foreground"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    <Input
                      id="m-req-date"
                      type="date"
                      className="h-10 rounded-xl bg-muted/30 text-xs focus:bg-white"
                      {...register("requiredDate")}
                    />
                  </div>
                </div>

                {/* Budget Presets + Min/Max */}
                <div className="space-y-3 rounded-2xl border border-border bg-white p-4 shadow-soft">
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
                              : "border-border bg-muted/30 text-foreground"
                          )}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="space-y-1">
                      <Label
                        htmlFor="m-bmin"
                        className="text-[11px] text-muted-foreground"
                      >
                        Min (₹)
                      </Label>
                      <Input
                        id="m-bmin"
                        type="number"
                        className="h-10 rounded-xl bg-muted/30"
                        {...register("budgetMin")}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label
                        htmlFor="m-bmax"
                        className="text-[11px] text-muted-foreground"
                      >
                        Max (₹)
                      </Label>
                      <Input
                        id="m-bmax"
                        type="number"
                        className="h-10 rounded-xl bg-muted/30"
                        {...register("budgetMax")}
                      />
                    </div>
                  </div>
                </div>

                {/* Contact Preference */}
                <div className="space-y-2.5 rounded-2xl border border-border bg-white p-4 shadow-soft">
                  <p className="text-xs font-bold text-foreground">
                    How should pros reach you?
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
                              : "border-border bg-muted/30 text-muted-foreground"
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
                  className="h-12 w-full rounded-2xl text-sm font-extrabold shadow-card"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? "Publishing..."
                    : "Publish Requirement & Get Quotes"}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>

      {/* ========================================================= */}
      {/* MODERN DESKTOP 2-COLUMN STUDIO WITH LIVE PREVIEW (>= lg)  */}
      {/* ========================================================= */}
      <PageContainer className="hidden lg:block">
        {/* Stylish Top Hero Strip */}
        <div className="mb-8 flex items-center justify-between gap-6 rounded-3xl border border-primary/15 bg-gradient-to-r from-[#EFFAF3] via-card to-[#E8F6EE] p-7 shadow-soft dark:from-[#083530] dark:via-card dark:to-[#0C3F38]">
          <div className="flex items-center gap-5">
            <img
              src="/images/actions/post-need.svg"
              alt="Post Requirement"
              className="h-16 w-16 shrink-0 object-contain drop-shadow-sm"
            />
            <div>
              <Badge variant="success" className="mb-2 gap-1">
                <Sparkles className="h-3 w-3" /> Free Local Quotations &middot;
                Zero Commission
              </Badge>
              <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
                Post Your Local Requirement
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Describe what you need once — get transparent quotes from
                verified workers, shops &amp; experts around you.
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-5 xl:flex">
            {[
              { label: "Avg. First Reply", value: "12 mins", icon: Clock },
              { label: "Verified Locals", value: "100%", icon: ShieldCheck },
            ].map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 rounded-2xl border border-border bg-card/90 px-4 py-3 shadow-soft"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-black text-foreground">{value}</p>
                  <p className="text-[11px] text-muted-foreground">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-12 items-start gap-8">
          {/* Left Form Column (7 cols) */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="col-span-7 space-y-6"
          >
            {/* Card 1: Visual 3D Category + Title & Details */}
            <Card className="space-y-5 p-6 shadow-soft">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <Label className="text-sm font-extrabold">
                    1. Select Category
                  </Label>
                  <span className="text-xs font-bold text-primary">
                    {activeCategoryObj.name}
                  </span>
                </div>
                <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2 pt-1">
                  {MOCK_CATEGORIES.map((cat) => {
                    const selected = activeCategoryName === cat.name;
                    const img = CATEGORY_IMAGES[cat.slug];
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() =>
                          setValue("category", cat.name, {
                            shouldValidate: true,
                          })
                        }
                        className="group flex w-[76px] shrink-0 flex-col items-center text-center"
                      >
                        <div
                          className={cn(
                            "relative h-[70px] w-[70px] overflow-hidden rounded-b-2xl rounded-t-full transition-all",
                            selected
                              ? "scale-[1.03] ring-2 ring-primary ring-offset-2 ring-offset-card"
                              : "opacity-80 ring-1 ring-border group-hover:opacity-100"
                          )}
                        >
                          {img && (
                            <img
                              src={img}
                              alt={cat.name}
                              className="h-full w-full object-cover"
                            />
                          )}
                          {selected && (
                            <span className="absolute bottom-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-white shadow">
                              <Check className="h-2.5 w-2.5 stroke-[3]" />
                            </span>
                          )}
                        </div>
                        <span
                          className={cn(
                            "mt-1.5 line-clamp-2 text-[11px] leading-tight",
                            selected
                              ? "font-extrabold text-primary"
                              : "font-semibold text-muted-foreground"
                          )}
                        >
                          {cat.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="req-title" className="text-sm font-extrabold">
                  2. What do you need?
                </Label>
                <Input
                  id="req-title"
                  placeholder="e.g. Need carpenter for modular kitchen cabinet repair"
                  className="h-11 rounded-xl"
                  {...register("title")}
                />
                {errors.title && (
                  <p className="text-xs text-destructive">
                    {errors.title.message}
                  </p>
                )}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {QUICK_TITLES.map((idea) => (
                    <button
                      key={idea}
                      type="button"
                      onClick={() =>
                        setValue("title", idea, { shouldValidate: true })
                      }
                      className="rounded-full border border-border bg-muted/50 px-3 py-1 text-[11px] font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      + {idea}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="req-desc" className="text-sm font-extrabold">
                  Detailed Description
                </Label>
                <Textarea
                  id="req-desc"
                  placeholder="Explain the work scope, dimensions, quantities, materials needed, or event guest count..."
                  className="min-h-[110px] rounded-xl"
                  {...register("description")}
                />
                {errors.description && (
                  <p className="text-xs text-destructive">
                    {errors.description.message}
                  </p>
                )}
              </div>

              {/* Photo Upload */}
              <div className="space-y-2">
                <Label className="text-sm font-extrabold">
                  Reference Photos{" "}
                  <span className="font-normal text-muted-foreground">
                    (Optional, max 4 under 5MB)
                  </span>
                </Label>
                <div className="flex items-center gap-3">
                  <label className="flex h-20 w-28 shrink-0 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-primary/50 bg-primary/5 text-primary transition-colors hover:bg-primary/10">
                    <ImagePlus className="h-5 w-5" />
                    <span className="mt-1 text-[11px] font-bold">Add Photo</span>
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
                      className="relative h-20 w-24 shrink-0 overflow-hidden rounded-2xl border border-border"
                    >
                      <img
                        src={url}
                        alt={`Upload preview ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removePreview(idx)}
                        aria-label="Remove photo"
                        className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/70 text-white"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Card 2: Location, Date, Budget & Contact */}
            <Card className="space-y-5 p-6 shadow-soft">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="req-loc" className="text-sm font-extrabold">
                    3. Location / Locality
                  </Label>
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
                    <Input
                      id="req-loc"
                      className="h-11 rounded-xl pl-9"
                      {...register("location")}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="req-date" className="text-sm font-extrabold">
                    Required Date
                  </Label>
                  <Input
                    id="req-date"
                    type="date"
                    className="h-11 rounded-xl"
                    {...register("requiredDate")}
                  />
                  {errors.requiredDate && (
                    <p className="text-xs text-destructive">
                      {errors.requiredDate.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2.5">
                <Label className="text-sm font-extrabold">
                  4. Estimated Budget Range
                </Label>
                <div className="grid grid-cols-4 gap-2">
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
                            : "border-border bg-background text-foreground hover:border-primary/40"
                        )}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
                <div className="grid grid-cols-2 gap-4 pt-1">
                  <div className="space-y-1">
                    <Label
                      htmlFor="req-bmin"
                      className="text-xs text-muted-foreground"
                    >
                      Min Budget (₹)
                    </Label>
                    <Input
                      id="req-bmin"
                      type="number"
                      className="h-10 rounded-xl"
                      {...register("budgetMin")}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label
                      htmlFor="req-bmax"
                      className="text-xs text-muted-foreground"
                    >
                      Max Budget (₹)
                    </Label>
                    <Input
                      id="req-bmax"
                      type="number"
                      className="h-10 rounded-xl"
                      {...register("budgetMax")}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <Label className="text-sm font-extrabold">
                  5. Preferred Contact Method
                </Label>
                <div className="grid grid-cols-3 gap-3">
                  {CONTACT_OPTIONS.map(({ id, label, sub, icon: Icon }) => {
                    const selected = activeContact === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setValue("contactPreference", id)}
                        className={cn(
                          "flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all",
                          selected
                            ? "border-primary bg-primary/10 ring-1 ring-primary/20"
                            : "border-border bg-background hover:border-primary/40"
                        )}
                      >
                        <span
                          className={cn(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                            selected
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-xs font-extrabold text-foreground">
                            {label}
                          </p>
                          <p className="text-[11px] text-muted-foreground">
                            {sub}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="h-12 w-full rounded-xl text-base font-extrabold shadow-card"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Publishing Requirement..."
                  : "Publish Requirement & Get Quotes"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Card>
          </form>

          {/* Right Sticky Live Preview & Trust Sidebar (5 cols) */}
          <aside className="sticky top-24 col-span-5 space-y-5">
            {/* Live Preview Card */}
            <Card className="overflow-hidden border-primary/20 p-5 shadow-card">
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-primary">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  Live Provider Preview
                </span>
                <Badge variant="secondary" className="text-[10px]">
                  Just now
                </Badge>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-border bg-muted/35 p-4">
                {activeCategoryImg && (
                  <img
                    src={activeCategoryImg}
                    alt={activeCategoryObj.name}
                    className="h-16 w-16 shrink-0 rounded-b-2xl rounded-t-full object-cover shadow-soft"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <Badge variant="default" className="text-[10px]">
                    {activeCategoryObj.name}
                  </Badge>
                  <h3 className="mt-1.5 line-clamp-2 text-base font-extrabold text-foreground">
                    {watchedTitle?.trim() ||
                      "Your requirement title appears here..."}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                    {watchedDesc?.trim() ||
                      "Add details so verified nearby providers can send accurate quotes."}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl bg-muted/40 p-3">
                  <p className="text-[11px] text-muted-foreground">Budget</p>
                  <p className="mt-0.5 font-extrabold text-primary">
                    {formatCurrency(Number(budgetMin) || 0)} –{" "}
                    {formatCurrency(Number(budgetMax) || 0)}
                  </p>
                </div>
                <div className="rounded-xl bg-muted/40 p-3">
                  <p className="text-[11px] text-muted-foreground">Location</p>
                  <p className="mt-0.5 truncate font-bold text-foreground">
                    {watchedLocation?.split(",")[0] || "Your locality"}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between rounded-xl border border-border px-3.5 py-2.5 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-primary" />
                  Needed: <strong className="text-foreground">{watchedDate}</strong>
                </span>
                <span className="capitalize font-semibold text-primary">
                  via {activeContact.replace("_", " ")}
                </span>
              </div>
            </Card>

            {/* Deep Teal Trust Panel */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#003B35] via-[#044B42] to-[#062D2B] p-6 text-white shadow-card">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-brand-lime/20 blur-2xl"
              />
              <h2 className="relative z-10 text-base font-extrabold">
                What happens after you post?
              </h2>
              <ul className="relative z-10 mt-4 space-y-3 text-xs text-emerald-100/90">
                {[
                  "Matched instantly with verified workers & local shops nearby",
                  "Receive 3–5 transparent quotations with timelines",
                  "Compare ratings, shortlist, and hire with zero platform commission",
                ].map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-lime" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </PageContainer>
    </>
  );
}
