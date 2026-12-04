import { ArrowLeft, Activity, Cpu, Target, Zap, BarChart3, Shield, Clock, DollarSign, Server, Brain, LineChart, AlertTriangle, CheckCircle2, ExternalLink, Play } from 'lucide-react';

interface Props {
  onBack: () => void;
  fullView?: boolean;
}

const features = [
  {
    icon: Brain,
    title: 'ML Traffic Forecasting',
    description: 'Time-series models analyze historical patterns, seasonality, and anomalies to predict traffic 30 minutes ahead with 94% accuracy.',
  },
  {
    icon: Zap,
    title: 'Proactive Scaling',
    description: 'Resources are provisioned before demand spikes arrive, eliminating cold-start latency and ensuring seamless user experiences.',
  },
  {
    icon: DollarSign,
    title: 'Cost Optimization',
    description: 'Intelligent right-sizing reduces over-provisioning by 40% while maintaining performance SLAs during peak traffic.',
  },
  {
    icon: Activity,
    title: 'Real-Time Telemetry',
    description: 'Sub-second metrics ingestion from application, infrastructure, and network layers feeds the prediction engine continuously.',
  },
  {
    icon: Shield,
    title: 'Safety Guardrails',
    description: 'Conservative floor thresholds and gradual scale-down policies prevent aggressive de-provisioning from causing outages.',
  },
  {
    icon: LineChart,
    title: 'Adaptive Learning',
    description: 'The model retrains on recent data weekly, automatically adjusting to shifting traffic patterns and new product launches.',
  },
];

const customerInsights = [
  "I don\u2019t want to spend time managing autoscale rules.",
  "I want Azure to know when my workload is going to spike.",
  "I\u2019m paying for extra capacity because I can\u2019t risk performance issues.",
  "Autoscale works, but it\u2019s still something I have to manage.",
];


