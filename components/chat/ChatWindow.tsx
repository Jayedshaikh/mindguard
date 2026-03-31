"use client";

import { useEffect, useRef, useState } from "react";
import ChatBubble from "./ChatBubble";
import ChatInput from "./ChatInput";
import CrisisSupportCard from "./CrisisSupportCard";
import { quickPrompts } from "@/lib/chat-data";
import api from "@/lib/api";

type Message = {
  id: number | string;
  role: "user" | "assistant";
  content: string;
  emotion: string;
  timestamp: string;
};

function safeFormatTime(dateString?: string) {
  if (!dateString) return "09:00 AM";

  const date = new Date(dateString);
  const hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const suffix = hours >= 12 ? "PM" : "AM";
  const formattedHour = ((hours + 11) % 12 + 1).toString().padStart(2, "0");

  return `${formattedHour}:${minutes} ${suffix}`;
}

export default function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content:
        "Hi. I'm here with you. You can share whatever feels important right now, and we can take it one step at a time.",
      emotion: "neutral",
      timestamp: "09:00 AM",
    },
  ]);

  const [showCrisis, setShowCrisis] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const handleSend = async (message: string) => {
    try {
      const response = await api.post("/chat/send", {
        message,
        sessionId,
      });

      const payload = response.data.data;

      const userMsg: Message = {
        id: payload.userMessage.id,
        role: "user",
        content: payload.userMessage.content,
        emotion: payload.analysis.dominantEmotion || "neutral",
        timestamp: safeFormatTime(payload.userMessage.timestamp),
      };

      const aiMsg: Message = {
        id: payload.aiResponse.id,
        role: "assistant",
        content: payload.aiResponse.content,
        emotion: payload.analysis.dominantEmotion || "neutral",
        timestamp: safeFormatTime(payload.aiResponse.timestamp),
      };

      setMessages((prev) => [...prev, userMsg, aiMsg]);
      setSessionId(payload.sessionId);
      setShowCrisis(payload.analysis.crisis?.requiresIntervention || false);
    } catch (error) {
      console.error("Chat send error:", error);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          role: "assistant",
          content:
            "I’m sorry — I couldn’t process that just now. Please try again in a moment.",
          emotion: "neutral",
          timestamp: "09:00 AM",
        },
      ]);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="rounded-[2rem] border border-border/70 bg-white/85 p-6 soft-shadow md:p-7">
      <div className="mb-6 flex flex-col gap-4">
        <div className="inline-flex w-fit rounded-full bg-accent px-4 py-2 text-sm text-accent-foreground">
          AI conversational support
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            A space to express what you’re carrying
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">
            The conversation experience is designed to feel calm, legible, and non-judgmental.
            It responds gently, reflects emotional context, and helps surface the right level of support.
          </p>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap gap-3">
        {quickPrompts.map((prompt) => (
          <button
            key={prompt}
            onClick={() => handleSend(prompt)}
            className="rounded-full border border-border bg-white px-4 py-2 text-sm text-muted-foreground transition hover:bg-muted/40 hover:text-foreground"
          >
            {prompt}
          </button>
        ))}
      </div>

      <div className="rounded-[1.75rem] bg-muted/20 p-4 md:p-6">
        <div className="h-[380px] overflow-y-auto pr-2 md:h-[420px] xl:h-[500px]">
          <div className="space-y-5">
            {messages.map((message) => (
              <ChatBubble
                key={message.id}
                role={message.role}
                content={message.content}
                emotion={message.emotion}
                timestamp={message.timestamp}
              />
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      {showCrisis && (
        <div className="mt-6">
          <CrisisSupportCard />
        </div>
      )}

      <div className="mt-6">
        <ChatInput onSend={handleSend} />
      </div>
    </div>
  );
}