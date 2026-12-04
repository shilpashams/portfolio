import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowUp, Shield, Target, TrendingUp, AlertTriangle, BarChart3, Search, Package, Activity, FileText, Monitor, Box, Play, Clock, ExternalLink } from 'lucide-react';

interface Props {
  onBack: () => void;
  fullView?: boolean;
}

const problemPoints = [
  'AI agents operating without guardrails create liability exposure that scales with deployment count',
  'Existing compliance frameworks (SOC 2, ISO 27001, GDPR) have no native mechanism for autonomous agent oversight',
  'Agent failures are silent by default — organizations discover violations only after damage is done',
  'Multi-agent systems create emergent behaviors that no single agent was designed to produce',
  'The gap between "what the agent was told to do" and "what the agent actually did" is invisible without governance tooling',
];

export default function GoverningAgentsDetail({ onBack, fullView = false }: Props) {
  const [productTab, setProductTab] = useState<'landing' | 'prd' | 'mvp' | 'architecture' | 'demo'>('prd');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

      {/* Hero Section */}
      <section className="pt-28 pb-20 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full mb-6">
                AI Governance & Safety
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                NullifyAI
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                A runtime governance layer for autonomous AI agents — providing real-time policy enforcement, risk scoring, audit trails, and human-in-the-loop escalation. Built for organizations deploying agents at scale where trust, compliance, and control are non-negotiable.
              </p>
              {!fullView && (
                <a
                  href="#/nullify-ai-full"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-all hover:shadow-lg hover:shadow-blue-200 active:scale-95"
                >
                  Inside the Project
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-gradient-to-br from-slate-900 to-blue-900 p-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <div className="text-white font-medium text-sm">Policy Engine</div>
                      <div className="text-blue-300 text-xs">12 active policies</div>
                    </div>
                    <span className="ml-auto px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">Active</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <div className="text-white font-medium text-sm">Risk Monitor</div>
                      <div className="text-amber-300 text-xs">2 escalations pending</div>
                    </div>
                    <span className="ml-auto px-2 py-0.5 bg-amber-500/20 text-amber-400 text-xs rounded-full">Warning</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-teal-500/20 flex items-center justify-center">
                      <Activity className="w-5 h-5 text-teal-400" />
                    </div>
                    <div>
                      <div className="text-white font-medium text-sm">Agent Fleet</div>
                      <div className="text-teal-300 text-xs">847 agents monitored</div>
                    </div>
                    <span className="ml-auto px-2 py-0.5 bg-teal-500/20 text-teal-400 text-xs rounded-full">Healthy</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div><div className="text-white font-bold text-lg">99.7%</div><div className="text-blue-300 text-xs">Compliance</div></div>
                      <div><div className="text-white font-bold text-lg">12ms</div><div className="text-blue-300 text-xs">Avg latency</div></div>
                      <div><div className="text-white font-bold text-lg">0</div><div className="text-blue-300 text-xs">Incidents</div></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nullify AI Demo */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Nullify AI demo</h2>
          <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200">
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/t7ygTXkEvCM"
                title="Nullify AI demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {fullView && (
      <>
      {/* Section Tabs */}
      <section className="sticky top-[65px] z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
            {[
              { label: 'The Problem', target: 'problem' },
              { label: 'Why Now', target: 'why-now' },
              { label: 'Market Gap', target: 'market-gap' },
              { label: 'Competitive Analysis', target: 'competitive-analysis' },
              { label: 'User Persona', target: 'user-persona' },
              { label: 'Feature Specification', target: 'feature-specification' },
              { label: 'Product', target: 'product' },
              { label: 'Metrics', target: 'metrics' },
            ].map((tab) => (
              <button
                key={tab.target}
                onClick={() => document.getElementById(tab.target)?.scrollIntoView({ behavior: 'smooth' })}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors whitespace-nowrap"
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Problem */}
      <section id="problem" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-red-100 rounded-lg">
              <Target className="w-5 h-5 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">The Problem</h2>
          </div>
          <ul className="space-y-4 max-w-4xl">
            {problemPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 bg-red-400 rounded-full flex-shrink-0" />
                <span className="text-gray-600 leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why Now */}
      <section id="why-now" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-100 rounded-lg">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Why Now</h2>
          </div>
          <p className="text-gray-600 leading-relaxed mb-12 max-w-4xl">
            The AI Behavior Guardrails platform is poised to capitalize on the rapidly growing AI governance market, projected to reach $109.9 billion by 2034 with a 65.8% CAGR. Key factors such as technological advancements, regulatory mandates, and increasing deployment of autonomous AI agents highlight the urgent need for proactive controls, presenting a unique opportunity for this first-of-its-kind solution.
          </p>

          {/* Market Timing Factors */}
          <div className="mb-12">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Market Timing Factors</h3>
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <h4 className="font-semibold text-gray-900 mb-2">Explosive market growth</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                The AI governance market is projected to grow from $0.7 billion in 2024 to $109.9 billion by 2034, with a 65.8% CAGR, driven by demand for proactive control tools across industries.
              </p>
            </div>
          </div>

          {/* Technological Enablers */}
          <div className="mb-12">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Technological Enablers</h3>
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <h4 className="font-semibold text-gray-900 mb-2">Real-time and XAI advancements</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Innovations in real-time systems and explainable AI reduce latency and enhance interpretability, facilitating seamless integration of behavioral controls.
              </p>
            </div>
          </div>

          {/* Regulatory & Social Catalysts */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Regulatory & Social Catalysts</h3>
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <h4 className="font-semibold text-gray-900 mb-2">Regulatory mandates</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                The EU AI Act and other regulations require real-time compliance for high-risk AI, creating a demand for pre-action control solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Market Gap */}
      <section id="market-gap" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-teal-100 rounded-lg">
              <Search className="w-5 h-5 text-teal-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Market Gap</h2>
          </div>
          <p className="text-gray-600 leading-relaxed mb-12 max-w-4xl">
            The urgent need for proactive AI behavior control solutions, driven by regulatory mandates and significant market growth, presents a prime opportunity for early movers in the AI governance market.
          </p>

          {/* Underserved Customer Segments */}
          <div className="mb-12">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Underserved Customer Segments</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-3">Tech Companies with Diverse AI Stacks</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Current solutions lack vendor-agnostic control layers while companies use mixed systems like OpenAI, Anthropic, and in-house models. This presents a significant gap as most available tools are locked to specific providers, limiting flexibility.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-3">Mid-Market Enterprises</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  These enterprises are forced to choose between expensive incumbent solutions or riskier, incomplete open-source options. This segment is underserved by existing tools and open to tiered SaaS offerings that provide comprehensive control at a lower entry cost.
                </p>
              </div>
            </div>
          </div>

          {/* Feature Gaps */}
          <div className="mb-12">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Feature Gaps</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-3">Real-time Intervention</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Existing solutions predominantly offer post-action audit logs, whereas there's a critical need for platforms that enforce rules before AI actions occur — addressing this represents the core opportunity of the business idea.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-3">Multi-Agent Orchestration</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Current solutions do not adequately control behavior across interdependent AI agents, creating a need for tools capable of managing complex agent interactions and dependencies.
                </p>
              </div>
            </div>
          </div>

          {/* Integration Opportunities */}
          <div className="mb-12">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Integration Opportunities</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-3">LLM Frameworks</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Platforms like LangChain and agent frameworks need built-in governance layers, presenting an opportunity for integration as a control component of these frameworks.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-3">Enterprise Software Suites</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Integrating governance layers with existing enterprise software like Salesforce and SAP could provide comprehensive, seamless control across business functions.
                </p>
              </div>
            </div>
          </div>

          {/* Differentiation Levers */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-6">Differentiation Levers</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-3">Vendor-Agnostic Control</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  The ability to support a multi-vendor AI ecosystem offers a significant differentiation point, particularly as current tools are siloed to specific providers, limiting broader applicability.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-3">First-Mover in Real-Time AI Control</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Capitalizing on the lack of competition in preemptive rules enforcement to solidify market presence and build strategic alliances with LLM providers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Competitive Analysis */}
      <section id="competitive-analysis" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-amber-100 rounded-lg">
              <BarChart3 className="w-5 h-5 text-amber-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Competitive Analysis</h2>
          </div>

          <a
            href="/competitive-analysis-viewer.html"
            target="_blank"
            rel="noopener noreferrer"
            className="group block max-w-sm"
          >
            <div className="bg-white rounded-xl border border-gray-200 p-8 transition-all duration-200 hover:shadow-lg hover:border-blue-300 hover:-translate-y-1">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-24 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-center mb-5 group-hover:bg-blue-100 transition-colors">
                  <FileText className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Nullify AI Competitive Analysis</h3>
                <p className="text-sm text-gray-500 mb-4">.docx document</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 group-hover:text-blue-700">
                  Open Document <ExternalLink className="w-4 h-4" />
                </span>
              </div>
            </div>
          </a>
        </div>
      </section>

      {/* User Personas */}
      <section id="user-persona" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Target className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">User Personas</h2>
          </div>
          <div className="rounded-xl border border-gray-200 overflow-hidden">
            <iframe
              src="/nullify_personas.html"
              className="w-full bg-white"
              style={{ height: '80vh', minHeight: '600px' }}
              title="Nullify AI User Personas"
            />
          </div>
        </div>
      </section>

      {/* Feature Specifications */}
      <section id="feature-specification" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Package className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Feature Specifications</h2>
          </div>

          <a
            href="/Nullify_AI_Feature_Specs.html"
            target="_blank"
            rel="noopener noreferrer"
            className="group block max-w-sm"
          >
            <div className="bg-white rounded-xl border border-gray-200 p-8 transition-all duration-200 hover:shadow-lg hover:border-blue-300 hover:-translate-y-1">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-24 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-center mb-5 group-hover:bg-blue-100 transition-colors">
                  <Package className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Nullify AI Feature Specs</h3>
                <p className="text-sm text-gray-500 mb-4">6 Core Features | MVP Phase</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 group-hover:text-blue-700">
                  View Specifications <ExternalLink className="w-4 h-4" />
                </span>
              </div>
            </div>
          </a>
        </div>
      </section>

      {/* Product (Prototype) */}
      <section id="product" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Box className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Product (Prototype)</h2>
          </div>

          <div className="flex gap-2 mb-8 flex-wrap">
            {([
              { key: 'landing', label: 'Landing Page', icon: ExternalLink },
              { key: 'prd', label: 'PRD', icon: FileText },
              { key: 'mvp', label: 'MVP', icon: Package },
              { key: 'architecture', label: 'Architecture', icon: Monitor },
              { key: 'demo', label: 'Demo', icon: Play },
            ] as const).map((tab) => (
              <button
                key={tab.key}
                onClick={() => setProductTab(tab.key)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-all ${productTab === tab.key ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {productTab === 'prd' && (
            <div className="rounded-xl border border-gray-200 overflow-hidden">
              <iframe
                src="/nullify_prd.html"
                className="w-full bg-white"
                style={{ height: '80vh', minHeight: '600px' }}
                title="Nullify AI PRD"
              />
            </div>
          )}
          {productTab === 'architecture' && (
            <div className="rounded-xl border border-gray-200 overflow-hidden">
              <iframe
                src="/nullify_architecture.html"
                className="w-full bg-white"
                style={{ height: '80vh', minHeight: '600px' }}
                title="Nullify AI System Architecture"
              />
            </div>
          )}
          {productTab === 'mvp' && (
            <div className="rounded-xl border border-gray-200 overflow-hidden">
              <iframe
                src="/nullify_mvp.html"
                className="w-full bg-white"
                style={{ height: '80vh', minHeight: '600px' }}
                title="Nullify AI MVP Feature Specification"
              />
            </div>
          )}
          {productTab === 'landing' && (
            <div className="rounded-xl border border-gray-200 overflow-hidden">
              <iframe
                src="/nullify_landing.html"
                className="w-full bg-white"
                style={{ height: '80vh', minHeight: '600px' }}
                title="NullifyAI Landing Page"
              />
            </div>
          )}
          {productTab === 'demo' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-gray-200 overflow-hidden">
                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/t7ygTXkEvCM"
                    title="NullifyAI Product Demo"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </div>
              <div className="rounded-xl border border-gray-200 overflow-hidden">
                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/sbhMMS3igas"
                    title="NullifyAI Prototype Demo"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Metrics */}
      <section id="metrics" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-teal-100 rounded-lg">
              <BarChart3 className="w-5 h-5 text-teal-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Metrics</h2>
          </div>
          <div className="rounded-xl border border-gray-200 overflow-hidden">
            <iframe
              src="/nullify_metrics.html"
              className="w-full bg-white"
              style={{ height: '80vh', minHeight: '600px' }}
              title="Nullify AI Success Metrics Dashboard"
            />
          </div>
        </div>
      </section>
      </>
      )}

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full bg-gray-900 text-white shadow-lg flex items-center justify-center transition-all duration-300 hover:bg-gray-700 hover:scale-110 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
}
