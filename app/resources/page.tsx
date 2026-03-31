import Navbar from "@/components/layout/Navbar";
import PageContainer from "@/components/layout/PageContainer";
import BreathingExercise from "@/components/resources/BreathingExercise";
import GroundingCard from "@/components/resources/GroundingCard";
import HelplineCard from "@/components/resources/HelplineCard";
import SupportOptions from "@/components/resources/SupportOptions";
import PageHero from "@/components/common/PageHero";
import FadeIn from "@/components/animations/FadeIn";

export default function ResourcesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="py-14 md:py-20">
        <PageContainer>
          <PageHero
            badge="Support and resources"
            title="Calm support should always feel within reach"
            description="This space brings together guided calming tools, grounding techniques, and immediate support pathways in a way that feels clear, gentle, and easy to access."
          />

          <div className="grid gap-8 xl:grid-cols-[1fr_1fr]">
            <FadeIn delay={0.08}>
              <BreathingExercise />
            </FadeIn>
            <FadeIn delay={0.12}>
              <GroundingCard />
            </FadeIn>
          </div>

          <div className="mt-8 grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
            <FadeIn delay={0.16}>
              <SupportOptions />
            </FadeIn>
            <FadeIn delay={0.2}>
              <HelplineCard />
            </FadeIn>
          </div>
        </PageContainer>
      </section>
    </main>
  );
}