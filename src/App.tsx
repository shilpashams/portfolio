import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import ExperiencePage from './components/ExperiencePage';
import Skills from './components/Skills';
import Footer from './components/Footer';
import AdventuresOfDetail from './components/AdventuresOfDetail';
import PredictiveAutoscaleDetail from './components/PredictiveAutoscaleDetail';
import GoverningAgentsDetail from './components/GoverningAgentsDetail';
import AIObservabilityDetail from './components/AIObservabilityDetail';

const hashToPage: Record<string, string> = {
  '#/adventures-of': 'Adventures Of',
  '#/adventures-of-full': 'Adventures Of Full',
  '#/predictive-autoscale': 'Predictive Autoscale',
  '#/predictive-autoscale-full': 'Predictive Autoscale Full',
  '#/nullify-ai': 'NullifyAI',
  '#/nullify-ai-full': 'NullifyAI Full',
  '#/ai-observability': 'Monitor, Optimize & Scale AI Observability',
  '#/experience': 'Experience',
};

const pageToHash: Record<string, string> = Object.fromEntries(
  Object.entries(hashToPage).map(([k, v]) => [v, k])
);

function getPageFromHash(): string | null {
  return hashToPage[window.location.hash] ?? null;
}

function App() {
  const [activePage, setActivePage] = useState<string | null>(getPageFromHash);
  const prevPage = useRef<string | null>(null);

  useEffect(() => {
    const onHashChange = () => setActivePage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: string | null) => {
    if (page && pageToHash[page]) {
      window.location.hash = pageToHash[page];
    } else {
      history.pushState(null, '', window.location.pathname);
      setActivePage(null);
    }
  };

  useLayoutEffect(() => {
    if (activePage !== prevPage.current) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      prevPage.current = activePage;
    }
  }, [activePage]);

  if (activePage === 'Predictive Autoscale') {
    return (
      <PredictiveAutoscaleDetail onBack={() => navigate(null)} />
    );
  }

  if (activePage === 'Predictive Autoscale Full') {
    return (
      <PredictiveAutoscaleDetail onBack={() => navigate(null)} fullView />
    );
  }

  if (activePage === 'Adventures Of') {
    return (
      <AdventuresOfDetail onBack={() => navigate(null)} />
    );
  }

  if (activePage === 'Adventures Of Full') {
    return (
      <AdventuresOfDetail onBack={() => navigate(null)} fullView />
    );
  }

  if (activePage === 'NullifyAI') {
    return (
      <GoverningAgentsDetail onBack={() => navigate(null)} />
    );
  }

  if (activePage === 'NullifyAI Full') {
    return (
      <GoverningAgentsDetail onBack={() => navigate(null)} fullView />
    );
  }

  if (activePage === 'Monitor, Optimize & Scale AI Observability') {
    return (
      <AIObservabilityDetail onBack={() => navigate(null)} />
    );
  }

  if (activePage === 'Experience') {
    return (
      <ExperiencePage onBack={() => navigate(null)} />
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Projects onViewDetails={(title) => navigate(title)} />
      <Skills />
      <Footer />
    </div>
  );
}

export default App;
