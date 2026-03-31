import Navbar from "@/components/layout/Navbar";
import PageContainer from "@/components/layout/PageContainer";
import ChatWindow from "@/components/chat/ChatWindow";
import SupportPanel from "@/components/chat/SupportPanel";
import PageHero from "@/components/common/PageHero";
import FadeIn from "@/components/animations/FadeIn";

export default function ChatPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="py-14 md:py-20">
        <PageContainer>
          <PageHero
            badge="Conversational support"
            title="Talk in your own words, at your own pace"
            description="The AI companion is designed to listen gently, respond clearly, and help guide the next step with emotional sensitivity and ethical restraint."
          />

          <div className="grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
            <FadeIn delay={0.08}>
              <ChatWindow />
            </FadeIn>
            <FadeIn delay={0.14}>
              <SupportPanel />
            </FadeIn>
          </div>
        </PageContainer>
      </section>
    </main>
  );
}