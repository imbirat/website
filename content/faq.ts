/**
 * Frequently asked questions. The answers describe behaviour stated in the
 * website brief and on this site. Two answers (custom models, updates) rely on
 * how the released app behaves and are listed in DECISIONS.md for review.
 */

export type FaqEntry = { question: string; answer: string };

export const faqItems: ReadonlyArray<FaqEntry> = [
  {
    question: "What is Flux Code?",
    answer:
      "Flux Code is an AI coding agent for Windows. It runs on your desktop and works directly in your project folders: it reads, creates and edits files, runs terminal commands and previews local sites, with the AI provider you choose.",
  },
  {
    question: "Is Flux Code free?",
    // Required wording for the pricing answer; do not rephrase.
    answer: "Pricing will be announced at launch. You pay your AI provider directly for model usage.",
  },
  {
    question: "Which operating systems are supported?",
    answer:
      "Flux Code is built for 64-bit Windows 10 and Windows 11. Other operating systems are not supported at this time.",
  },
  {
    question: "Which AI providers are supported?",
    answer:
      "Flux Code connects to Groq, Google Gemini, Anthropic, OpenAI, OpenRouter and Nvidia, and has a Custom option for other providers. The providers and models offered can change over time, so the list in the app's settings is always the current one.",
  },
  {
    question: "Do I need my own API key?",
    answer:
      "Yes. You add API keys from the AI providers you want to use and choose the models there. Flux Code has no accounts of its own and does not include model usage: your provider bills you directly.",
  },
  {
    question: "Where are my conversations stored?",
    answer:
      "Conversations are stored locally on your computer. Flux Code does not keep a copy on its own servers: when you send a message, its content goes directly to the AI provider you selected, and that provider handles it under its own privacy policy.",
  },
  {
    question: "Does Flux Code access my files?",
    answer:
      "Yes, inside the project folder you open. Flux Code reads, creates and edits files there while it works on a task. With Ask for permissions you review file changes and commands before they are applied; with Full access the agent works without prompts, so open only projects you trust.",
  },
  {
    question: "Can Flux Code run terminal commands?",
    answer:
      "Yes. Flux Code has a built-in terminal: it runs commands, installs dependencies, executes scripts and starts development servers, and you see each command with its live output. With Ask for permissions you approve a command once or for the whole chat; with Full access commands run without prompts.",
  },
  {
    question: "Can I use custom AI models?",
    answer:
      "Yes. You decide which of your provider's models appear in the composer, and the Custom provider option lets you add models beyond the built-in list. What you can use depends on your provider and API key.",
  },
  {
    question: "How do automatic updates work?",
    answer:
      "Flux Code checks the project's GitHub Releases page for a newer version and offers it from the app. You can also download the latest installer from the Download page, and every release is listed with its notes on the Changelog.",
  },
];
