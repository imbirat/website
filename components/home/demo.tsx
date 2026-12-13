"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Boxes, FileCode2, Pause, Play, RotateCcw } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { cn } from "@/lib/utils";
import {
  DEMO_FINAL,
  DEMO_FINAL_TYPE_MS,
  DEMO_PROMPT,
  DEMO_TYPE_MS,
  demoFiles,
  demoStageLabel,
  demoStageTimes,
  demoTerminalLines,
  demoTimeline,
  demoTodos,
} from "@/content/demo";
import { AgentMessage, ChatPanel, ToolRow, UserMessage, WorkGroup } from "@/components/product/conversation";
import { TerminalCard } from "@/components/product/execution";
import { MiniSite, SidePanel, TodoList, type TodoItem } from "@/components/product/panels";
import { AppWindow, Composer } from "@/components/product/shell";

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const subscribeToNothing = () => () => {};
const readsClient = () => true;
function subscribeToMotion(callback: () => void) {
  const media = window.matchMedia(MOTION_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
const readsReducedMotion = () => window.matchMedia(MOTION_QUERY).matches;
/** What a server render assumes: not yet hydrated, motion allowed. */
const serverSnapshot = () => false;

/** "auto" follows the reduced-motion setting until a button is used. */
type Intent = "auto" | "on" | "off";

/**
 * Simulated session. The server renders the finished scene, so the page is
 * complete without scripts; after hydration the scene is rewound and played
 * once it scrolls into view. Nothing here talks to an agent.
 */
export function Demo() {
  // Null until the first animation frame: the scene then shows its starting point.
  const [progress, setProgress] = useState<number | null>(null);
  const [intent, setIntent] = useState<Intent>("auto");
  const [armed, setArmed] = useState(false);
  const onClient = useSyncExternalStore(subscribeToNothing, readsClient, serverSnapshot);
  const reduceMotion = useSyncExternalStore(subscribeToMotion, readsReducedMotion, serverSnapshot);
  // Static HTML and "reduced motion" keep the finished scene; other visitors see the rewind.
  const elapsed = progress ?? (onClient && !reduceMotion ? 0 : demoTimeline.end);
  const done = elapsed >= demoTimeline.end;
  const playing = (intent === "on" || (intent === "auto" && armed)) && !reduceMotion;
  const running = playing && !done;
  const root = useRef<HTMLDivElement>(null);
  const messages = useRef<HTMLDivElement>(null);

  // Starts once the scene has scrolled into view, like a conversation the visitor asks for.
  useEffect(() => {
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setArmed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // requestAnimationFrame keeps typing smooth and pauses in a background tab.
  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      // A long frame (or a hidden tab) may not skip more than a second ahead.
      const delta = Math.min(now - last, 1000);
      last = now;
      setProgress((value) => Math.min(demoTimeline.end, (value ?? 0) + delta));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);

  // Like a real conversation, the newest message stays in view.
  useEffect(() => {
    const el = messages.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [elapsed]);

  const restart = () => {
    setProgress(0);
    setIntent(reduceMotion ? "off" : "on");
  };
  /** Used with reduced motion: each press jumps to the next stage. */
  const nextStage = () => {
    const upcoming = demoStageTimes.find((stage) => stage.at > elapsed + 1);
    setProgress(upcoming ? upcoming.at : demoTimeline.end);
  };

  const typing = elapsed < demoTimeline.sent;
  const typed = DEMO_PROMPT.slice(0, Math.floor(elapsed / DEMO_TYPE_MS));
  const planning = elapsed >= demoTimeline.sent && elapsed < demoTimeline.files[0];
  const files = demoFiles.filter((_, i) => elapsed >= demoTimeline.files[i]);
  const lines = demoTimeline.lines.filter((at) => elapsed >= at).map((_, i) => demoTerminalLines[i]);
  const finalText = DEMO_FINAL.slice(0, Math.floor(Math.max(0, elapsed - demoTimeline.final) / DEMO_FINAL_TYPE_MS));
  const seconds = Math.min(59, Math.max(0, Math.floor((elapsed - demoTimeline.term) / 1000)));
  const clock = `00:${String(seconds).padStart(2, "0")}`;
  const browserOpen = elapsed >= demoTimeline.browser;
  const pageLoaded = elapsed >= demoTimeline.page;
  const todos: TodoItem[] = [];
  demoTodos.forEach((text, i) => {
    if (elapsed < demoTimeline.todos[i]) return;
    const state: TodoItem["state"] =
      elapsed >= demoTimeline.done[i] ? "done" : elapsed >= (demoTimeline.done[i - 1] ?? 0) ? "active" : "pending";
    todos.push({ text, state });
  });
  const stageIndex = demoStageTimes.reduce((acc, stage, i) => (elapsed >= stage.at ? i : acc), -1);

  const toggleLabel = reduceMotion
    ? "Show the next step of the demo"
    : done
      ? "Play the demo again"
      : playing
        ? "Pause the demo"
        : "Play the demo";
  const toggleText = reduceMotion ? "Next step" : playing ? "Pause" : done ? "Play again" : "Play";
  const blocked = reduceMotion && done;

  return (
    <Section id="demo">
      <SectionHeading
        title="See your ideas become reality."
        description="One sentence in, a running website out. The session below plays on this page: it is an illustration, and no agent is running."
      />
      <Reveal>
        <div ref={root} className="relative" data-mock>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">Simulated session</p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={restart}
                className={buttonStyles({ variant: "secondary", size: "sm" })}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                {reduceMotion ? "Restart" : "Replay"}
              </button>
              <button
                type="button"
                  onClick={() => {
                    if (reduceMotion) nextStage();
                    else if (done) restart();
                    else setIntent(playing ? "off" : "on");
                  }}
                aria-label={toggleLabel}
                disabled={blocked}
                className={buttonStyles({ variant: "secondary", size: "sm" })}
              >
                {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
                {toggleText}
              </button>
            </div>
          </div>

          <AppWindow label="Illustration of a Flux Code session: the request, the task list, the files it creates, the dev server and the site open in the browser panel." folder="coffee-shop" className="lg:h-[640px]">
            <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
              <ChatPanel
                title="Coffee shop landing page"
                className="h-[460px] max-lg:flex-none lg:h-auto lg:flex-1"
                scroll
                bodyRef={messages}
                footer={
                  <Composer
                    typing={typing}
                    placeholder={typing ? typed : undefined}
                    contextPercent={elapsed >= demoTimeline.term ? 54 : 38}
                  />
                }
              >
                {typing ? null : <UserMessage>{DEMO_PROMPT}</UserMessage>}
                <AgentMessage>
                  {planning ? (
                    <p className="shimmer-text">{elapsed < demoTimeline.think ? "Understanding your request" : "Working on your project"}</p>
                  ) : null}
                  {files.length ? (
                    <WorkGroup summary="Setting up the project" detail={`${files.length} ${files.length === 1 ? "step" : "steps"}`}>
                      {files.map((file, i) => (
                        <ToolRow
                          key={file}
                          icon={i === demoFiles.length - 1 ? <Boxes className="h-3.5 w-3.5" /> : <FileCode2 className="h-3.5 w-3.5" />}
                          label={file}
                        />
                      ))}
                    </WorkGroup>
                  ) : null}
                  {elapsed >= demoTimeline.term ? (
                    <TerminalCard command="npm run dev" elapsed={clock} lines={lines} className="shrink-0" />
                  ) : null}
                  {finalText ? <p>{finalText}</p> : null}
                </AgentMessage>
              </ChatPanel>

              <SidePanel
                bordered={false}
                width="w-full lg:w-[300px]"
                className="h-[250px] shrink-0 border-t border-[#1c1c1c] lg:h-auto lg:border-l lg:border-t-0"
                tabs={["Todos", "Browser"]}
                active={browserOpen ? "Browser" : "Todos"}
              >
                {browserOpen ? (
                  <div className="h-full" data-crop>
                    {pageLoaded ? (
                      <div className="flex h-full animate-rise-fast flex-col">
                        <BrowserToolbar />
                        <MiniSite className="min-h-0 flex-1" />
                      </div>
                    ) : (
                      <BrowserToolbar>
                        <div className="space-y-2 p-3">
                          <span className="block h-4 w-2/3 animate-pulse rounded bg-[#151515]" />
                          <span className="block h-24 animate-pulse rounded-lg bg-[#101010]" />
                          <span className="block h-3 w-full animate-pulse rounded bg-[#101010]" />
                          <span className="block h-3 w-4/5 animate-pulse rounded bg-[#101010]" />
                        </div>
                      </BrowserToolbar>
                    )}
                  </div>
                ) : (
                  <div className="px-2 py-3">
                    <p className="px-2 pb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-muted">Todos</p>
                    {todos.length ? <TodoList items={todos} /> : <p className="px-2 py-1.5 text-xs text-muted">No tasks yet.</p>}
                  </div>
                )}
              </SidePanel>
            </div>
          </AppWindow>

          <ol className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-5" aria-label="Steps of the demonstration">
            {demoStageTimes.map((stage, i) => (
              <li key={stage.label}>
                <button
                  type="button"
                  onClick={() => {
                    setProgress(stage.at);
                    setIntent("off");
                  }}
                  aria-current={i === stageIndex ? "step" : undefined}
                  className={cn(
                    "flex h-full min-h-11 w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-xs transition-colors duration-200",
                    i === stageIndex ? "border-[#3f3f46] bg-card text-foreground" : "border-border text-secondary hover:border-[#3f3f46] hover:text-foreground",
                  )}
                >
                  <span className="font-mono text-[10.5px] text-secondary">{i + 1}</span>
                  <span>{stage.label}</span>
                </button>
              </li>
            ))}
          </ol>
          <p className="sr-only" aria-live="polite">
            {demoStageLabel(elapsed)}
          </p>
        </div>
      </Reveal>
      <p className="mt-4 text-center text-xs text-secondary">
        Front-end demonstration recreated for this page. A real Flux Code session runs on your computer.
      </p>
    </Section>
  );
}

/** Address bar of the built-in browser while a page is loading or shown. */
function BrowserToolbar({ children }: { children?: ReactNode }) {
  return (
    <div className="flex shrink-0 flex-col">
      <div className="flex h-9 shrink-0 items-center gap-1.5 border-b border-[#1c1c1c] px-2">
        <span className="ml-auto flex h-6 min-w-0 flex-1 items-center rounded-md border border-[#262626] bg-[#151515] px-2 font-mono text-[10.5px] text-secondary">
          localhost:5173
        </span>
      </div>
      {children}
    </div>
  );
}
