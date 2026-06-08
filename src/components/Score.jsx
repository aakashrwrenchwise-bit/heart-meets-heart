import { motion } from "framer-motion";
import { Heart, RotateCcw, Share2 } from "lucide-react";
import heartChar from "../assets/heart-char.png";

export default function Score({ result, onReset }) {
  if (!result) return null;
  const { score, names } = result;

  const label =
    score >= 90 ? "Soulmates 💍" :
    score >= 75 ? "Perfect Match 💖" :
    score >= 60 ? "Great Chemistry 💕" :
    score >= 45 ? "Growing Love 🌱" :
    "Needs Some Spark ✨";

  const message =
    score >= 90 ? "You two are written in the stars. Keep nurturing this rare bond!" :
    score >= 75 ? "A beautiful connection! Your hearts truly understand each other." :
    score >= 60 ? "Strong love with lots of room to bloom. Keep dating each other!" :
    score >= 45 ? "Every great love grows. Spend more time, talk more, dream together." :
    "Don't worry — love is a journey. Communicate, listen, and surprise each other.";

  return (
    <section id="score" className="py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", duration: 0.8 }}>
          <img src={heartChar} alt="" className="w-40 mx-auto animate-heartbeat drop-shadow-2xl" />
          <p className="mt-2 text-rose-500 font-semibold uppercase tracking-widest text-sm">Your Love Score</p>

          <div className="relative inline-block mt-4">
            <motion.div
              initial={{ rotate: -10 }} animate={{ rotate: 0 }}
              className="text-8xl md:text-9xl font-extrabold bg-gradient-to-r from-red-500 via-rose-500 to-pink-500 bg-clip-text text-transparent">
              {score}%
            </motion.div>
          </div>

          <h3 className="text-3xl md:text-4xl font-bold mt-4">{label}</h3>
          <p className="mt-2 text-xl text-slate-600">
            {names?.a} <Heart className="inline w-5 h-5 text-brand-red fill-brand-red mx-1 animate-heartbeat" /> {names?.b}
          </p>

          <div className="mt-6 max-w-xl mx-auto bg-white border border-rose-100 rounded-3xl p-6 shadow-xl">
            <p className="text-slate-700 leading-relaxed">{message}</p>
            <p className="text-xs mt-3 text-slate-400 italic">* AI insights will appear here once the backend is connected.</p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button onClick={onReset}
              className="inline-flex items-center gap-2 bg-brand-red text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition-transform">
              <RotateCcw className="w-4 h-4" /> Take Again
            </button>
            <button
              onClick={() => navigator.share?.({ title: "Heart Meets Heart", text: `Our love score is ${score}% 💕` }).catch(() => {})}
              className="inline-flex items-center gap-2 border-2 border-brand-red text-brand-red px-6 py-3 rounded-full font-semibold hover:bg-brand-red hover:text-white transition-all">
              <Share2 className="w-4 h-4" /> Share
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
