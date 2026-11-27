"use client";

import * as React from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SITE_CONFIG } from "@/config/site";
import { toast } from "sonner";

export default function ContactPage() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message received! Our local support team will reply shortly.");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <PageContainer className="max-w-5xl">
      <div className="mb-8">
        <Badge className="mb-2">Support &amp; Onboarding</Badge>
        <h1 className="text-3xl font-extrabold text-foreground">Contact Us</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Questions about listing your business, verifying your worker profile,
          or reporting an issue? Reach out anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="space-y-4 md:col-span-5">
          {[
            { icon: Phone, label: "Helpline", value: SITE_CONFIG.supportPhone },
            { icon: Mail, label: "Email", value: SITE_CONFIG.supportEmail },
            { icon: MapPin, label: "Headquarters", value: "Koramangala, Bengaluru, Karnataka" },
          ].map(({ icon: Icon, label, value }) => (
            <Card key={label} className="flex items-center gap-4 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground">{label}</p>
                <p className="text-sm font-bold text-foreground">{value}</p>
              </div>
            </Card>
          ))}
        </div>

        <Card className="p-6 md:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="c-name">Your Name</Label>
              <Input
                id="c-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="c-email">Email or Phone</Label>
              <Input
                id="c-email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="c-msg">Message</Label>
              <Textarea
                id="c-msg"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help?"
              />
            </div>
            <Button type="submit" size="lg" className="w-full">
              Send Message
            </Button>
          </form>
        </Card>
      </div>
    </PageContainer>
  );
}
