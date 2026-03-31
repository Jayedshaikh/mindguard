"use client";

import Link from "next/link";
import { useState } from "react";
import { NotebookPen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import JournalInsightCard from "./JournalInsightCard";
import EmotionBreakdown from "./EmotionBreakdown";
import api from "@/lib/api";

export default function JournalEditor() {
  const [text, setText] = useState("");
  const [analysis, setAnalysis] = useState<null | {
    dominantEmotion: string;
    themes: string[];
    suggestion: string;
    emotions: {
      joy: number;
      sadness: number;
      anger: number;
      fear: number;
      surprise?: number;
      neutral: number;
    };
  }>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    try {
      if (!text.trim()) return;

      setLoading(true);

      const response = await api.post("/journal/create", {
        title: "Reflection Entry",
        content: text,
        mood: "neutral",
      });

      const entry = response.data.data.entry;
      setAnalysis(entry.aiAnalysis);
    } catch (error) {
      console.error("Journal create error:", error);
      alert("Could not analyze your journal right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-border/70 bg-white/85 p-7 soft-shadow">
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm text-accent-foreground">
            <NotebookPen className="h-4 w-4" />
            Personal journal space
          </div>
          <h2 className="mt-5 text-2xl font-semibold tracking-tight md:text-3xl">
            Write freely, without pressure
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">
            You can write about anything that feels present today — stress, loneliness,
            relief, confusion, pressure, or even something difficult to name.
          </p>
        </div>

        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Today felt heavier than I expected. I tried to focus, but my mind kept returning to everything I still haven’t handled..."
          className="min-h-[220px] resize-none rounded-[1.5rem] border-border/70 bg-muted/20 p-5 text-sm leading-7 focus-visible:ring-primary"
        />

        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="text-xs leading-6 text-muted-foreground">
            Your journal can help the platform gently surface emotional patterns over time.
          </p>
          <Button onClick={handleAnalyze} className="rounded-full px-6" disabled={loading}>
            {loading ? "Analyzing..." : "Analyze Reflection"}
          </Button>
        </div>
      </div>

      {analysis && (
        <>
          <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
            <JournalInsightCard
              dominantEmotion={analysis.dominantEmotion}
              themes={analysis.themes}
              suggestion={analysis.suggestion}
            />
            <EmotionBreakdown
              emotions={{
                joy: analysis.emotions.joy || 0,
                sadness: analysis.emotions.sadness || 0,
                anger: analysis.emotions.anger || 0,
                fear: analysis.emotions.fear || 0,
                neutral: analysis.emotions.neutral || 0,
              }}
            />
          </div>

          <div className="flex flex-wrap gap-4">
            <Link href="/chat">
              <Button className="rounded-full px-6">Continue in Chat</Button>
            </Link>
            <Link href="/resources">
              <Button variant="outline" className="rounded-full px-6">
                Open Support Resources
              </Button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}