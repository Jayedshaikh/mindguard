"use client";

import { useState } from "react";
import { MoonStar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { moodOptions } from "@/lib/dashboard-data";
import api from "@/lib/api";

type MoodLogCardProps = {
  onMoodSaved?: () => void;
};

export default function MoodLogCard({ onMoodSaved }: MoodLogCardProps) {
  const [selectedMood, setSelectedMood] = useState<string>("neutral");
  const [sleepHours, setSleepHours] = useState("7");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const handleSave = async () => {
    try {
      setSaving(true);
      setMessage("");

      const selected = moodOptions.find((m) => m.value === selectedMood);

      await api.post("/mood/log", {
        mood: selectedMood,
        moodScore: selected?.score || 5,
        note: "",
        activities: [],
        sleepHours: Number(sleepHours) || 7,
        energyLevel: 5,
      });

      setMessage("Mood check-in saved successfully.");
      onMoodSaved?.();
    } catch (error) {
      console.error("Mood log error:", error);
      setMessage("Could not save mood check-in.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-[2rem] border border-border/70 bg-white/85 p-7 soft-shadow">
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm text-accent-foreground">
          <MoonStar className="h-4 w-4" />
          Daily check-in
        </div>
        <h2 className="mt-5 text-2xl font-semibold tracking-tight">
          How are you feeling right now?
        </h2>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          A quick check-in helps the platform better understand your current state and tailor support gently.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-5">
        {moodOptions.map((mood) => {
          const isSelected = selectedMood === mood.value;

          return (
            <button
              key={mood.value}
              type="button"
              onClick={() => setSelectedMood(mood.value)}
              className={`rounded-2xl border px-4 py-5 text-center transition ${
                isSelected
                  ? "border-primary bg-primary/10 ring-2 ring-primary/15"
                  : "border-border bg-white hover:bg-muted/40"
              }`}
            >
              <div className="text-2xl">{mood.emoji}</div>
              <p className="mt-2 text-sm font-medium">{mood.label}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-[1fr_auto]">
        <div className="space-y-2">
          <label className="text-sm font-medium">Sleep hours last night</label>
          <Input
            value={sleepHours}
            onChange={(e) => setSleepHours(e.target.value)}
            className="h-12 rounded-2xl"
            placeholder="7"
          />
        </div>

        <div className="flex items-end">
          <Button onClick={handleSave} className="h-12 rounded-full px-6" disabled={saving}>
            {saving ? "Saving..." : "Save Check-In"}
          </Button>
        </div>
      </div>

      {message && (
        <div className="mt-4 rounded-2xl border border-border/70 bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
          {message}
        </div>
      )}
    </div>
  );
}