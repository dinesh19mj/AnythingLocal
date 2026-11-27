import { PageContainer } from "@/components/layout/page-container";
import { Card } from "@/components/ui/card";

export const metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <PageContainer className="max-w-3xl">
      <Card className="space-y-4 p-8">
        <h1 className="text-2xl font-extrabold">Terms &amp; Conditions</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          By using AnythingLocal, you agree to provide accurate identity,
          business, or job information. Verified badges indicate document
          verification completed via AnythingLocal&apos;s onboarding workflow.
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Customers, workers, businesses, and employers are responsible for
          confirming project scope, safety compliance, and payment schedules
          prior to starting work.
        </p>
      </Card>
    </PageContainer>
  );
}
