import { motion } from "framer-motion";
import { Sparkles, Heart } from "lucide-react";
import couple from "../assets/hero-couple.png";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* Floating hearts background */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="absolute text-rose-300/60 animate-rise"
            style={{
              left: `${(i * 7) % 100}%`,
              fontSize: `${12 + (i % 5) * 6}px`,
              animationDuration: `${8 + (i % 6)}s`,
              animationDelay: `${(i * 0.7) % 5}s`,
            }}
          >
            ❤
          </span>
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="inline-flex items-center gap-2 bg-rose-100 text-rose-600 px-4 py-1.5 rounded-full text-sm font-semibold">
            <Sparkles className="w-4 h-4" /> AI-powered love score
          </span>
          <h1 className="mt-5 text-5xl md:text-6xl font-extrabold leading-tight">
            Discover Your <br />
            <span className="bg-gradient-to-r from-red-500 via-rose-500 to-pink-500 bg-clip-text text-transparent">
              Couple Love Score
            </span>{" "}
            <Heart className="inline w-12 h-12 text-brand-red fill-brand-red animate-heartbeat" />
          </h1>
          <p className="mt-5 text-lg text-slate-600 max-w-lg">
            Answer a few sweet questions together. Our AI finds out how
            beautifully two hearts beat in sync. Fun, magical & made for couples 💕
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#quiz" className="bg-brand-red text-white px-7 py-3.5 rounded-full font-semibold shadow-xl shadow-rose-200 hover:scale-105 transition-transform inline-flex items-center gap-2">
              Start the Quiz <Heart className="w-5 h-5 fill-white" />
            </a>
            <a href="#about" className="border-2 border-brand-red text-brand-red px-7 py-3.5 rounded-full font-semibold hover:bg-brand-red hover:text-white transition-all">
              How it works
            </a>
          </div>
          <div className="mt-8 flex items-center gap-6 text-sm text-slate-500">
            <div><span className="text-2xl font-bold text-brand-red">20+</span><br/>Questions</div>
            <div><span className="text-2xl font-bold text-brand-red">AI</span><br/>Powered</div>
            <div><span className="text-2xl font-bold text-brand-red">100%</span><br/>Fun</div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}
          className="relative flex justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-rose-200 to-pink-100 rounded-full blur-3xl opacity-60" />
          <img src={couple} alt="Cute couple 3D" className="relative w-full max-w-md animate-float drop-shadow-2xl" />
          <motion.div
            className="absolute -top-2 -right-2 bg-white p-3 rounded-2xl shadow-xl border border-rose-100"
            animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3 }}>
            <Heart className="w-8 h-8 text-brand-red fill-brand-red" />
            <p className="text-xs font-bold mt-1">98% Match!</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
