import Button from "../ui/Button.jsx";

function Metric({ label, value, hint }) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs font-medium text-slate-400">{label}</div>
          <div className="mt-2 text-2xl font-semibold tracking-tight text-white">
            {value}
          </div>
          <div className="mt-1 text-xs text-slate-400">{hint}</div>
        </div>
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500/30 to-indigo-500/10 ring-1 ring-white/10">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
      </div>
    </div>
  );
}

function ScoreCard() {
  return (
    <div className="card relative overflow-hidden p-6 shadow-glow">
      <div className="absolute -right-20 -top-24 h-56 w-56 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="absolute -left-20 -bottom-24 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl" />

      <div className="relative">
        <div className="flex items-center justify-between">
          <div className="chip">
            <span className="h-2 w-2 rounded-full bg-brand-400" />
            FinFit Score Preview
          </div>
          <div className="text-xs text-slate-400">Updated weekly</div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="col-span-2 rounded-2xl border border-white/10 bg-gradient-to-b from-white/8 to-white/4 p-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-slate-400">
                  Financial fitness
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <div className="text-4xl font-semibold tracking-tight text-white">
                    781
                  </div>
                  <div className="text-sm font-semibold text-emerald-300">
                    +24
                  </div>
                </div>
              </div>

              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-emerald-500/25 to-sky-500/10 ring-1 ring-white/10" />
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Discipline</span>
                <span>Great</span>
              </div>
              <div className="mt-2 h-2 w-full rounded-full bg-white/5">
                <div className="h-2 w-[78%] rounded-full bg-gradient-to-r from-emerald-400 to-brand-400" />
              </div>
            </div>
          </div>

          <Metric label="Spending health" value="Low risk" hint="Stable month-to-month" />
          <Metric label="Savings momentum" value="On track" hint="2.3x goal pace" />
          <Metric label="Habits" value="4 streaks" hint="Consistency wins" />
          <Metric label="Next best step" value="Auto-save" hint="Set & forget" />
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative">
      <div className="container-app py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="chip">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Built for students & young professionals
            </div>

            <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Know Your Financial Fitness
            </h1>

            <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">
              FinFit turns your spending and saving patterns into a simple, visual
              score—so you can build better habits and improve your financial
              discipline.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button size="lg">Check Your FinFit Score</Button>
              <Button size="lg" variant="secondary">
                See how it works
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-slate-400">
              <span className="chip">No credit impact</span>
              <span className="chip">Private by design</span>
              <span className="chip">Actionable weekly insights</span>
            </div>
          </div>

          <div className="lg:pl-10">
            <ScoreCard />
          </div>
        </div>
      </div>
    </section>
  );
}

