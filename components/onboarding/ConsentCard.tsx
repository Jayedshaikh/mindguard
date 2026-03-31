"use client";

import { useState } from "react";
import { Lock, Eye, Shield, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

type ConsentCardProps = {
  onNext: () => void;
  onBack: () => void;
};

export default function ConsentCard({ onNext, onBack }: ConsentCardProps) {
  const [checked, setChecked] = useState(false);

  return (
    <div className="rounded-[2rem] border border-border/70 bg-white/85 p-8 soft-shadow md:p-10">
      <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm text-accent-foreground">
        <Shield className="h-4 w-4" />
        Privacy, consent, and responsible AI
      </div>

      <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
        Before we begin, here’s what you should know
      </h2>

      <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
        MindGuard AI is designed to support emotional self-reflection and safe guidance.
        It is not a substitute for licensed medical or mental health care. We want to be
        transparent about how the platform works so you can choose how to engage.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-border/70 bg-muted/40 p-5">
          <Lock className="mb-3 h-5 w-5 text-primary" />
          <h3 className="mb-2 text-sm font-semibold">Your data and privacy</h3>
          <p className="text-sm leading-6 text-muted-foreground">
            Your profile can remain anonymous. You should always know what is being stored
            and why.
          </p>
        </div>

        <div className="rounded-2xl border border-border/70 bg-muted/40 p-5">
          <Eye className="mb-3 h-5 w-5 text-primary" />
          <h3 className="mb-2 text-sm font-semibold">AI transparency</h3>
          <p className="text-sm leading-6 text-muted-foreground">
            The AI provides supportive guidance, emotional understanding, and safety-oriented
            suggestions based on what you share.
          </p>
        </div>

        <div className="rounded-2xl border border-border/70 bg-muted/40 p-5">
          <AlertCircle className="mb-3 h-5 w-5 text-primary" />
          <h3 className="mb-2 text-sm font-semibold">Boundaries of support</h3>
          <p className="text-sm leading-6 text-muted-foreground">
            The platform does not diagnose conditions or replace professional care. In higher-risk
            situations, it may suggest immediate support resources.
          </p>
        </div>

        <div className="rounded-2xl border border-border/70 bg-muted/40 p-5">
          <Shield className="mb-3 h-5 w-5 text-primary" />
          <h3 className="mb-2 text-sm font-semibold">Your control matters</h3>
          <p className="text-sm leading-6 text-muted-foreground">
            You remain in control of what you share, what you save, and how you continue.
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-primary/15 bg-primary/5 p-5">
        <div className="flex items-start gap-3">
          <Checkbox
            id="consent"
            checked={checked}
            onCheckedChange={(value) => setChecked(Boolean(value))}
            className="mt-1"
          />
          <label
            htmlFor="consent"
            className="text-sm leading-7 text-foreground"
          >
            I understand that MindGuard AI is an emotional wellness support platform,
            not a replacement for licensed care, and I consent to continue with a
            privacy-aware and AI-assisted experience.
          </label>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="rounded-full px-6">
          Back
        </Button>
        <Button onClick={onNext} disabled={!checked} className="rounded-full px-6">
          I Understand, Continue
        </Button>
      </div>
    </div>
  );
}