import { HeartPulse } from "lucide-react";
import { getWellnessLabel } from "@/lib/dashboard-data";

type WellnessScoreCardProps = {
  score: number;
  riskLevel?: string;
  streakDays?: number;
};

export default function WellnessScoreCard({
  score,
  riskLevel = "moderate",
  streakDays = 0,
}: WellnessScoreCardProps) {
  const result = getWellnessLabel(score);

  return (
    <div className="rounded-[2rem] border border-border/70 bg-white/85 p-7 soft-shadow">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm text-accent-foreground">
            <HeartPulse className="h-4 w-4" />
            Wellness summary
          </div>
          <h2 className="mt-5 text-2xl font-semibold tracking-tight md:text-3xl">
            Your current emotional overview
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground md:text-base">
            {result.description}
          </p>
        </div>

        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-primary md:h-28 md:w-28">
          <div className="text-center">
            <p className="text-2xl font-bold md:text-3xl">{score}</p>
            <p className="text-xs font-medium">/100</p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-primary/15 bg-primary/5 p-4">
          <p className="text-xs text-muted-foreground">Current state</p>
          <p className="mt-2 text-sm font-medium text-foreground">{result.label}</p>
        </div>

        <div className="rounded-2xl border border-border/70 bg-white p-4">
          <p className="text-xs text-muted-foreground">Risk level</p>
          <p className="mt-2 text-sm font-medium capitalize text-foreground">{riskLevel}</p>
        </div>

        <div className="rounded-2xl border border-border/70 bg-white p-4">
          <p className="text-xs text-muted-foreground">Streak</p>
          <p className="mt-2 text-sm font-medium text-foreground">{streakDays} day(s)</p>
        </div>
      </div>
    </div>
  );
}