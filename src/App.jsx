import { useState, useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Quiz from "./components/Quiz.jsx";
import Score from "./components/Score.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const [result, setResult] = useState(null);

  const handleSubmit = (data) => {
    setResult(data);
    setTimeout(() => document.getElementById("score")?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const handleReset = () => {
    setResult(null);
    setTimeout(() => document.getElementById("quiz")?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        {!result && <Quiz onSubmit={handleSubmit} />}
        {result && <Score result={result} onReset={handleReset} />}
      </main>
      <Footer />
    </div>
  );
}
