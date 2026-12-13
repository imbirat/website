/**
 * Illustrative content for the product mockups.
 *
 * Everything here is UI copy drawn with HTML, not a screenshot: edit freely to
 * keep the previews in step with the application.
 */

export const demoProject = {
  name: "coffee-shop",
  path: "C:\\Projects\\coffee-shop",
};

export const recentThreads: ReadonlyArray<{ label: string; items: string[] }> = [
  { label: "Today", items: ["Fix mobile navigation", "Wire up cart badge"] },
  { label: "Yesterday", items: ["Write README", "Add env validation"] },
  { label: "Previous 7 days", items: ["Set up database schema", "Clean up ESLint config"] },
];

/** Model ids shown in the model picker. One illustrative list per provider. */
export const modelCatalog: ReadonlyArray<{ provider: string; models: string[]; connected: boolean }> = [
  { provider: "Anthropic", connected: true, models: ["claude-sonnet-4-5", "claude-opus-4-1", "claude-haiku-4-5"] },
  { provider: "OpenAI", connected: true, models: ["gpt-5", "gpt-5-mini", "o3"] },
  { provider: "Google Gemini", connected: true, models: ["gemini-2.5-pro", "gemini-2.5-flash"] },
  { provider: "Groq", connected: false, models: ["llama-3.3-70b-versatile", "gemma2-9b-it"] },
  { provider: "OpenRouter", connected: false, models: ["anthropic/claude-sonnet-4.5", "openai/gpt-5"] },
  { provider: "Nvidia", connected: false, models: ["nvidia/llama-3.1-nemotron-70b-instruct", "meta/llama-3.1-70b-instruct"] },
];

export const defaultModel = "claude-sonnet-4-5";

export const permissionModes = ["Ask for permissions", "Full access"] as const;
