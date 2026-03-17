export default function Logo({ className = "" }) {
  return (
    <div className={["flex items-center gap-2", className].join(" ")}>
      <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-indigo-500 shadow-glow">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M4 15.5c2.3-2.7 4.9-4.1 7.9-4.1 3.1 0 5.8 1.4 8.1 4.1"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M7 10.5c1.5-1.7 3.2-2.6 5-2.6 1.9 0 3.6.9 5 2.6"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.9"
          />
          <path
            d="M10 6.5c.7-.8 1.4-1.2 2.1-1.2.8 0 1.5.4 2.2 1.2"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M12 18.7v-5.2"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.85"
          />
        </svg>
      </div>
      <div className="leading-tight">
        <div className="text-sm font-semibold tracking-wide text-white">
          FinFit
        </div>
        <div className="text-xs text-slate-400">financial wellness</div>
      </div>
    </div>
  );
}

