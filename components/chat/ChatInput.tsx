"use client";

import { useState } from "react";
import { SendHorizonal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type ChatInputProps = {
  onSend: (message: string) => void;
};

export default function ChatInput({ onSend }: ChatInputProps) {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!message.trim()) return;
    onSend(message.trim());
    setMessage("");
  };

  return (
    <div className="rounded-[1.75rem] border border-border/70 bg-white/90 p-4 soft-shadow">
      <div className="flex flex-col gap-4">
        <Textarea
          placeholder="Share what’s on your mind. You can take your time."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="min-h-[100px] resize-none rounded-2xl border-border/70 bg-muted/30 text-sm leading-7 focus-visible:ring-primary"
        />

        <div className="flex items-center justify-between gap-4">
          <p className="text-xs leading-6 text-muted-foreground">
            MindGuard AI offers supportive guidance and may surface safety resources if needed.
          </p>

          <Button onClick={handleSend} className="rounded-full px-5">
            <SendHorizonal className="mr-2 h-4 w-4" />
            Send
          </Button>
        </div>
      </div>
    </div>
  );
}