import Navbar from "@/components/layout/Navbar";
import PageContainer from "@/components/layout/PageContainer";
import JournalEditor from "@/components/journal/JournalEditor";
import PageHero from "@/components/common/PageHero";
import FadeIn from "@/components/animations/FadeIn";

export default function JournalPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="py-14 md:py-20">
        <PageContainer>
          <PageHero
            badge="Journal and reflection"
            title="A private space to put thoughts into words"
            description="Journaling can help make emotional patterns easier to notice. The platform interprets reflections gently and offers supportive insights without harsh conclusions."
          />

          <FadeIn delay={0.08}>
            <JournalEditor />
          </FadeIn>
        </PageContainer>
      </section>
    </main>
  );
}