import { Lightbulb, Cpu } from 'lucide-react';

const skills = [
  'Product Strategy',
  'Product-led Growth',
  '0->1 Products',
  'Product Builder',
  'Customer Discovery',
  'Cross Functional Execution',
];

const technicalStack = [
  'AI & Agentic Workflows',
  'RAG',
  'AI Prototyping',
];

const columns = [
  {
    icon: Lightbulb,
    title: 'Skills',
    items: skills,
    accent: 'text-sky-600',
    bg: 'bg-sky-50',
    border: 'border-sky-100',
    dot: 'bg-sky-400',
  },
  {
    icon: Cpu,
    title: 'Technical Stack',
    items: technicalStack,
    accent: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
    dot: 'bg-emerald-400',
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Skills
          </h2>
          <div className="w-16 h-1 bg-primary-600 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {columns.map((col) => (
            <div
              key={col.title}
              className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className={`p-2.5 rounded-xl ${col.bg}`}>
                  <col.icon className={`w-5 h-5 ${col.accent}`} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">{col.title}</h3>
              </div>
              <ul className="space-y-4">
                {col.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className={`mt-2 w-2 h-2 rounded-full ${col.dot} flex-shrink-0`} />
                    <span className="text-gray-700 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
