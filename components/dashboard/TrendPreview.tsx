import MoodTrendChart from "@/components/charts/MoodTrendChart";

type TrendPreviewProps = {
  data: { day: string; score: number }[];
};

export default function TrendPreview({ data }: TrendPreviewProps) {
  return (
    <div className="min-w-0 rounded-[2rem] border border-border/70 bg-white/85 p-7 soft-shadow">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight">Mood trend preview</h2>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          A simple view of your recent mood pattern helps identify changes without overwhelming detail.
        </p>
      </div>

      <div className="min-w-0">
        <MoodTrendChart data={data} />
      </div>
    </div>
  );
}