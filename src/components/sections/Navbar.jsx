import Button from "../ui/Button.jsx";
import Logo from "../ui/Logo.jsx";

function NavLink({ children }) {
  return (
    <a
      href="#"
      className="text-sm font-medium text-slate-300 hover:text-white transition"
    >
      {children}
    </a>
  );
}

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-slate-950/60 backdrop-blur">
      <div className="container-app">
        <div className="flex h-16 items-center justify-between">
          <Logo />

          <nav className="hidden items-center gap-7 md:flex">
            <NavLink>How it works</NavLink>
            <NavLink>Features</NavLink>
            <NavLink>Why FinFit</NavLink>
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" className="hidden sm:inline-flex">
              Sign in
            </Button>
            <Button>Check Your FinFit Score</Button>
          </div>
        </div>
      </div>
    </header>
  );
}

