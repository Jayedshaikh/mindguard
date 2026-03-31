import EmotionBadge from "./EmotionBadge";

type ChatBubbleProps = {
  role: "user" | "assistant";
  content: string;
  emotion: string;
  timestamp: string;
};

export default function ChatBubble({
  role,
  content,
  emotion,
  timestamp,
}: ChatBubbleProps) {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-2xl ${isUser ? "items-end" : "items-start"} flex flex-col gap-2`}>
        {!isUser && <EmotionBadge emotion={emotion} />}

        <div
          className={`rounded-[1.75rem] px-5 py-4 text-sm leading-7 shadow-sm ${
            isUser
              ? "rounded-br-md bg-primary text-primary-foreground"
              : "rounded-bl-md border border-border/70 bg-white text-foreground"
          }`}
        >
          {content}
        </div>

        <span className="px-2 text-xs text-muted-foreground">{timestamp}</span>
      </div>
    </div>
  );
}