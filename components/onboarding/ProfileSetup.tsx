"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { registerUser } from "@/lib/auth";

const avatars = ["🦋", "🌟", "🌈", "🎭", "🌻", "🐬", "🦉", "🌙", "🔥", "💎"];

type ProfileSetupProps = {
  onBack: () => void;
};

export default function ProfileSetup({ onBack }: ProfileSetupProps) {
  const router = useRouter();

  const [selectedAvatar, setSelectedAvatar] = useState("🦋");
  const [displayName, setDisplayName] = useState("");
  const [ageGroup, setAgeGroup] = useState("18-24");
  const [language, setLanguage] = useState("en");
  const [emergencyContact, setEmergencyContact] = useState("");
  const [password, setPassword] = useState("123456");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleContinue = async () => {
    try {
      setLoading(true);
      setError("");

      const finalDisplayName = displayName.trim() || `anonymous_${Date.now()}`;

      await registerUser({
        displayName: finalDisplayName,
        avatar: selectedAvatar,
        ageGroup,
        gender: "prefer_not_to_say",
        password,
      });

      router.push("/assessment");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Something went wrong while creating your profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-[2rem] border border-border/70 bg-white/85 p-8 soft-shadow md:p-10">
      <div className="mb-6 inline-flex rounded-full bg-accent px-4 py-2 text-sm text-accent-foreground">
        Anonymous profile setup
      </div>

      <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
        Create your safe space
      </h2>

      <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
        You can use an anonymous name and choose only the information you’re comfortable
        sharing. This helps personalize the experience while keeping it respectful and private.
      </p>

      <div className="mt-8 space-y-8">
        <div>
          <label className="mb-3 block text-sm font-medium text-foreground">
            Choose an avatar
          </label>
          <div className="grid grid-cols-5 gap-3 sm:grid-cols-10">
            {avatars.map((avatar) => (
              <button
                key={avatar}
                type="button"
                onClick={() => setSelectedAvatar(avatar)}
                className={`flex h-12 w-12 items-center justify-center rounded-2xl border text-xl transition ${
                  selectedAvatar === avatar
                    ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                    : "border-border bg-white hover:bg-muted/40"
                }`}
              >
                {avatar}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium">Display name</label>
            <Input
              placeholder="Anonymous Butterfly"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="h-12 rounded-2xl"
            />
            <p className="text-xs text-muted-foreground">
              You do not need to use your real name.
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Age group</label>
            <select
              value={ageGroup}
              onChange={(e) => setAgeGroup(e.target.value)}
              className="h-12 w-full rounded-2xl border border-input bg-white px-4 text-sm outline-none"
            >
              <option value="under18">Under 18</option>
              <option value="18-24">18-24</option>
              <option value="25-34">25-34</option>
              <option value="35-44">35-44</option>
              <option value="45+">45+</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Preferred language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="h-12 w-full rounded-2xl border border-input bg-white px-4 text-sm outline-none"
            >
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="mr">Marathi</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Emergency contact <span className="text-muted-foreground">(optional)</span>
            </label>
            <Input
              placeholder="Optional phone number"
              value={emergencyContact}
              onChange={(e) => setEmergencyContact(e.target.value)}
              className="h-12 rounded-2xl"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-medium">Create a simple password</label>
            <Input
              type="password"
              placeholder="Minimum 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 rounded-2xl"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-border/70 bg-muted/40 p-5">
          <p className="text-sm leading-7 text-muted-foreground">
            <span className="font-medium text-foreground">Your current profile preview:</span>{" "}
            {selectedAvatar} {displayName || "Anonymous Butterfly"} • {ageGroup} •{" "}
            {language === "en" ? "English" : language === "hi" ? "Hindi" : "Marathi"}
          </p>
        </div>

        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        )}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="rounded-full px-6">
          Back
        </Button>
        <Button
          className="rounded-full px-6"
          onClick={handleContinue}
          disabled={loading}
        >
          {loading ? "Creating profile..." : "Continue to Assessment"}
        </Button>
      </div>
    </div>
  );
}