"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import PageContainer from "@/components/layout/PageContainer";
import WellnessScoreCard from "@/components/dashboard/WellnessScoreCard";
import QuickActions from "@/components/dashboard/QuickActions";
import MoodLogCard from "@/components/dashboard/MoodLogCard";
import InsightCard from "@/components/dashboard/InsightCard";
import TrendPreview from "@/components/dashboard/TrendPreview";
import PageHero from "@/components/common/PageHero";
import FadeIn from "@/components/animations/FadeIn";
import api from "@/lib/api";
import { getToken } from "@/lib/storage";

type DashboardData = {
  user: {
    displayName: string;
    avatar: string;
    wellnessScore: number;
    currentRiskLevel: string;
    streakDays: number;
    badges: string[];
  };
  todayMood: any;
  hasLoggedToday: boolean;
  weeklyMoods: {
    date: string;
    mood: string;
    score: number;
    sleepHours: number;
    energyLevel: number;
  }[];
  latestAssessment: {
    PHQ9: null | {
      score: number;
      severity: string;
      date: string;
    };
    GAD7: null | {
      score: number;
      severity: string;
      date: string;
    };
  };
  stats: {
    totalChats: number;
    totalJournals: number;
    totalMoodLogs: number;
    emotionDistribution: Record<string, number>;
  };
};

export default function DashboardPage() {
  const router = useRouter();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    try {
      const token = getToken();

      if (!token) {
        router.push("/login");
        return;
      }

      setLoading(true);
      const response = await api.get("/analytics/dashboard");
      setDashboardData(response.data.data);
    } catch (error: any) {
      console.error("Dashboard fetch error:", error);

      if (error?.response?.status === 401) {
        router.push("/login");
        return;
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const trendData =
    dashboardData?.weeklyMoods?.length
      ? dashboardData.weeklyMoods.map((item) => ({
          day: new Date(item.date).toLocaleDateString("en-US", { weekday: "short" }),
          score: item.score,
        }))
      : [
          { day: "Mon", score: 5 },
          { day: "Tue", score: 6 },
          { day: "Wed", score: 4 },
          { day: "Thu", score: 5 },
          { day: "Fri", score: 6 },
          { day: "Sat", score: 7 },
          { day: "Sun", score: 6 },
        ];

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="py-14 md:py-20">
        <PageContainer>
          <PageHero
            badge="Dashboard"
            title={`Welcome back, ${dashboardData?.user?.displayName || "MindGuard User"}`}
            description="This space is here to help you reflect, understand patterns, and access support at your own pace."
          />

          {loading ? (
            <div className="rounded-[2rem] border border-border/70 bg-white/85 p-10 text-center soft-shadow">
              <p className="text-muted-foreground">Loading your dashboard...</p>
            </div>
          ) : (
            <div className="space-y-8">
              <FadeIn delay={0.1}>
                <WellnessScoreCard
                  score={dashboardData?.user?.wellnessScore || 50}
                  riskLevel={dashboardData?.user?.currentRiskLevel || "moderate"}
                  streakDays={dashboardData?.user?.streakDays || 0}
                />
              </FadeIn>

              <QuickActions />

              <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
                <FadeIn delay={0.12}>
                  <MoodLogCard onMoodSaved={loadDashboard} />
                </FadeIn>

                <div className="space-y-4">
                  <FadeIn delay={0.14}>
                    <InsightCard
                      tone="primary"
                      title="Recent emotional reflection"
                      description={
                        dashboardData?.latestAssessment?.PHQ9
                          ? `Your latest PHQ-style assessment suggests ${dashboardData.latestAssessment.PHQ9.severity} emotional strain.`
                          : "Your latest responses can help shape a more accurate emotional picture over time."
                      }
                    />
                  </FadeIn>

                  <FadeIn delay={0.18}>
                    <InsightCard
                      tone="secondary"
                      title="Suggested next step"
                      description="A short journal entry or supportive AI conversation may help clarify what has been feeling most active for you recently."
                    />
                  </FadeIn>

                  <FadeIn delay={0.22}>
                    <InsightCard
                      title="Support reminder"
                      description="If your thoughts begin to feel too heavy, support resources and escalation pathways are available inside the platform."
                    />
                  </FadeIn>
                </div>
              </div>

              <FadeIn delay={0.24}>
                <TrendPreview data={trendData} />
              </FadeIn>
            </div>
          )}
        </PageContainer>
      </section>
    </main>
  );
}