import { ArrowLeft, Building2, Calendar, Download, ExternalLink, MapPin } from 'lucide-react';

interface Props {
  onBack: () => void;
}

const experiences = [
  {
    role: 'Senior Product Manager',
    company: 'Microsoft Azure',
    location: 'Seattle, WA',
    period: '2020 - Present',
    description:
      'Leading product strategy for Azure Autoscale, driving the evolution from reactive to predictive scaling. Shipped Predictive Autoscale to GA, reducing customer scaling incidents by 35% and infrastructure costs by 20%.',
    highlights: [
      'Owned end-to-end product lifecycle for cloud infrastructure services',
      'Drove cross-functional alignment across engineering, design, and data science',
      'Conducted 100+ customer interviews to validate product direction',
      'Defined and tracked KPIs across reliability, performance, and cost efficiency',
    ],
  },
  {
    role: 'Product Manager',
    company: 'Microsoft Azure',
    location: 'Seattle, WA',
    period: '2017 - 2020',
    description:
      'Managed Azure compute and scaling products, working closely with enterprise customers to understand pain points and translate them into product improvements.',
    highlights: [
      'Launched schedule-based autoscaling rules for predictable workload patterns',
      'Reduced autoscale configuration errors by 40% through UX improvements',
      'Built partnerships with top Azure customers to co-develop features',
      'Mentored junior PMs and established team product review processes',
    ],
  },
  {
    role: 'Associate Product Manager',
    company: 'Microsoft',
    location: 'Redmond, WA',
    period: '2015 - 2017',
    description:
      'Started in the APM program working across cloud services and developer tools, building foundational skills in customer research, data analysis, and agile delivery.',
    highlights: [
      'Shipped improvements to Azure Portal monitoring dashboards',
      'Conducted market analysis for emerging cloud workload patterns',
      'Collaborated with UX research to run usability studies',
      'Contributed to developer documentation and onboarding flows',
    ],
  },
];

const expertise = [
  'Cloud Infrastructure',
  'Product Strategy',
  'Customer Research',
  'Machine Learning',
  'Autoscaling Systems',
  'Cross-functional Leadership',
  'Data-Driven Decisions',
  'Enterprise SaaS',
];

export default function ExperiencePage({ onBack }: Props) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-gray-900 text-white">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Back to Home</span>
          </button>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Career</h1>
          <p className="text-lg text-gray-300 max-w-2xl leading-relaxed">
            I build products where the problem is real, the stakes are high, and the path forward requires deep customer empathy combined with technical depth.
          </p>
        </div>
      </header>

      {/* Action Tabs */}
      <div className="border-b border-gray-200 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center gap-1 -mb-px">
            <a
              href="#"
              className="flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-gray-600 hover:text-teal-600 border-b-2 border-transparent hover:border-teal-500 transition-all"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-gray-600 hover:text-teal-600 border-b-2 border-transparent hover:border-teal-500 transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              Open in New Tab
            </a>
          </div>
        </div>
      </div>

      {/* Experience Timeline */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-12">
            Experience
          </h2>

          <div className="space-y-0">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`grid md:grid-cols-[240px_1fr] gap-6 md:gap-12 py-10 ${
                  index !== experiences.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                {/* Left column - metadata */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <Building2 className="w-4 h-4" />
                    <span>{exp.company}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                {/* Right column - details */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{exp.role}</h3>
                  <p className="text-gray-600 leading-relaxed mb-5">{exp.description}</p>
                  <ul className="space-y-2">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-600 text-sm">
                        <span className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-1.5 shrink-0" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas of Expertise */}
      <section className="border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6">
            Areas of Expertise
          </h2>
          <div className="flex flex-wrap gap-3">
            {expertise.map((item) => (
              <span
                key={item}
                className="px-4 py-2 bg-gray-50 border border-gray-200 text-gray-700 text-sm font-medium rounded-full"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-gray-50 border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <p className="text-gray-500 text-sm mb-4">Want to work together?</p>
          <button
            onClick={onBack}
            className="text-sm font-medium text-teal-600 hover:text-teal-700 transition-colors underline underline-offset-4"
          >
            Get in touch
          </button>
        </div>
      </section>
    </div>
  );
}
