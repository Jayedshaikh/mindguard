type InsightCardProps = {
  title: string;
  description: string;
  tone?: "primary" | "secondary" | "neutral";
};

export default function InsightCard({
  title,
  description,
  tone = "neutral",
}: InsightCardProps) {
  const toneClass =
    tone === "primary"
      ? "border-primary/15 bg-primary/5"
      : tone === "secondary"
      ? "border-secondary/15 bg-secondary/5"
      : "border-border/70 bg-white/85";

  return (
    <div className={`rounded-3xl border p-6 soft-shadow ${toneClass}`}>
      <h3 className="text-base font-semibold tracking-tight">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
    </div>
  );
}