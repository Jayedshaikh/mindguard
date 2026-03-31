"use client";

import { HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

type WelcomeCardProps = {
  onNext: () => void;
};

export default function WelcomeCard({ onNext }: WelcomeCardProps) {
  return (
    <div className="rounded-[2rem] border border-border/70 bg-white/85 p-8 soft-shadow md:p-10">
      <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm text-accent-foreground">
        <Sparkles className="h-4 w-4" />
        A calm and private place to begin
      </div>

      <div className="space-y-5">
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Welcome to MindGuard AI
        </h1>

        <p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
          This platform is designed to help you reflect on how you’re feeling, explore
          emotional patterns, and receive gentle AI-guided support in a way that feels
          safe, respectful, and non-judgmental.
        </p>

        <p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
          You can take your time here. There is no pressure, no expectation, and no need
          to explain more than you want to.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-border/70 bg-muted/40 p-5">
          <ShieldCheck className="mb-3 h-5 w-5 text-primary" />
          <h3 className="mb-2 text-sm font-semibold">Privacy-first by design</h3>
          <p className="text-sm leading-6 text-muted-foreground">
            Your experience is built around anonymity, transparency, and user control.
          </p>
        </div>

        <div className="rounded-2xl border border-border/70 bg-muted/40 p-5">
          <HeartHandshake className="mb-3 h-5 w-5 text-primary" />
          <h3 className="mb-2 text-sm font-semibold">Supportive, not judgmental</h3>
          <p className="text-sm leading-6 text-muted-foreground">
            Every interaction is designed to feel emotionally safe and easy to navigate.
          </p>
        </div>

        <div className="rounded-2xl border border-border/70 bg-muted/40 p-5">
          <Sparkles className="mb-3 h-5 w-5 text-primary" />
          <h3 className="mb-2 text-sm font-semibold">Guidance with boundaries</h3>
          <p className="text-sm leading-6 text-muted-foreground">
            This system offers early support and reflection, not clinical diagnosis.
          </p>
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <Button onClick={onNext} className="rounded-full px-6">
          Continue
        </Button>
      </div>
    </div>
  );
}