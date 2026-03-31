"use client";

import { ClipboardList, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

type AssessmentIntroProps = {
  onStart: () => void;
};

export default function AssessmentIntro({ onStart }: AssessmentIntroProps) {
  return (
    <div className="rounded-[2rem] border border-border/70 bg-white/85 p-8 soft-shadow md:p-10">
      <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm text-accent-foreground">
        <ClipboardList className="h-4 w-4" />
        Gentle self-assessment
      </div>

      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
        Let’s begin with a calm check-in
      </h1>

      <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
        This short assessment is designed to help the platform better understand your
        recent emotional experience. It is not a diagnosis. It is simply a structured
        and gentle way to support reflection and guide the next steps responsibly.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-border/70 bg-muted/40 p-5">
          <Sparkles className="mb-3 h-5 w-5 text-primary" />
          <h3 className="mb-2 text-sm font-semibold">Takes only a few minutes</h3>
          <p className="text-sm leading-6 text-muted-foreground">
            The experience is broken into small steps so it feels manageable and calm.
          </p>
        </div>

        <div className="rounded-2xl border border-border/70 bg-muted/40 p-5">
          <ShieldCheck className="mb-3 h-5 w-5 text-primary" />
          <h3 className="mb-2 text-sm font-semibold">Private and respectful</h3>
          <p className="text-sm leading-6 text-muted-foreground">
            Your responses are used to personalize support in a privacy-aware way.
          </p>
        </div>

        <div className="rounded-2xl border border-border/70 bg-muted/40 p-5">
          <ClipboardList className="mb-3 h-5 w-5 text-primary" />
          <h3 className="mb-2 text-sm font-semibold">Structured and supportive</h3>
          <p className="text-sm leading-6 text-muted-foreground">
            Questions are presented clearly, without pressure or clinical harshness.
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-primary/15 bg-primary/5 p-5">
        <p className="text-sm leading-7 text-foreground">
          You can pause mentally at any time. There is no “right” answer here — only what
          best reflects how you’ve been feeling recently.
        </p>
      </div>

      <div className="mt-8 flex justify-end">
        <Button onClick={onStart} className="rounded-full px-6">
          Start Assessment
        </Button>
      </div>
    </div>
  );
}