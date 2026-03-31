"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

type AssessmentResultProps = {
  phqScore: number;
  gadScore: number;
  phqSeverity: string;
  gadSeverity: string;
  wellnessScore: number;
};

function getWellnessTone(score: number) {
  if (score >= 75) {
    return {
      label: "Stable support zone",
      description:
        "Your current responses suggest a relatively steady emotional state, though reflection and continued self-care can still be helpful.",
    };
  }
  if (score >= 50) {
    return {
      label: "Needs gentle support",
      description:
        "Your responses suggest that some areas may benefit from closer reflection, supportive tools, and consistent emotional check-ins.",
    };
  }
  if (score >= 25) {
    return {
      label: "Higher support recommended",
      description:
        "Your responses suggest meaningful emotional strain. The platform will guide you toward supportive resources and more attentive follow-up.",
    };
  }
  return {
    label: "Immediate support sensitivity",
    description:
      "Your responses suggest a higher level of emotional difficulty. The platform should respond carefully and make supportive resources easy to access.",
    };
  }


export default function AssessmentResult({
  phqScore,
  gadScore,
  phqSeverity,
  gadSeverity,
  wellnessScore,
}: AssessmentResultProps) {
  const router = useRouter();
  const tone = getWellnessTone(wellnessScore);

  return (
    <div className="rounded-[2rem] border border-border/70 bg-white/85 p-8 soft-shadow md:p-10">
      <div className="mb-6 inline-flex rounded-full bg-accent px-4 py-2 text-sm text-accent-foreground">
        Assessment reflection summary
      </div>

      <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
        Here is a gentle summary of your check-in
      </h2>

      <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
        These results are not a diagnosis. They are simply a reflection of the answers you
        shared, intended to support awareness and guide the next steps in a responsible way.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-border/70 bg-muted/40 p-6">
          <p className="text-sm text-muted-foreground">PHQ-9 inspired score</p>
          <h3 className="mt-3 text-3xl font-semibold">{phqScore}</h3>
          <p className="mt-2 text-sm text-foreground">{phqSeverity}</p>
        </div>

        <div className="rounded-3xl border border-border/70 bg-muted/40 p-6">
          <p className="text-sm text-muted-foreground">GAD-7 inspired score</p>
          <h3 className="mt-3 text-3xl font-semibold">{gadScore}</h3>
          <p className="mt-2 text-sm text-foreground">{gadSeverity}</p>
        </div>

        <div className="rounded-3xl border border-primary/15 bg-primary/5 p-6">
          <p className="text-sm text-muted-foreground">Wellness score</p>
          <h3 className="mt-3 text-3xl font-semibold text-primary">{wellnessScore}/100</h3>
          <p className="mt-2 text-sm text-foreground">{tone.label}</p>
        </div>
      </div>

      <div className="mt-8 rounded-3xl border border-border/70 bg-white p-6">
        <h3 className="text-lg font-semibold">What this may mean</h3>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          {tone.description}
        </p>
      </div>

      <div className="mt-6 rounded-3xl border border-secondary/15 bg-secondary/5 p-6">
        <h3 className="text-lg font-semibold">Recommended next step</h3>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          Continue to your dashboard to explore AI support, mood tracking, journaling,
          and guided resources tailored to your current emotional state.
        </p>
      </div>

      <div className="mt-8 flex justify-end">
        <Button onClick={() => router.push("/dashboard")} className="rounded-full px-6">
          Continue to Dashboard
        </Button>
      </div>
    </div>
  );
}