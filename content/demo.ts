/**
 * The simulated session shown in the homepage demo. Nothing here talks to an
 * agent: every event is a timestamp on this timeline.
 */

export const DEMO_PROMPT = "Build me a modern landing page for a coffee shop.";

/** Milliseconds per character while the request and the summary are typed. */
export const DEMO_TYPE_MS = 28;
export const DEMO_FINAL_TYPE_MS = 22;
export const DEMO_FINAL = "Your coffee shop site is running. I opened it in the browser panel so you can take a look.";

const timeline = {
  /** The request has been typed and sent. */
  sent: DEMO_PROMPT.length * DEMO_TYPE_MS,
  think: 2700,
  /** Each task appears in the list. */
  todos: [2700, 3000, 3300, 3600],
  /** Each task is finished. */
  done: [4000, 5200, 6200, 7400],
  /** Each file the agent creates. */
  files: [4100, 4500, 4900, 5300],
  /** The dev server command appears. */
  term: 5700,
  lines: [6000, 6300],
  /** The browser panel takes over. */
  browser: 6800,
  /** The page has loaded. */
  page: 7500,
  /** The summary starts typing. */
  final: 7900,
};

export const demoTimeline = { ...timeline, end: timeline.final + DEMO_FINAL.length * DEMO_FINAL_TYPE_MS + 500 };

/** Terminal output, printed at each time in `demoTimeline.lines`. */
export const demoTerminalLines = [
  { text: "VITE  ready in 412 ms", tone: "default" },
  { text: "Local:   http://localhost:5173/", tone: "bright" },
] as const;

export const demoStageTimes: ReadonlyArray<{ label: string; at: number }> = [
  { label: "Understands request", at: demoTimeline.sent },
  { label: "Creates task list", at: demoTimeline.think },
  { label: "Creates project files", at: demoTimeline.files[0] },
  { label: "Runs dev server", at: demoTimeline.term },
  { label: "Opens browser preview", at: demoTimeline.browser },
];

export const demoTodos = ["Set up the project", "Create the landing page", "Run the dev server", "Open the site in the browser"];

export const demoFiles = [
  "Created package.json",
  "Created src/App.tsx",
  "Created src/styles.css",
  "Installed dependencies",
];

/** Screen-reader description of the moment the demo has reached. */
export function demoStageLabel(elapsed: number): string {
  let index = -1;
  for (let i = 0; i < demoStageTimes.length; i += 1) {
    if (elapsed >= demoStageTimes[i].at) index = i;
  }
  if (elapsed >= demoTimeline.end) return "Demo finished.";
  if (index < 0) return "Demo idle.";
  return `Step ${index + 1} of ${demoStageTimes.length}: ${demoStageTimes[index].label.toLowerCase()}.`;
}
