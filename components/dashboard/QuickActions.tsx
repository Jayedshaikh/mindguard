import Link from "next/link";
import { Bot, BookOpenText, ChartColumn, LifeBuoy } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";

const actions = [
  {
    title: "Talk to MindGuard AI",
    description: "Open a calm, supportive conversation with the AI companion.",
    icon: Bot,
    href: "/chat",
  },
  {
    title: "Write a journal entry",
    description: "Reflect on your day and receive gentle emotional insights.",
    icon: BookOpenText,
    href: "/journal",
  },
  {
    title: "Review dashboard insights",
    description: "Revisit your current emotional summary and recent trend preview.",
    icon: ChartColumn,
    href: "/dashboard",
  },
  {
    title: "Open support resources",
    description: "Access grounding tools, helplines, and guided next steps.",
    icon: LifeBuoy,
    href: "/resources",
  },
];

export default function QuickActions() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {actions.map((action, index) => {
        const Icon = action.icon;

        return (
          <FadeIn key={action.title} delay={0.05 * index}>
            <Link
              href={action.href}
              className="group block rounded-3xl border border-border/70 bg-white/85 p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition group-hover:scale-105">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold tracking-tight">{action.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                {action.description}
              </p>
            </Link>
          </FadeIn>
        );
      })}
    </div>
  );
}