import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/common/brand-logo";
import { SITE_CONFIG } from "@/config/site";

export function MainFooter() {
  return (
    <footer className="hidden border-t border-border bg-card pb-12 lg:block">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <BrandLogo height={46} />
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {SITE_CONFIG.tagline} Discover trusted daily-wage workers, skilled
              professionals, local shops, wholesale suppliers, services, and jobs
              in your neighbourhood.
            </p>
            <div className="mt-5 space-y-2 text-sm text-muted-foreground">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                {SITE_CONFIG.supportPhone}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                {SITE_CONFIG.supportEmail}
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                Serving Neighbourhoods Across India
              </p>
            </div>
          </div>

          {/* Marketplace */}
          <div>
            <h4 className="text-sm font-bold text-foreground">Marketplace</h4>
            <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/categories" className="hover:text-primary">
                  Explore Categories
                </Link>
              </li>
              <li>
                <Link href="/workers" className="hover:text-primary">
                  Find Workers
                </Link>
              </li>
              <li>
                <Link href="/businesses" className="hover:text-primary">
                  Find Businesses
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary">
                  Local Services
                </Link>
              </li>
              <li>
                <Link href="/jobs" className="hover:text-primary">
                  Local Jobs &amp; Opportunities
                </Link>
              </li>
            </ul>
          </div>

          {/* For Providers & Employers */}
          <div>
            <h4 className="text-sm font-bold text-foreground">Grow Locally</h4>
            <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/register?role=business" className="hover:text-primary">
                  Register Your Business
                </Link>
              </li>
              <li>
                <Link href="/register?role=worker" className="hover:text-primary">
                  Join as a Skilled Worker
                </Link>
              </li>
              <li>
                <Link href="/jobs/post" className="hover:text-primary">
                  Post a Job / Hire Workforce
                </Link>
              </li>
              <li>
                <Link href="/requirements/new" className="hover:text-primary">
                  Post a Requirement
                </Link>
              </li>
              <li>
                <Link href="/subscriptions" className="hover:text-primary">
                  Subscription Plans
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-bold text-foreground">Company</h4>
            <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/about" className="hover:text-primary">
                  About AnythingLocal
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-primary">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-primary">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-primary">
                  Platform Admin
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} AnythingLocal Technologies. All
            rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#top" className="hover:text-primary">
              Instagram
            </a>
            <a href="#top" className="hover:text-primary">
              LinkedIn
            </a>
            <a href="#top" className="hover:text-primary">
              YouTube
            </a>
            <a href="#top" className="hover:text-primary">
              WhatsApp Community
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
