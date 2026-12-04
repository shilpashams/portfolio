import { Github, ExternalLink, GitBranch, Star } from 'lucide-react';

const repositories = [
  {
    name: 'product-analytics-dashboard',
    description: 'A real-time analytics dashboard for tracking product metrics, user engagement, and conversion funnels.',
    language: 'TypeScript',
    stars: 48,
    forks: 12,
  },
  {
    name: 'design-system-components',
    description: 'Reusable UI component library built with React and Tailwind CSS, following accessibility best practices.',
    language: 'React',
    stars: 92,
    forks: 24,
  },
  {
    name: 'api-integration-toolkit',
    description: 'A lightweight toolkit for building and managing third-party API integrations with retry logic and rate limiting.',
    language: 'Python',
    stars: 35,
    forks: 8,
  },
  {
    name: 'ml-recommendation-engine',
    description: 'Machine learning-powered recommendation system for e-commerce platforms using collaborative filtering.',
    language: 'Python',
    stars: 67,
    forks: 19,
  },
];

const languageColors: Record<string, string> = {
  TypeScript: 'bg-blue-500',
  React: 'bg-cyan-500',
  Python: 'bg-yellow-500',
  JavaScript: 'bg-amber-400',
};

export default function GitHub() {
  return (
    <section id="github" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">GitHub</h2>
          <div className="w-16 h-1 bg-primary-600 mx-auto rounded-full" />
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Open source projects and contributions that showcase my technical expertise.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {repositories.map((repo) => (
            <div
              key={repo.name}
              className="group p-6 bg-gray-50 rounded-xl border border-gray-100 hover:border-primary-200 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Github className="w-5 h-5 text-gray-700" />
                  <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                    {repo.name}
                  </h3>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-primary-500 transition-colors" />
              </div>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">{repo.description}</p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1.5">
                  <span className={`w-3 h-3 rounded-full ${languageColors[repo.language] || 'bg-gray-400'}`} />
                  {repo.language}
                </span>
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5" />
                  {repo.stars}
                </span>
                <span className="flex items-center gap-1">
                  <GitBranch className="w-3.5 h-3.5" />
                  {repo.forks}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="https://github.com/shilpashams"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-all hover:shadow-lg active:scale-[0.98]"
          >
            <Github className="w-5 h-5" />
            View GitHub Profile
          </a>
        </div>
      </div>
    </section>
  );
}
