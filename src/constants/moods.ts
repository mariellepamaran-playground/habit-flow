export const MOODS = [
  { emoji: "😊", label: "Great", theme: "great" },
  { emoji: "🙂", label: "Good", theme: "good" },
  { emoji: "😐", label: "Okay", theme: "okay" },
  { emoji: "🙁", label: "Low", theme: "low" },
  { emoji: "☹️", label: "Rough", theme: "rough" },
] as const;

export type MoodTheme = (typeof MOODS)[number]["theme"];

export const getMoodByTheme = (theme: MoodTheme) =>
  MOODS.find((mood) => mood.theme === theme);