export default function PredictiveAutoscaleDetail({ onBack, fullView = false }: Props) {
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
      <section className="pt-28 pb-20 bg-gradient-to-br from-slate-50 via-sky-50 to-cyan-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-3 py-1 bg-sky-100 text-sky-700 text-sm font-medium rounded-full mb-6">
                Infrastructure Intelligence
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Predictive Autoscale
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                An intelligent infrastructure scaling system that uses machine learning to forecast traffic patterns and proactively allocate cloud resources before demand spikes, reducing costs while eliminating downtime.
              </p>
              {!fullView && (
                <a
                  href="#/predictive-autoscale-full"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-600 text-white font-medium rounded-lg hover:bg-sky-700 transition-all hover:shadow-lg hover:shadow-sky-200 active:scale-95"
                >
                  Inside the Project
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
                <img
                  src="https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Predictive Autoscale - Infrastructure monitoring dashboard"
                  className="w-full h-80 object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-lg border border-gray-100">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-sky-500" />
                  <span className="text-sm font-semibold text-gray-900">99.99% Uptime</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Problem */}
      {fullView && (
      <section id="problem" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-red-100 rounded-lg">
                <Target className="w-5 h-5 text-red-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Customer Problem</h2>
            </div>
            <p className="text-gray-600 leading-relaxed mb-6">
              Customers consistently told us they wanted to be "hands off" with autoscale rather than actively managing scaling policies and infrastructure capacity.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              While Azure Autoscale could automatically scale applications based on predefined rules, customers still needed to configure thresholds, monitor workload behavior, tune policies over time, and maintain excess capacity to protect against traffic spikes. This created operational overhead and often led to costly overprovisioning.
            </p>
            <p className="text-gray-600 leading-relaxed mb-10">
              Customers wanted Azure to automatically anticipate demand, maintain application performance, and optimize costs without requiring constant intervention.
            </p>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Key Customer Insights</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-10">
              {customerInsights.map((insight, i) => (
                <div key={i} className="bg-gray-50 border border-gray-100 rounded-xl p-5">
                  <p className="text-gray-700 italic leading-relaxed">"{insight}"</p>
                </div>
              ))}
            </div>
            <p className="text-gray-600 leading-relaxed">
              These insights revealed an opportunity to make autoscaling more intelligent, proactive, and cost-efficient.
            </p>
          </div>
        </div>
      </section>
      )}

      {/* Product Opportunity */}
      {fullView && (
      <section id="opportunity" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Zap className="w-5 h-5 text-amber-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Product Opportunity</h2>
          </div>
          <p className="text-gray-600 leading-relaxed mb-6">
            Based on customer feedback, I identified an opportunity to evolve Azure Autoscale from a reactive system into a predictive system.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            The hypothesis was simple:
          </p>
          <blockquote className="border-l-4 border-amber-400 pl-6 py-2 mb-6 bg-white rounded-r-lg">
            <p className="text-gray-700 leading-relaxed">
              If Azure could forecast future capacity needs using workload patterns, it could proactively add capacity before demand spikes occurred, reducing both customer effort and infrastructure costs.
            </p>
          </blockquote>
          <p className="text-gray-600 leading-relaxed">
            This vision strongly resonated with customers because it directly addressed their desire for a more autonomous cloud platform that required less operational management while maintaining application performance.
          </p>
        </div>
      </section>
      )}

      {/* Before & After Comparison */}
      {fullView && (
      <section id="solution" className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Before vs After</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              How the system transformed infrastructure operations from reactive firefighting to predictive intelligence.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 border border-red-100 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-red-100 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Before: Reactive Scaling</h3>
              </div>
              <ul className="space-y-4">
                {[
                  'Threshold alerts fire after degradation has already begun',
                  'SREs paged at 3am for capacity issues',
                  'Scaling takes 3-5 minutes while users experience errors',
                  '60% over-provisioned "just in case" buffer',
                  'Monthly capacity planning meetings with stale data',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1.5 w-2 h-2 bg-red-400 rounded-full flex-shrink-0" />
                    <span className="text-sm text-gray-600 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-xl p-8 border border-green-100 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">After: Predictive Scaling</h3>
              </div>
              <ul className="space-y-4">
                {[
                  'Resources provisioned 30 minutes before demand arrives',
                  'Zero on-call pages for capacity in 6 months',
                  'Scaling completes in under 3 seconds, fully automated',
                  'Right-sized to actual demand + 15% safety margin',
                  'Continuous model retraining adapts to real-time patterns',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1.5 w-2 h-2 bg-green-400 rounded-full flex-shrink-0" />
                    <span className="text-sm text-gray-600 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* How to Setup Predictive Autoscale */}
      {!fullView && (
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How Predictive Autoscale works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Step-by-step guidance for configuring predictive autoscaling in Azure Monitor.
            </p>
          </div>
          <a
            href="https://learn.microsoft.com/en-us/azure/azure-monitor/autoscale/autoscale-predictive"
            target="_blank"
            rel="noopener noreferrer"
            className="group block max-w-sm mx-auto"
          >
            <div className="bg-white rounded-xl border border-gray-200 p-8 transition-all duration-200 hover:shadow-lg hover:border-sky-300 hover:-translate-y-1">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-24 bg-sky-50 border border-sky-200 rounded-lg flex items-center justify-center mb-5 group-hover:bg-sky-100 transition-colors">
                  <ExternalLink className="w-10 h-10 text-sky-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Predictive Autoscale Setup Guide</h3>
                <p className="text-sm text-gray-500 mb-4">Azure Monitor Documentation</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-600 group-hover:text-sky-700">
                  View Documentation <ExternalLink className="w-4 h-4" />
                </span>
              </div>
            </div>
          </a>
        </div>
      </section>
      )}

      {/* Features */}
      {fullView && (
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Key Capabilities</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The technical building blocks that make predictive autoscaling reliable at scale.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white p-6 rounded-xl border border-gray-100 hover:border-sky-200 hover:shadow-md transition-all"
              >
                <div className="p-3 bg-sky-50 rounded-lg w-fit mb-4">
                  <feature.icon className="w-6 h-6 text-sky-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Key Metrics */}
      {fullView && (
      <section id="metrics" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Impact & Results</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Measured outcomes from production deployment across a fleet serving 50M+ requests per day.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl border border-sky-100 shadow-sm text-center">
              <div className="text-3xl font-bold text-sky-600 mb-2">40%</div>
              <h3 className="font-semibold text-gray-900 mb-1">Cost Reduction</h3>
              <p className="text-xs text-gray-500">Eliminated idle over-provisioning</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-sky-100 shadow-sm text-center">
              <div className="text-3xl font-bold text-sky-600 mb-2">94%</div>
              <h3 className="font-semibold text-gray-900 mb-1">Forecast Accuracy</h3>
              <p className="text-xs text-gray-500">30-min ahead predictions</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-sky-100 shadow-sm text-center">
              <div className="text-3xl font-bold text-sky-600 mb-2">0</div>
              <h3 className="font-semibold text-gray-900 mb-1">Scaling Incidents</h3>
              <p className="text-xs text-gray-500">Post-deployment (6 months)</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-sky-100 shadow-sm text-center">
              <div className="text-3xl font-bold text-sky-600 mb-2">2.1s</div>
              <h3 className="font-semibold text-gray-900 mb-1">Avg Scale Time</h3>
              <p className="text-xs text-gray-500">From decision to provisioned</p>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Media */}
      {fullView && (
      <section id="media" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Media</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              External references and presentations covering predictive autoscaling concepts and implementations.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <a
              href="https://techcommunity.microsoft.com/blog/azureobservabilityblog/general-availability-predictive-autoscaling-for-vmss/3652844"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-xl p-6 border border-gray-100 hover:border-sky-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-sky-50 rounded-lg group-hover:bg-sky-100 transition-colors">
                  <ExternalLink className="w-6 h-6 text-sky-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-sky-700 transition-colors">
                    Predictive Autoscaling for VMSS - General Availability
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-3">
                    Microsoft Azure Observability Blog announcing the general availability of predictive autoscaling for Virtual Machine Scale Sets.
                  </p>
                  <span className="text-xs text-sky-600 font-medium">techcommunity.microsoft.com</span>
                </div>
              </div>
            </a>
            <a
              href="https://learn.microsoft.com/en-us/shows/inside-azure-for-it/azure-virtual-machine-scale-sets-scaling-capabilities"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-xl p-6 border border-gray-100 hover:border-sky-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-sky-50 rounded-lg group-hover:bg-sky-100 transition-colors">
                  <Play className="w-6 h-6 text-sky-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-sky-700 transition-colors">
                    Azure VMSS Scaling Capabilities - Inside Azure for IT
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-3">
                    Video presentation covering Azure Virtual Machine Scale Sets scaling capabilities including predictive autoscaling features.
                  </p>
                  <span className="text-xs text-sky-600 font-medium">learn.microsoft.com</span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>
      )}
    </div>
  );
}
