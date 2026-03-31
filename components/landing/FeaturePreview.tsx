import PageContainer from "../layout/PageContainer";
import SectionTitle from "../common/SectionTitle";
import { FEATURE_PREVIEW } from "@/lib/constants";

export default function FeaturePreview() {
  return (
    <section id="features" className="py-20">
      <PageContainer>
        <SectionTitle
          eyebrow="Core experience"
          title="A thoughtful support journey, designed for emotional clarity and responsible interaction."
          description="Each part of the platform is designed to reduce friction, build comfort, and guide users through self-reflection and support in a calm, respectful way."
          align="center"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {FEATURE_PREVIEW.map((feature, index) => (
            <div
              key={feature.title}
              className="group rounded-3xl border border-border/70 bg-white/85 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-secondary/15 text-sm font-semibold text-primary">
                0{index + 1}
              </div>
              <h3 className="mb-3 text-lg font-semibold tracking-tight">{feature.title}</h3>
              <p className="text-sm leading-7 text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}