import { motion } from "framer-motion";
import { Heart, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#home", label: "Home" },
    { href: "#quiz", label: "Quiz" },
    { href: "#score", label: "Score" },
    { href: "#about", label: "About" },
  ];
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-rose-100">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.a href="#home" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 font-bold text-xl">
          <Heart className="w-7 h-7 text-brand-red fill-brand-red animate-heartbeat" />
          <span className="bg-gradient-to-r from-rose-600 to-red-500 bg-clip-text text-transparent">
            Heart Meets Heart
          </span>
        </motion.a>
        <ul className="hidden md:flex items-center gap-8 text-slate-700 font-medium">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-brand-red transition-colors relative group">
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-red group-hover:w-full transition-all" />
              </a>
            </li>
          ))}
        </ul>
        <a href="#quiz" className="hidden md:inline-flex items-center gap-2 bg-brand-red text-white px-5 py-2.5 rounded-full font-semibold shadow-lg shadow-rose-200 hover:scale-105 transition-transform">
          Take Quiz <Heart className="w-4 h-4 fill-white" />
        </a>
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="md:hidden px-6 pb-4 space-y-2">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-2 border-b border-rose-100">{l.label}</a>
          ))}
        </div>
      )}
    </header>
  );
}
