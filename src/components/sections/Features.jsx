import SectionHeading from "../ui/SectionHeading.jsx";

function FeatureCard({ title, description, icon }) {
  return (
    <div className="card group p-7">
      <div className="flex items-start gap-4">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500/25 to-indigo-500/10 ring-1 ring-white/10">
          {icon}
        </div>
        <div>
          <div className="text-base font-semibold text-white">{title}</div>
          <div className="mt-2 text-sm leading-relaxed text-slate-300">
            {description}
          </div>
        </div>
      </div>

      <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mt-5 flex items-center justify-between text-xs text-slate-400">
        <span>Designed for clarity</span>
        <span className="opacity-0 transition group-hover:opacity-100">
          Learn more →
        </span>
      </div>
    </div>
  );
}

const icons = {
  insights: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="text-white"
    >
      <path
        d="M4 19V5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M4 19H20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M7 15l3-3 3 2 5-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  savings: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="text-white"
    >
      <path
        d="M12 2v6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M7 8h10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M7 22h10a4 4 0 0 0 4-4v-3a6 6 0 0 0-6-6H9a6 6 0 0 0-6 6v3a4 4 0 0 0 4 4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  ),
  dashboard: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="text-white"
    >
      <path
        d="M4 4h16v16H4V4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M8 13h3v5H8v-5Z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="M13 9h3v9h-3V9Z"
        fill="currentColor"
        opacity="0.7"
      />
    </svg>
  ),
  habits: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="text-white"
    >
      <path
        d="M12 22a8 8 0 1 0-8-8 8 8 0 0 0 8 8Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M12 8v5l3 2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

export default function Features() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-app">
        <SectionHeading
          eyebrow="Features"
          title="Everything you need to build stronger money habits"
          subtitle="FinFit is built for modern personal finance: fast to understand, easy to act on."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <FeatureCard
            title="Smart spending insights"
            description="See what’s driving your spend with trend lines, category signals, and clear risk flags."
            icon={icons.insights}
          />
          <FeatureCard
            title="Personalized savings suggestions"
            description="Get realistic weekly targets and small optimizations that don’t break your lifestyle."
            icon={icons.savings}
          />
          <FeatureCard
            title="FinFit Score dashboard"
            description="A single score plus the drivers behind it—so you know exactly what to improve next."
            icon={icons.dashboard}
          />
          <FeatureCard
            title="Financial habit tracking"
            description="Streaks, milestones, and gentle nudges that keep you consistent without guilt."
            icon={icons.habits}
          />
        </div>
      </div>
    </section>
  );
}

