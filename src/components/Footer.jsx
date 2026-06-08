import { Heart, Instagram, Twitter, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer id="about" className="mt-20 bg-gradient-to-br from-rose-50 to-white border-t border-rose-100">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 font-bold text-xl">
            <Heart className="w-6 h-6 text-brand-red fill-brand-red animate-heartbeat" />
            <span className="bg-gradient-to-r from-rose-600 to-red-500 bg-clip-text text-transparent">
              Heart Meets Heart
            </span>
          </div>
          <p className="mt-3 text-slate-600 text-sm">
            A fun AI-powered way for couples to discover how in sync their hearts truly are. 💕
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-3">Explore</h4>
          <ul className="space-y-2 text-slate-600 text-sm">
            <li><a href="#home" className="hover:text-brand-red">Home</a></li>
            <li><a href="#quiz" className="hover:text-brand-red">Take the Quiz</a></li>
            <li><a href="#score" className="hover:text-brand-red">Your Score</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-3">Follow</h4>
          <div className="flex gap-3">
            {[Instagram, Twitter, Github].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 grid place-items-center rounded-full bg-white border border-rose-100 hover:bg-brand-red hover:text-white transition-colors">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-6">
            Built with ❤ using MERN + GenAI
          </p>
        </div>
      </div>
      <div className="text-center py-4 text-sm text-slate-500 border-t border-rose-100">
        © {new Date().getFullYear()} Heart Meets Heart. Made with <Heart className="inline w-3 h-3 text-brand-red fill-brand-red" /> for lovers.
      </div>
    </footer>
  );
}
