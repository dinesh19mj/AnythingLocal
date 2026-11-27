import { PageContainer } from "@/components/layout/page-container";
import { Card } from "@/components/ui/card";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <PageContainer className="max-w-3xl">
      <Card className="space-y-4 p-8">
        <h1 className="text-2xl font-extrabold">Privacy Policy</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          AnythingLocal respects your privacy. Phone numbers of workers and
          customers remain masked until a verified work request or enquiry is
          initiated. We never cache private account data or sensitive API
          responses in offline service worker caches.
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Location data is used solely to sort and recommend nearby workers,
          shops, services, and jobs in your selected locality. You may manage
          your notification and visibility settings anytime from your account
          dashboard.
        </p>
      </Card>
    </PageContainer>
  );
}
