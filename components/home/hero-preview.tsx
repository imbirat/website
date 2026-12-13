import { FileCode2, FilePenLine } from "lucide-react";
import { ChangeCount, AgentMessage, ChatPanel, ToolRow, UserMessage, WorkGroup } from "@/components/product/conversation";
import { SidePanel, TodoList } from "@/components/product/panels";
import { AppSidebar, AppWindow, Composer } from "@/components/product/shell";
import { TerminalCard } from "@/components/product/execution";

const todos = [
  { text: "Add a blurred background to the header", state: "done" },
  { text: "Keep the logo visible while scrolling", state: "done" },
  { text: "Check the layout on a narrow viewport", state: "active" },
  { text: "Run the production build", state: "pending" },
] as const;

/** The hero picture: the application window with a conversation in progress. */
export function HeroPreview() {
  return (
    <AppWindow
      label="The Flux Code window: recent conversations on the left, a chat where the agent makes the header sticky and starts the dev server, and its task list on the right."
      className="h-[560px] sm:h-[600px]"
    >
      <div className="flex min-h-0 flex-1">
        <AppSidebar className="hidden sm:flex" />
        <ChatPanel title="Fix mobile navigation" footer={<Composer />}>
          <UserMessage>Make the header sticky on mobile, then start the dev server.</UserMessage>
          <AgentMessage>
            <WorkGroup summary="Updated the header" detail="2 steps · 12s">
              <ToolRow
                icon={<FileCode2 className="h-3.5 w-3.5" />}
                label="Read src/components/Header.tsx"
                meta="48 lines"
              />
              <ToolRow
                icon={<FilePenLine className="h-3.5 w-3.5" />}
                label="Edited src/components/Header.tsx"
                meta={<ChangeCount additions={6} deletions={3} />}
              />
            </WorkGroup>
            <TerminalCard
              command="npm run dev"
              lines={[
                { text: "> coffee-shop@0.4.2 dev", tone: "dim" },
                { text: "VITE  ready in 412 ms", tone: "default" },
                { text: "Local:   http://localhost:5173/", tone: "bright" },
              ]}
            />
            <p className="hidden md:block">
              Done. The header now stays fixed with a blurred background while the page scrolls, and the dev server is
              running.
            </p>
          </AgentMessage>
        </ChatPanel>
        <SidePanel className="hidden lg:flex" tabs={["Todos", "Browser", "Changes"]} active="Todos">
          <div className="px-2 py-3">
            <p className="px-2 pb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-muted">2 of 4 complete</p>
            <TodoList items={todos} />
          </div>
        </SidePanel>
      </div>
    </AppWindow>
  );
}
