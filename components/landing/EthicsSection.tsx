import { AlertCircle, Brain, Scale, Shield } from "lucide-react";
import PageContainer from "../layout/PageContainer";
import SectionTitle from "../common/SectionTitle";

export default function EthicsSection() {
  return (
    <section id="ethics" className="py-20">
      <PageContainer>
        <div className="rounded-[2rem] border border-border/70 bg-white/80 p-8 soft-shadow md:p-12">
          <SectionTitle
            eyebrow="Ethical AI"
            title="The platform is built to assist responsibly, not to overreach."
            description="MindGuard AI is designed to support reflection and early guidance. It does not replace licensed professionals, and it communicates boundaries clearly while helping users access appropriate support."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-3xl bg-muted/50 p-5">
              <Brain className="mb-4 h-6 w-6 text-primary" />
              <h3 className="mb-2 font-semibold">Responsible intelligence</h3>
              <p className="text-sm leading-6 text-muted-foreground">
                AI is used for guidance, reflection, and support — not diagnosis.
              </p>
            </div>

            <div className="rounded-3xl bg-muted/50 p-5">
              <Scale className="mb-4 h-6 w-6 text-primary" />
              <h3 className="mb-2 font-semibold">Clear boundaries</h3>
              <p className="text-sm leading-6 text-muted-foreground">
                Sensitive outcomes are presented carefully, with context and non-alarming language.
              </p>
            </div>

            <div className="rounded-3xl bg-muted/50 p-5">
              <Shield className="mb-4 h-6 w-6 text-primary" />
              <h3 className="mb-2 font-semibold">User control</h3>
              <p className="text-sm leading-6 text-muted-foreground">
                Privacy, consent, and data handling are surfaced transparently in the interface.
              </p>
            </div>

            <div className="rounded-3xl bg-muted/50 p-5">
              <AlertCircle className="mb-4 h-6 w-6 text-primary" />
              <h3 className="mb-2 font-semibold">Crisis awareness</h3>
              <p className="text-sm leading-6 text-muted-foreground">
                High-risk language triggers support pathways designed to guide users toward help safely.
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}