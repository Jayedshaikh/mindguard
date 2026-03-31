"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import PageContainer from "@/components/layout/PageContainer";
import WelcomeCard from "@/components/onboarding/WelcomeCard";
import ConsentCard from "@/components/onboarding/ConsentCard";
import ProfileSetup from "@/components/onboarding/ProfileSetup";
import FadeIn from "@/components/animations/FadeIn";

export default function OnboardingPage() {
  const [step, setStep] = useState(1);

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="py-14 md:py-20">
        <PageContainer>
          <div className="mb-10 flex flex-col gap-4">
            <FadeIn>
              <div className="flex items-center gap-3">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className={`h-2 flex-1 rounded-full transition ${
                      step >= item ? "bg-primary" : "bg-muted"
                    }`}
                  />
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.05}>
              <p className="text-sm text-muted-foreground">
                Step {step} of 3 • Take your time. You are in control of this experience.
              </p>
            </FadeIn>
          </div>

          <FadeIn delay={0.08}>
            {step === 1 && <WelcomeCard onNext={() => setStep(2)} />}
            {step === 2 && (
              <ConsentCard
                onBack={() => setStep(1)}
                onNext={() => setStep(3)}
              />
            )}
            {step === 3 && <ProfileSetup onBack={() => setStep(2)} />}
          </FadeIn>
        </PageContainer>
      </section>
    </main>
  );
}