"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  PlusCircle,
  Search,
  Sparkles,
  Store,
  Users,
} from "lucide-react";
import { HomeHero } from "@/features/home/components/desktop-hero";
import { CategoryCard } from "@/components/cards/category-card";
import { WorkerCard } from "@/components/cards/worker-card";
import { BusinessCard } from "@/components/cards/business-card";
import { ServiceCard } from "@/components/cards/service-card";
import { JobCard } from "@/components/cards/job-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type {
  Business,
  Category,
  JobOpportunity,
  LocalService,
  Worker,
} from "@/types";

interface HomeSectionsProps {
  categories: Category[];
  workers: Worker[];
  businesses: Business[];
  services: LocalService[];
  jobs: JobOpportunity[];
}

const WORKER_SKILL_PILLS = [
  "All",
  "Carpenter",
  "Electrician",
  "Plumber",
  "Painter",
  "Mason",
  "Welder",
  "Wood Cutter",
  "Construction Helper",
];

export function HomeSections({
  categories,
  workers,
  businesses,
  services,
  jobs,
}: HomeSectionsProps) {
  const [selectedSkill, setSelectedSkill] = React.useState("All");
  const workersCarouselRef = React.useRef<HTMLDivElement>(null);
  const businessesCarouselRef = React.useRef<HTMLDivElement>(null);
  const servicesCarouselRef = React.useRef<HTMLDivElement>(null);
  const jobsCarouselRef = React.useRef<HTMLDivElement>(null);
  const carouselRef = React.useRef<HTMLDivElement>(null);

  const filteredWorkers = React.useMemo(() => {
    if (selectedSkill === "All") return workers;
    return workers.filter(
      (w) => w.primarySkill.toLowerCase() === selectedSkill.toLowerCase()
    );
  }, [workers, selectedSkill]);

  const featuredBusinesses = React.useMemo(
    () => businesses.filter((b) => b.isFeatured),
    [businesses]
  );

  const scrollWorkersCarousel = (dir: "left" | "right") => {
    if (!workersCarouselRef.current) return;
    workersCarouselRef.current.scrollBy({
      left: dir === "left" ? -360 : 360,
      behavior: "smooth",
    });
  };

  const scrollBusinessesCarousel = (dir: "left" | "right") => {
    if (!businessesCarouselRef.current) return;
    businessesCarouselRef.current.scrollBy({
      left: dir === "left" ? -360 : 360,
      behavior: "smooth",
    });
  };

  const scrollServicesCarousel = (dir: "left" | "right") => {
    if (!servicesCarouselRef.current) return;
    servicesCarouselRef.current.scrollBy({
      left: dir === "left" ? -360 : 360,
      behavior: "smooth",
    });
  };

  const scrollJobsCarousel = (dir: "left" | "right") => {
    if (!jobsCarouselRef.current) return;
    jobsCarouselRef.current.scrollBy({
      left: dir === "left" ? -360 : 360,
      behavior: "smooth",
    });
  };

  const scrollCarousel = (dir: "left" | "right") => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({
      left: dir === "left" ? -340 : 340,
      behavior: "smooth",
    });
  };

  return (
    <div className="space-y-8 pb-24 lg:space-y-16 lg:pb-16">
      {/* HERO SECTION + QUICK CATEGORY STRIP + ACTION RIBBON */}
      <HomeHero />

      {/* C. MAIN CATEGORY SECTION (Desktop only — mobile uses compact 4x2 grid above) */}
      <section className="container hidden lg:block">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <Badge variant="default" className="mb-2">
              Categories
            </Badge>
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Explore Everything Local
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Whatever you need in your locality, find it on AnythingLocal.
            </p>
          </div>
          <Button variant="outline" size="sm" asChild className="self-start sm:self-auto">
            <Link href="/categories">
              View All Categories <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* D. FIND LOCAL WORKERS */}
      <section className="container">
        <div className="flex items-center justify-between gap-3 lg:items-end">
          <div>
            <Badge variant="default" className="mb-2 hidden lg:inline-flex">
              Skilled &amp; Daily-Wage Workforce
            </Badge>
            <h2 className="text-base font-extrabold tracking-tight text-foreground lg:text-3xl">
              <span className="lg:hidden">Nearby Workers</span>
              <span className="hidden lg:inline">Find Skilled Workers Near You</span>
            </h2>
            <p className="mt-1 hidden text-sm text-muted-foreground lg:block">
              Verified carpenters, electricians, plumbers, painters, masons,
              welders, and site helpers.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1.5 sm:flex">
              <Button
                variant="outline"
                size="icon"
                aria-label="Scroll workers left"
                onClick={() => scrollWorkersCarousel("left")}
                className="h-9 w-9 rounded-xl"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                aria-label="Scroll workers right"
                onClick={() => scrollWorkersCarousel("right")}
                className="h-9 w-9 rounded-xl"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <Link href="/workers" className="text-xs font-bold text-primary lg:hidden">
              See all
            </Link>
            <Button variant="outline" size="sm" asChild className="hidden lg:inline-flex">
              <Link href="/workers">
                Explore All Workers <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Skill Filter Pills */}
        <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
          {WORKER_SKILL_PILLS.map((skill) => {
            const active = selectedSkill === skill;
            return (
              <button
                key={skill}
                type="button"
                onClick={() => setSelectedSkill(skill)}
                className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-accent"
                  }`}
              >
                {skill}
              </button>
            );
          })}
        </div>

        <div
          ref={workersCarouselRef}
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
        >
          {filteredWorkers.map((worker) => (
            <WorkerCard key={worker.id} worker={worker} carouselLayout />
          ))}
        </div>
      </section>

      {/* J. FEATURED LOCAL BUSINESSES CAROUSEL (Desktop — mobile uses Businesses strip below) */}
      <section className="container hidden lg:block">
        <div className="flex items-end justify-between gap-3">
          <div>
            <Badge variant="lime" className="mb-2 gap-1">
              <Sparkles className="h-3 w-3" /> Top Rated Locally
            </Badge>
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Featured Local Businesses
            </h2>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <Button
              variant="outline"
              size="icon"
              aria-label="Scroll left"
              onClick={() => scrollCarousel("left")}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="Scroll right"
              onClick={() => scrollCarousel("right")}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="no-scrollbar mt-6 flex gap-5 overflow-x-auto pb-2"
        >
          {featuredBusinesses.map((biz) => (
            <BusinessCard key={biz.id} business={biz} featuredLayout />
          ))}
        </div>
      </section>

      {/* E. LOCAL BUSINESSES AND SHOPS */}
      <section className="container">
        <div className="flex items-center justify-between gap-3 lg:items-end">
          <div>
            <Badge variant="default" className="mb-2 hidden lg:inline-flex">
              Shops, Suppliers &amp; Retailers
            </Badge>
            <h2 className="text-base font-extrabold tracking-tight text-foreground lg:text-3xl">
              <span className="lg:hidden">Nearby Shops &amp; Businesses</span>
              <span className="hidden lg:inline">Discover Businesses Around You</span>
            </h2>
            <p className="mt-1 hidden text-sm text-muted-foreground lg:block">
              Hardware shops, timber depots, electrical stores, building
              material suppliers, and local retailers.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1.5 sm:flex">
              <Button
                variant="outline"
                size="icon"
                aria-label="Scroll businesses left"
                onClick={() => scrollBusinessesCarousel("left")}
                className="h-9 w-9 rounded-xl"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                aria-label="Scroll businesses right"
                onClick={() => scrollBusinessesCarousel("right")}
                className="h-9 w-9 rounded-xl"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <Link href="/businesses" className="text-xs font-bold text-primary lg:hidden">
              See all
            </Link>
            <Button variant="outline" size="sm" asChild className="hidden lg:inline-flex">
              <Link href="/businesses">
                Browse All Businesses <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div
          ref={businessesCarouselRef}
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
        >
          {businesses.map((biz) => (
            <BusinessCard key={biz.id} business={biz} featuredLayout />
          ))}
        </div>
      </section>

      {/* F. SERVICES SECTION */}
      <section className="container">
        <div className="flex items-center justify-between gap-3 lg:items-end">
          <div>
            <Badge variant="default" className="mb-2 hidden lg:inline-flex">
              Verified Local Experts
            </Badge>
            <h2 className="text-base font-extrabold tracking-tight text-foreground lg:text-3xl">
              <span className="lg:hidden">Local Services</span>
              <span className="hidden lg:inline">Professional Services for Every Need</span>
            </h2>
            <p className="mt-1 hidden text-sm text-muted-foreground lg:block">
              Interior designers, architects, contractors, renovation teams,
              photographers, caterers, and event planners.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1.5 sm:flex">
              <Button
                variant="outline"
                size="icon"
                aria-label="Scroll services left"
                onClick={() => scrollServicesCarousel("left")}
                className="h-9 w-9 rounded-xl"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                aria-label="Scroll services right"
                onClick={() => scrollServicesCarousel("right")}
                className="h-9 w-9 rounded-xl"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <Link href="/services" className="text-xs font-bold text-primary lg:hidden">
              See all
            </Link>
            <Button variant="outline" size="sm" asChild className="hidden lg:inline-flex">
              <Link href="/services">
                Explore Services <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div
          ref={servicesCarouselRef}
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
        >
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} carouselLayout />
          ))}
        </div>
      </section>

      {/* G. JOB OPPORTUNITIES */}
      <section className="container">
        <div className="flex items-center justify-between gap-3 lg:items-end">
          <div>
            <Badge variant="default" className="mb-2 hidden lg:inline-flex">
              Workforce &amp; Daily-Wage Hiring
            </Badge>
            <h2 className="text-base font-extrabold tracking-tight text-foreground lg:text-3xl">
              <span className="lg:hidden">Local Jobs</span>
              <span className="hidden lg:inline">Local Jobs and Work Opportunities</span>
            </h2>
            <p className="mt-1 hidden text-sm text-muted-foreground lg:block">
              Apply directly to nearby contractors, builders, shops, and
              homeowners hiring today.
            </p>
          </div>
          <Link href="/jobs" className="text-xs font-bold text-primary lg:hidden">
            See all
          </Link>
          <div className="hidden items-center gap-2 lg:flex">
            <div className="flex items-center gap-1.5">
              <Button
                variant="outline"
                size="icon"
                aria-label="Scroll jobs left"
                onClick={() => scrollJobsCarousel("left")}
                className="h-9 w-9 rounded-xl"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                aria-label="Scroll jobs right"
                onClick={() => scrollJobsCarousel("right")}
                className="h-9 w-9 rounded-xl"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/jobs">
                View All Jobs <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/jobs/post">Post a Job</Link>
            </Button>
          </div>
        </div>

        <div
          ref={jobsCarouselRef}
          className="no-scrollbar mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:mt-6 lg:gap-5"
        >
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} carouselLayout />
          ))}
        </div>
      </section>

      {/* H. POST YOUR REQUIREMENT CTA (Desktop) */}
      <section className="container hidden lg:block">
        <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-brand-teal p-8 text-white shadow-elevated md:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-lime/20 blur-3xl"
          />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <Badge className="mb-3 border-brand-lime/40 bg-brand-lime/20 text-brand-lime">
                Free Local Quotations
              </Badge>
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                Can&apos;t Find What You Need?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-emerald-100/90 sm:text-base">
                Tell us what you&apos;re looking for. Connect with nearby
                workers, verified contractors, and local businesses who send
                transparent quotations directly to you.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link href="/requirements/new">
                  <PlusCircle className="h-4 w-4" />
                  Post a Requirement
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                <Link href="/workers">Find a Professional</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* K. HOW IT WORKS (Desktop) */}
      <section className="container hidden lg:block">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="default" className="mb-2">
            Simple &amp; Fast
          </Badge>
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            How AnythingLocal Works
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Get local work done or grow your neighbourhood business in three
            simple steps.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "Search what you need",
              desc: "Enter a worker skill, shop type, service, or job opportunity and choose your locality.",
              icon: Search,
            },
            {
              step: "02",
              title: "Discover nearby workers or businesses",
              desc: "Compare verified profiles, daily wages, distance, ratings, and storefront catalogues.",
              icon: Users,
            },
            {
              step: "03",
              title: "Connect and get your work done",
              desc: "Send a direct enquiry, request quotations, hire workers, or book trusted services.",
              icon: CheckCircle2,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-2xl border border-border bg-card p-6 shadow-soft"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="text-3xl font-black text-muted-foreground/25">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* I. BUSINESS REGISTRATION CTA (Desktop) */}
      <section className="container hidden lg:block">
        <div className="rounded-3xl border border-border bg-card p-8 shadow-card md:p-12">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <Badge variant="success" className="mb-3">
                For Shops, Contractors &amp; Vendors
              </Badge>
              <h2 className="text-2xl font-extrabold text-foreground sm:text-3xl">
                Grow Your Business With AnythingLocal
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Showcase your storefront, list your products and services, reach
                nearby customers, and generate more local enquiries — all from
                one account.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link href="/register?role=business">
                  <Store className="h-4 w-4" />
                  List Your Business
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/subscriptions">View Business Plans</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
