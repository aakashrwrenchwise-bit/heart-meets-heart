import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ArrowRight, ArrowLeft, Send } from "lucide-react";
import { partnerAQuestions, partnerBQuestions } from "../data/questions";
import cupid from "../assets/cupid.png";

export default function Quiz({ onSubmit }) {
  const [step, setStep] = useState(0); // 0=intro, 1=A, 2=B
  const [names, setNames] = useState({ a: "", b: "" });
  const [answersA, setAnswersA] = useState({});
  const [answersB, setAnswersB] = useState({});
  const [idxA, setIdxA] = useState(0);
  const [idxB, setIdxB] = useState(0);

  const totalA = partnerAQuestions.length;
  const totalB = partnerBQuestions.length;

  const handleSubmit = () => {
    // Dummy scoring — replace with AI later
    const all = { ...answersA, ...answersB };
    const filled = Object.keys(all).length;
    const max = totalA + totalB;
    const baseScore = Math.min(100, 60 + Math.round((filled / max) * 35) + Math.floor(Math.random() * 5));
    onSubmit({ score: baseScore, names, answersA, answersB });
  };

  return (
    <section id="quiz" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-extrabold">
            The Love <span className="text-brand-red">Quiz</span>
          </h2>
          <p className="mt-3 text-slate-600">Both partners answer separately. Be honest, have fun!</p>
        </div>

        <div className="relative bg-white rounded-3xl shadow-2xl shadow-rose-100 border border-rose-100 p-6 md:p-10">
          <img src={cupid} alt="" className="hidden md:block absolute -top-16 -right-10 w-32 animate-float" />

          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="intro" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Heart className="text-brand-red fill-brand-red" /> Tell us your names
                </h3>
                <div className="grid md:grid-cols-2 gap-5">
                  <Field label="Partner 1 Name" value={names.a} onChange={(v) => setNames({ ...names, a: v })} placeholder="e.g. Aarav" />
                  <Field label="Partner 2 Name" value={names.b} onChange={(v) => setNames({ ...names, b: v })} placeholder="e.g. Meera" />
                </div>
                <button
                  disabled={!names.a || !names.b}
                  onClick={() => setStep(1)}
                  className="mt-8 w-full md:w-auto bg-brand-red text-white px-8 py-3.5 rounded-full font-semibold disabled:opacity-40 hover:scale-105 transition-transform inline-flex items-center gap-2">
                  Start Quiz <ArrowRight className="w-5 h-5" />
                </button>
              </motion.div>
            )}

            {step === 1 && (
              <QuestionBlock
                key="A"
                title={`${names.a}'s Questions`}
                color="rose"
                questions={partnerAQuestions}
                idx={idxA} setIdx={setIdxA}
                answers={answersA} setAnswers={setAnswersA}
                onBack={() => setStep(0)}
                onDone={() => setStep(2)}
                progressLabel={`${idxA + 1} / ${totalA}`}
              />
            )}

            {step === 2 && (
              <QuestionBlock
                key="B"
                title={`${names.b}'s Questions`}
                color="red"
                questions={partnerBQuestions}
                idx={idxB} setIdx={setIdxB}
                answers={answersB} setAnswers={setAnswersB}
                onBack={() => setStep(1)}
                onDone={handleSubmit}
                progressLabel={`${idxB + 1} / ${totalB}`}
                finalLabel="Calculate Love Score"
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Field({ label, value, onChange, placeholder }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <input
        value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="mt-1.5 w-full border-2 border-rose-100 focus:border-brand-red rounded-2xl px-4 py-3 outline-none transition-colors"
      />
    </label>
  );
}

function QuestionBlock({ title, questions, idx, setIdx, answers, setAnswers, onBack, onDone, progressLabel, finalLabel }) {
  const q = questions[idx];
  const value = answers[q.id];
  const setValue = (v) => setAnswers({ ...answers, [q.id]: v });
  const isLast = idx === questions.length - 1;
  const progress = ((idx + 1) / questions.length) * 100;

  return (
    <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xl md:text-2xl font-bold flex items-center gap-2">
          <Heart className="text-brand-red fill-brand-red animate-heartbeat w-6 h-6" /> {title}
        </h3>
        <span className="text-sm font-semibold text-rose-500">{progressLabel}</span>
      </div>
      <div className="w-full bg-rose-100 rounded-full h-2 mb-8 overflow-hidden">
        <motion.div className="h-full bg-gradient-to-r from-rose-400 to-red-500" animate={{ width: `${progress}%` }} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={q.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
          <p className="text-lg md:text-xl font-semibold mb-6">{q.q}</p>

          {q.type === "choice" && (
            <div className="grid sm:grid-cols-2 gap-3">
              {q.options.map((opt) => (
                <button key={opt} onClick={() => setValue(opt)}
                  className={`text-left px-5 py-4 rounded-2xl border-2 font-medium transition-all hover:scale-[1.02] ${
                    value === opt
                      ? "border-brand-red bg-rose-50 text-brand-red shadow-md"
                      : "border-rose-100 hover:border-rose-300"
                  }`}>
                  {opt}
                </button>
              ))}
            </div>
          )}

          {q.type === "scale" && (
            <div>
              <input
                type="range" min="1" max="10" value={value ?? 5}
                onChange={(e) => setValue(Number(e.target.value))}
                className="love-range" />
              <div className="flex justify-between mt-2 text-sm text-slate-500">
                <span>1 — Not at all</span>
                <span className="font-bold text-brand-red text-lg">{value ?? 5}</span>
                <span>10 — Absolutely</span>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between mt-10">
        <button onClick={() => (idx === 0 ? onBack() : setIdx(idx - 1))}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full border-2 border-rose-200 text-slate-600 hover:bg-rose-50">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        {isLast ? (
          <button onClick={onDone} disabled={value === undefined}
            className="inline-flex items-center gap-2 bg-brand-red text-white px-7 py-3 rounded-full font-semibold disabled:opacity-40 hover:scale-105 transition-transform">
            {finalLabel || "Next Partner"} <Send className="w-4 h-4" />
          </button>
        ) : (
          <button onClick={() => setIdx(idx + 1)} disabled={value === undefined}
            className="inline-flex items-center gap-2 bg-brand-red text-white px-7 py-3 rounded-full font-semibold disabled:opacity-40 hover:scale-105 transition-transform">
            Next <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </motion.div>
  );
}
