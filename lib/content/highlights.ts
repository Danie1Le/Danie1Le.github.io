export type Art = "pages" | "signal" | "render" | "fitness";

type Percent = number;

export interface Metric { value: Percent; unit: string; label: string }
export interface Highlight { where: string; art: Art; metrics: Metric[] }

export const highlights: Highlight[] = [
  {
    where: "Framatome", art: "pages",
    metrics: [
      { value: 95, unit: "%", label: "accuracy flagging compliance errors in engineering documents, including scanned and rotated pages" },
      { value: 86, unit: "%", label: "pytest coverage on check logic, tested on a 1K-document JSON suite" },
      { value: 60, unit: "%", label: "less deployment setup time, 10 to 4 minutes, with automated Docker releases" },
      { value: 75, unit: "%", label: "less time to find active compliance checks, 2 minutes to 30 seconds, in the review UI" },
    ],
  },
  {
    where: "EEG research", art: "signal",
    metrics: [
      { value: 85, unit: "%", label: "accuracy on unseen sessions telling whether a driver is focusing on sound or sight" },
      { value: 91, unit: "%", label: "faster per-frame predictions, 55 to 4.8 ms, by calling the Keras model directly" },
    ],
  },
  {
    where: "ResVR", art: "render",
    metrics: [
      { value: 62, unit: "%", label: "less time to render AI avatar videos" },
      { value: 95, unit: "%", label: "video completion rate, up from about 85%, with rate-limit handling and retries" },
    ],
  },
  {
    where: "Cognitive ABM", art: "fitness",
    metrics: [
      { value: 30, unit: "%", label: "higher agent fitness from extending a team genetic algorithm" },
      { value: 12, unit: "%", label: "more reward discovery from the same work" },
    ],
  },
];
