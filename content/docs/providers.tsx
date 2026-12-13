import type { DocGuide } from "@/lib/docs";
import Link from "next/link";
import { Callout, Label, Steps } from "@/components/docs/kit";

/**
 * Providers guide. Control names follow the product previews shown on this
 * site; see DECISIONS.md for the list to verify against the released app.
 */
export const providersGuide: DocGuide = {
  slug: "providers",
  title: "Providers",
  description: "Add your own API keys, connect the providers you use and choose the models that appear in the composer.",
  sections: [
    {
      id: "adding-an-api-key",
      title: "Adding an API key",
      body: (
        <>
          <p>
            An API key is what lets Flux Code talk to a provider on your behalf. You create it on the provider&apos;s website, and that
            provider bills you for the model usage. Flux Code has no accounts of its own and does not include model usage.
          </p>
          <Steps
            steps={[
              {
                title: "Create a key at your provider",
                body: <>Sign in to the provider and create an API key in its developer console. Copy the key: many providers show it in full only once.</>,
              },
              {
                title: "Open the provider settings",
                body: (
                  <>
                    Open <Label>Settings</Label> in Flux Code and choose <Label>Providers</Label>. You can also type <code>/settings</code> in
                    the composer.
                  </>
                ),
              },
              {
                title: "Add the key",
                body: (
                  <>
                    Choose <Label>Add API key</Label> next to the provider, paste the key and confirm.
                  </>
                ),
              },
              {
                title: "Manage it later",
                body: (
                  <>
                    A connected provider shows its key masked, with <Label>Manage</Label> next to it. Use it to replace or remove the key.
                  </>
                ),
              },
            ]}
          />
          <p>
            Flux Code keeps API keys in the secure credential store of your operating system. They stay on your computer and are used to sign
            the requests to the provider they belong to.
          </p>
          <Callout kind="caution" title="Keep your key to yourself">
            Treat an API key like a password. Paste it only into the provider settings of Flux Code and into the provider&apos;s own website,
            never into a chat message, a file in your project or a repository.
          </Callout>
        </>
      ),
    },
    {
      id: "connecting-providers",
      title: "Connecting providers",
      body: (
        <>
          <p>
            Flux Code connects to Anthropic, OpenAI, Google Gemini, Groq, OpenRouter and Nvidia out of the box. One provider is enough to
            start. Connect several if you want a second provider as a fallback, or to compare models on the same task.
          </p>
          <p>
            The list under <Label>Settings</Label> and <Label>Providers</Label> shows every provider with its state. A provider you have not
            connected waits with <Label>Add API key</Label>; a connected one shows its key masked. The models a provider offers can change
            over time, so the list in the app is always the current one.
          </p>
          <Steps
            steps={[
              { title: "Create a second key", body: <>At the second provider, create an API key as before.</> },
              { title: "Add it in Flux Code", body: <>Choose Add API key next to that provider and paste the key.</> },
              {
                title: "Select its models",
                body: (
                  <>
                    Decide which of its models appear in the composer.{" "}
                    <Link href="/docs/providers#selecting-models">Selecting models</Link> shows how.
                  </>
                ),
              },
            ]}
          />
          <p>
            Connecting or removing a provider does not touch your projects or conversations. They stay on your computer, whatever provider you
            use.
          </p>
          <p>
            For a service that is not in the list, use the Custom provider.{" "}
            <Link href="/docs/providers#custom-provider-setup">Custom provider setup</Link> explains how.
          </p>
          <Callout kind="note" title="About provider names">
            Provider names are trademarks of their respective owners. Which models you may use depends on your account with each provider.
          </Callout>
        </>
      ),
    },
    {
      id: "selecting-models",
      title: "Selecting models",
      body: (
        <>
          <p>
            Adding a key does not choose a model for you. You decide which of the provider&apos;s models appear in the composer, so a long
            catalog never gets in the way.
          </p>
          <Steps
            steps={[
              {
                title: "Open the model list",
                body: (
                  <>
                    Choose the model name in the composer to open <Label>Select model</Label>.
                  </>
                ),
              },
              {
                title: "Pick the models you want",
                body: (
                  <>
                    The list is grouped by provider. Choose the models you want to use: one is enough to start, and you can keep several to
                    switch between.
                  </>
                ),
              },
              {
                title: "Switch when you need to",
                body: <>Open Select model again whenever a task calls for another model.</>,
              },
              {
                title: "Set the reasoning effort",
                body: (
                  <>
                    Where a model supports it, choose a <Label>Reasoning effort</Label> in the same dialog. Higher settings give the model
                    more room to reason about difficult tasks; lower settings answer faster.
                  </>
                ),
              },
            ]}
          />
          <p>
            Not sure which model to pick? Start with a general-purpose model from your provider and compare on a real task from your project.
            The cost of a task depends on the model and on how much of your project the agent needs to read.
          </p>
          <Callout kind="note" title="What a model sees">
            When you send a message, Flux Code passes your request, together with the project context it needs, to your provider. The provider
            handles it under its own terms, so keep that in mind for projects with material you may not share.
          </Callout>
        </>
      ),
    },
    {
      id: "custom-provider-setup",
      title: "Custom provider setup",
      body: (
        <>
          <p>
            The Custom provider covers AI services that are not in the built-in list. You supply what any provider needs: the address of its
            API, a key and the models to use.
          </p>
          <Steps
            steps={[
              {
                title: "Choose Custom",
                body: (
                  <>
                    In <Label>Settings</Label>, choose <Label>Providers</Label>, then <Label>Add provider</Label> and Custom.
                  </>
                ),
              },
              {
                title: "Enter the base URL",
                body: <>Type the API base URL exactly as your service documents it. It is the address Flux Code sends requests to.</>,
              },
              { title: "Add the API key", body: <>Choose Add API key and paste the key for that service.</> },
              {
                title: "Add the models",
                body: (
                  <>
                    Enter the model names your service offers, then select the ones you want in the composer. Use the names the service expects.
                  </>
                ),
              },
            ]}
          />
          <p>
            What you can use depends on your provider and API key. The Custom option adds models beyond the built-in list; it does not change
            how the agent works.
          </p>
          <Callout kind="caution" title="Point it only at services you trust">
            Your requests and project content go to the address you enter. Use the Custom provider only with a service you would trust with
            your code, and check the URL before you save it.
          </Callout>
        </>
      ),
    },
  ],
};
