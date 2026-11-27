import Link from "next/link";
import { Building2, HardHat, ShieldCheck, Users } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "About AnythingLocal",
  description: "Learn how AnythingLocal connects local customers, skilled workers, shops, and contractors.",
};

export default function AboutPage() {
  return (
    <PageContainer className="max-w-5xl space-y-10">
      <div className="max-w-3xl">
        <Badge className="mb-3">Your Local World, One Platform.</Badge>
        <h1 className="text-3xl font-extrabold text-foreground sm:text-4xl">
          Empowering Neighbourhood Economies Across India
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          AnythingLocal is more than a business directory. We bring together
          daily-wage workers, skilled technicians, local retail shops, wholesale
          building material suppliers, caterers, event managers, contractors,
          and homeowners into one trusted local marketplace.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Users, title: "For Customers", desc: "Discover verified local workers, shops, and transparent quotations." },
          { icon: HardHat, title: "For Workers", desc: "Showcase skills, daily wages, portfolio, and apply to nearby jobs." },
          { icon: Building2, title: "For Businesses", desc: "Run a digital storefront, showcase products, and grow local leads." },
          { icon: ShieldCheck, title: "One Multi-Role Account", desc: "Switch seamlessly between Customer, Worker, Business, and Employer." },
        ].map(({ icon: Icon, title, desc }) => (
          <Card key={title} className="p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-base font-bold">{title}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              {desc}
            </p>
          </Card>
        ))}
      </div>

      <Card className="flex flex-col items-start justify-between gap-4 p-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-extrabold">Ready to join your local network?</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Create one free account and enable any role you need.
          </p>
        </div>
        <div className="flex gap-2">
          <Button asChild>
            <Link href="/register">Get Started</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </Card>
    </PageContainer>
  );
}
