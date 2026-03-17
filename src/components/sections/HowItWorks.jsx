import SectionHeading from "../ui/SectionHeading.jsx";

function Step({ number, title, description }) {
  return (
    <div className="card p-6">
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/25 to-indigo-500/10 ring-1 ring-white/10">
          <span className="text-sm font-semibold text-white">{number}</span>
        </div>
        <div>
          <div className="text-base font-semibold text-white">{title}</div>
          <div className="mt-2 text-sm leading-relaxed text-slate-300">
            {description}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-app">
        <SectionHeading
          eyebrow="How FinFit works"
          title="A simple loop: track → learn → improve"
          subtitle="Turn everyday money decisions into a clear score and practical next steps."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Step
            number="01"
            title="Track your spending"
            description="Connect accounts or log categories to build a clean picture of your cash flow."
          />
          <Step
            number="02"
            title="Analyze your financial habits"
            description="FinFit identifies patterns like impulse spikes, subscription creep, and budget drift."
          />
          <Step
            number="03"
            title="Get your FinFit Score"
            description="A single score that reflects consistency, savings momentum, and spending stability."
          />
          <Step
            number="04"
            title="Improve your financial fitness"
            description="Small weekly actions that compound—streaks, targets, and smarter defaults."
          />
        </div>
      </div>
    </section>
  );
}

