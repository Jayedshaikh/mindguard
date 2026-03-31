import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import TrustSection from "@/components/landing/TrustSection";
import FeaturePreview from "@/components/landing/FeaturePreview";
import EthicsSection from "@/components/landing/EthicsSection";
import PageContainer from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <TrustSection />
      <FeaturePreview />
      <EthicsSection />

      <section id="support" className="pb-24 pt-8">
        <PageContainer>
          <div className="rounded-[2rem] border border-border/70 bg-gradient-to-r from-primary/10 via-white to-secondary/10 p-8 text-center soft-shadow md:p-14">
            <span className="rounded-full bg-white px-4 py-2 text-xs font-medium text-primary">
              Support starts with a safe first step
            </span>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight md:text-5xl">
              Begin with reflection. Continue with support.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
              Start an anonymous emotional check-in, explore guided support, and experience a frontend
              designed to feel calm, respectful, and deeply human-centered.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link href="/onboarding">
                <Button size="lg" className="rounded-full px-7">
                  Start Onboarding
                </Button>
              </Link>
              <Link href="/resources">
                <Button size="lg" variant="outline" className="rounded-full px-7">
                  View Support Resources
                </Button>
              </Link>
            </div>
          </div>

          <div className="mt-8 rounded-[2rem] border border-border/70 bg-white/80 p-6 text-center soft-shadow">
            <p className="text-sm leading-7 text-muted-foreground">
              <span className="font-medium text-foreground">Important:</span> MindGuard AI is built
              for emotional support, self-reflection, and risk-aware guidance. It is not a replacement
              for licensed medical or mental health care. In situations involving immediate risk or
              serious distress, human and emergency support should be prioritized.
            </p>
          </div>
        </PageContainer>
      </section>
    </main>
  );
}