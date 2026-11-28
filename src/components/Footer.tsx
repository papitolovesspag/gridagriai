import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50 dark:bg-[#05080f] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <Logo />

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-600 dark:text-slate-400">
          <a href="#home" className="hover:text-emerald-500 transition-colors">
            Home
          </a>
          <a
            href="#how-it-works"
            className="hover:text-emerald-500 transition-colors"
          >
            How It Works
          </a>
          <a
            href="#pricing"
            className="hover:text-emerald-500 transition-colors"
          >
            Pricing
          </a>
          <a href="#about" className="hover:text-emerald-500 transition-colors">
            About Us
          </a>
          <a
            href="#contact"
            className="hover:text-emerald-500 transition-colors"
          >
            Contact Us
          </a>
        </div>

        <div className="text-xs font-mono-tech text-slate-500 dark:text-slate-500">
          © {new Date().getFullYear()} GridAgri. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
