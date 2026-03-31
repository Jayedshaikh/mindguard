export const moodOptions = [
  { emoji: "😊", label: "Happy", value: "happy", score: 8 },
  { emoji: "😌", label: "Calm", value: "calm", score: 7 },
  { emoji: "😐", label: "Neutral", value: "neutral", score: 5 },
  { emoji: "😔", label: "Sad", value: "sad", score: 3 },
  { emoji: "😰", label: "Anxious", value: "anxious", score: 4 },
];

export const weeklyMoodData = [
  { day: "Mon", score: 5 },
  { day: "Tue", score: 6 },
  { day: "Wed", score: 4 },
  { day: "Thu", score: 5 },
  { day: "Fri", score: 6 },
  { day: "Sat", score: 7 },
  { day: "Sun", score: 6 },
];

export function getWellnessLabel(score: number) {
  if (score >= 75) {
    return {
      label: "Emotionally stable",
      description:
        "Your recent activity suggests a relatively stable emotional pattern with room for continued healthy support.",
    };
  }
  if (score >= 50) {
    return {
      label: "Needs gentle support",
      description:
        "You may benefit from more frequent emotional check-ins, journaling, and calm support tools.",
    };
  }
  if (score >= 25) {
    return {
      label: "Support recommended",
      description:
        "Your current pattern suggests elevated emotional strain. A more attentive support flow may be helpful.",
    };
  }
  return {
    label: "Sensitive support state",
    description:
      "Your current pattern suggests significant emotional pressure. Please use the support resources available here.",
    };
  }
