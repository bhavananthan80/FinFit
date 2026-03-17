import SectionHeading from "../ui/SectionHeading.jsx";
import Button from "../ui/Button.jsx";

function Reason({ title, description }) {
  return (
    <div className="card p-6">
      <div className="flex items-start gap-4">
        <div className="mt-1 h-3 w-3 rounded-full bg-gradient-to-r from-emerald-400 to-brand-400" />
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

export default function WhyFinFit() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-app">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Why FinFit"
              title="Built to help you stay disciplined — without the stress"
              subtitle="Make progress visible and motivating. Improve gradually with a score that reflects real habits."
            />

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start">
              <Button size="lg">Check Your FinFit Score</Button>
              <Button size="lg" variant="secondary">
                View sample dashboard
              </Button>
            </div>
          </div>

          <div className="grid gap-4">
            <Reason
              title="Helps students become financially disciplined"
              description="Structure your money week by week with clear routines, achievable targets, and fewer surprises."
            />
            <Reason
              title="Simple and visual financial insights"
              description="No jargon—just the signals that matter, presented in a way you can understand in seconds."
            />
            <Reason
              title="Gamified financial improvement"
              description="Build streaks, earn milestones, and watch your FinFit Score climb as your habits get stronger."
            />
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-white/6 to-white/3 p-6 sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-lg font-semibold text-white">
                Ready to see your financial fitness?
              </div>
              <div className="mt-1 text-sm text-slate-300">
                Get your FinFit Score and the next best steps in minutes.
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg">Check Your FinFit Score</Button>
              <Button size="lg" variant="secondary">
                Learn more
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

