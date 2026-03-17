import Logo from "../ui/Logo.jsx";

function SocialLink({ label }) {
  return (
    <a
      href="#"
      className="text-sm text-slate-400 hover:text-white transition"
    >
      {label}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-slate-950/60 backdrop-blur">
      <div className="container-app py-12">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <Logo />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              FinFit helps you understand your spending, build stronger saving
              habits, and improve your financial discipline—one score at a time.
            </p>
          </div>

          <div className="flex flex-col gap-3 md:items-end">
            <div className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Social
            </div>
            <div className="flex flex-wrap gap-5">
              <SocialLink label="X / Twitter" />
              <SocialLink label="LinkedIn" />
              <SocialLink label="Instagram" />
              <SocialLink label="YouTube" />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/5 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} FinFit. All rights reserved.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-300 transition">
              Privacy
            </a>
            <a href="#" className="hover:text-slate-300 transition">
              Terms
            </a>
            <a href="#" className="hover:text-slate-300 transition">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

