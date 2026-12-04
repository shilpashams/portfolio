import { ArrowLeft, ExternalLink, Play } from 'lucide-react';

interface Props {
  onBack: () => void;
}

export default function AIObservabilityDetail({ onBack }: Props) {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Products I Built
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-28 pb-20 bg-gradient-to-br from-slate-50 via-teal-50 to-emerald-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-3 py-1 bg-teal-100 text-teal-700 text-sm font-medium rounded-full mb-6">
                AI Observability
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Monitor, Optimize & Scale with AI Observability
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                An end-to-end observability platform that combines unified telemetry with machine learning to detect anomalies, forecast capacity, and drive automated scaling decisions across distributed cloud workloads.
              </p>
              <div className="flex flex-wrap gap-3">
                {['Observability', 'Machine Learning', 'AIOps', 'Cloud Monitoring', 'SRE'].map((tag) => (
                  <span key={tag} className="px-3 py-1.5 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
                <img
                  src="/adventures-hero.png"
                  alt="AI Observability - Monitoring dashboard"
                  className="w-full h-80 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Media */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Media & Resources</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Presentations and articles covering AI observability concepts and implementations.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <a
              href="https://www.youtube.com/watch?v=LOLI0emzDb0"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-xl p-6 border border-gray-100 hover:border-teal-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-teal-50 rounded-lg group-hover:bg-teal-100 transition-colors mb-4">
                  <Play className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-teal-700 transition-colors">
                  AI Observability Overview
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  Video presentation on AI-powered observability strategies and implementation patterns.
                </p>
                <span className="text-xs text-teal-600 font-medium">youtube.com</span>
              </div>
            </a>
            <a
              href="https://www.youtube.com/watch?v=zU5KmOcKsto"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-xl p-6 border border-gray-100 hover:border-teal-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-teal-50 rounded-lg group-hover:bg-teal-100 transition-colors mb-4">
                  <Play className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-teal-700 transition-colors">
                  Monitoring & Scaling Deep Dive
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  Technical deep dive into monitoring, optimization, and scaling with AI-driven observability.
                </p>
                <span className="text-xs text-teal-600 font-medium">youtube.com</span>
              </div>
            </a>
            <a
              href="https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/ai-observability-starter-kit-for-microsoft-foundry-agents/4522751"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-xl p-6 border border-gray-100 hover:border-teal-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-teal-50 rounded-lg group-hover:bg-teal-100 transition-colors mb-4">
                  <ExternalLink className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-teal-700 transition-colors">
                  AI Observability Starter Kit for Microsoft Foundry Agents
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  Azure AI Foundry blog post on implementing observability for AI agents and LLM applications.
                </p>
                <span className="text-xs text-teal-600 font-medium">techcommunity.microsoft.com</span>
              </div>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
