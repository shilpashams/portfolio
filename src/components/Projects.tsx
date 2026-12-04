import { ExternalLink } from 'lucide-react';

interface Props {
  onViewDetails?: (title: string) => void;
}

const projects = [
  {
    title: 'Predictive Autoscale',
    description: 'An intelligent infrastructure scaling system that uses machine learning to forecast traffic patterns and proactively allocate cloud resources before demand spikes, reducing costs while eliminating downtime.',
    image: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    title: 'Monitor, Optimize & Scale AI Observability',
    description: 'End-to-end AI observability platform that unifies metrics, traces, and logs with machine learning to detect anomalies, optimize resource allocation, and automate scaling decisions across distributed cloud workloads.',
    image: '/adventures-hero.png',
  },
  {
    title: 'NullifyAI',
    description: 'A runtime governance layer for autonomous AI agents — real-time policy enforcement, risk scoring, audit trails, and human-in-the-loop escalation for regulated industries.',
    image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    title: 'Adventures Of',
    description: 'Adventures Of is an AI-powered personalized storybook platform where children become the heroes of their own adventures. Parents upload photos and share interests, allowing AI to generate custom stories and illustrations tailored to each child. With digital, print, and subscription-based adventures, the platform creates engaging reading experiences kids want to revisit.',
    image: '/observability-hero.png',
  },
];

export default function Projects({ onViewDetails }: Props) {
  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Products I Built</h2>
          <div className="w-16 h-1 bg-primary-600 mx-auto rounded-full" />
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            A selection of projects that showcase my technical skills and problem-solving approach.
          </p>
        </div>

        <div className="space-y-24">
          {projects.map((project, index) => {
            const imageFirst = index % 2 === 0;

            return (
              <div
                key={project.title}
                className="group grid md:grid-cols-2 gap-10 lg:gap-16 items-center"
              >
                <div className={`${imageFirst ? 'md:order-1' : 'md:order-2'}`}>
                  <div className="relative overflow-hidden rounded-2xl shadow-lg border border-gray-100 group-hover:shadow-2xl transition-shadow duration-500">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-64 md:h-80 object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                  </div>
                </div>

                <div className={`${imageFirst ? 'md:order-2' : 'md:order-1'}`}>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-700 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <button
                    onClick={() => onViewDetails?.(project.title)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-all duration-200 hover:shadow-lg active:scale-[0.98]"
                  >
                    View Details
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
