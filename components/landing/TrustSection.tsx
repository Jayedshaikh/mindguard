import { LockKeyhole, ShieldCheck, Eye, Heart } from "lucide-react";
import PageContainer from "../layout/PageContainer";
import SectionTitle from "../common/SectionTitle";
import { TRUST_POINTS } from "@/lib/constants";

const icons = [LockKeyhole, ShieldCheck, Eye, Heart];

export default function TrustSection() {
  return (
    <section id="privacy" className="py-20">
      <PageContainer>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionTitle
            eyebrow="Built for trust"
            title="Mental wellness technology should feel safe before it feels smart."
            description="MindGuard AI is designed around consent, transparency, emotional sensitivity, and a non-judgmental interaction model that gives users clarity and control."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {TRUST_POINTS.map((item, index) => {
              const Icon = icons[index];
              return (
                <div
                  key={item}
                  className="rounded-3xl border border-border/70 bg-white/85 p-6 soft-shadow"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-sm leading-7 text-foreground">{item}</p>
                </div>
              );
            })}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}