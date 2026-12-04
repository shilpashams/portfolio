import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-primary-50">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-100 rounded-full opacity-40 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-100 rounded-full opacity-30 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 py-32 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-slide-up">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              I build cool <span className="text-primary-600">AI products.</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
              Senior product leader building 0&rarr;1 products in AI, cloud observability and Fintech products across global markets.
            </p>

            <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
              Combines strategic judgment, growth thinking, and product intuition to uncover unmet needs, shape high-conviction bets, and translate ambiguous problem spaces into scalable products and business outcomes.
            </p>

            <div className="flex items-center gap-4 pt-4">
              <div className="group relative inline-flex">
                <span className="pointer-events-none absolute inset-0 rounded-lg bg-primary-300 opacity-0 group-hover:opacity-75 group-hover:animate-ping" />
                <a
                  href="/SS%20copy.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative px-6 py-3 bg-white text-primary-700 font-medium rounded-lg border border-primary-200 transition-transform duration-300 ease-out hover:bg-primary-50 hover:scale-110 hover:shadow-lg hover:shadow-primary-100 active:scale-95"
                >
                  See my work
                </a>
              </div>
              <div className="group relative inline-flex">
                <span className="pointer-events-none absolute inset-0 rounded-lg bg-primary-500 opacity-0 group-hover:opacity-75 group-hover:animate-ping" />
                <a
                  href="#projects"
                  className="relative px-6 py-3 bg-primary-600 text-white font-medium rounded-lg transition-transform duration-300 ease-out hover:bg-primary-700 hover:scale-110 hover:shadow-lg hover:shadow-primary-200 active:scale-95"
                >
                  View Products I Built
                </a>
              </div>
            </div>

            <div className="flex items-center gap-5 pt-2">
              <a href="https://github.com/shilpashams?tab=repositories" target="_blank" rel="noopener noreferrer" className="p-3 text-gray-600 bg-gray-100 rounded-xl shadow-sm hover:text-sky-600 hover:bg-sky-100 hover:scale-125 hover:shadow-md transition-all duration-200">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://linkedin.com/in/shilpashams" target="_blank" rel="noopener noreferrer" className="p-3 text-gray-600 bg-gray-100 rounded-xl shadow-sm hover:text-sky-600 hover:bg-sky-100 hover:scale-125 hover:shadow-md transition-all duration-200">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="mailto:shilpa.shams@gmail.com" className="p-3 text-gray-600 bg-gray-100 rounded-xl shadow-sm hover:text-sky-600 hover:bg-sky-100 hover:scale-125 hover:shadow-md transition-all duration-200">
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div className="hidden md:flex justify-center animate-fade-in">
            <div className="relative">
              <div className="w-96 h-96 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="/virtual-headshot-glasses.jpg"
                  alt="Shilpa Sharma"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#about" className="p-2 text-gray-400 hover:text-primary-600 transition-colors">
            <ArrowDown className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
