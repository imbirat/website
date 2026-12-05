export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "Is Flux Code free?",
    answer:
      "Yes. The beta is free to download and the code is open source under the MIT license. You pay your AI provider directly for usage.",
  },
  {
    question: "Which systems does it run on?",
    answer: "Windows 10 and 11 (64-bit) for now.",
  },
  {
    question: "Where is my data stored?",
    answer:
      "Only on your computer. Chats and settings are stored locally, and API keys are kept in the system credential vault.",
  },
  {
    question: "Is my code sent anywhere?",
    answer:
      "Only to the AI provider you selected, when the agent needs it to answer. Flux Code has no servers that receive your chats or files.",
  },
  {
    question: "Which providers and models work?",
    answer:
      "Groq, Google Gemini, Anthropic, OpenAI, OpenRouter, Nvidia, and any OpenAI-compatible service through Custom. You choose which models appear in the model picker.",
  },
  {
    question: "Can the AI change or delete my files?",
    answer:
      "In Ask mode it asks before every change or command. Full access removes those prompts, so keep backups.",
  },
  {
    question: "How do updates work?",
    answer:
      "Flux Code checks GitHub for new versions and can update itself. You can turn automatic updates off in Settings, About.",
  },
];

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
