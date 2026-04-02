import { Badge } from "@/components/ui/badge";

const steps = [
  { step: "01", title: "Create Your Manifestation", description: "Define what you want, why it matters, and when it should be completed." },
  { step: "02", title: "Execute Daily", description: "Log daily progress, upload proofs, and maintain your consistency streak." },
  { step: "03", title: "Stay Accountable", description: "Get reminders, community reactions, and support from your followers." },
  { step: "04", title: "Complete and Scale", description: "Close the goal, reflect on outcomes, and immediately start the next mission." },
];

export function HowItWorks() {
  return (
    <section id="about" className="px-4 py-14 md:px-6">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold">How It Works</h2>
          <p className="max-w-2xl text-text-dim">A clear system designed to keep you moving every day.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {steps.map((item) => (
            <div key={item.step} className="rounded-2xl border border-border/80 bg-surface p-5 shadow-soft">
              <Badge tone="warning">Step {item.step}</Badge>
              <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-text-dim">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
