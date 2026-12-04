import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowUp, BookOpen, Sparkles, Users, Palette, Printer, RefreshCw, Target, TrendingUp, Heart, Shield, Zap, Play, Rocket, AlertTriangle, Clock, XCircle, DollarSign, Brain, BarChart3, Search, Crosshair, FileText, Package, Lightbulb, MessageCircle, UserCheck, ExternalLink } from 'lucide-react';

interface Props {
  onBack: () => void;
  fullView?: boolean;
}

const features = [
  {
    icon: Sparkles,
    title: 'AI-Generated Stories',
    description: 'Custom narratives crafted by AI, placing your child as the hero of every adventure with personalized plot lines.',
  },
  {
    icon: Palette,
    title: 'Custom Illustrations',
    description: 'AI-generated artwork that matches each story scene, featuring your child\'s likeness throughout the book.',
  },
  {
    icon: Users,
    title: 'Personalized Characters',
    description: 'Upload photos and share interests to create characters that truly represent your child in every story.',
  },
  {
    icon: Printer,
    title: 'Print & Digital Formats',
    description: 'Enjoy stories digitally on any device or order beautifully printed hardcover books delivered to your door.',
  },
  {
    icon: RefreshCw,
    title: 'Subscription Adventures',
    description: 'Monthly story subscriptions that grow with your child, adapting themes and complexity over time.',
  },
  {
    icon: BookOpen,
    title: 'Interactive Reading',
    description: 'Engaging digital reading experience with animations, sound effects, and interactive story elements.',
  },
];

const problemPoints = [
  'Generic children\'s books don\'t capture a child\'s unique personality or interests',
  'Finding age-appropriate, engaging content tailored to specific children is difficult',
  'Traditional personalized books are expensive and offer limited customization',
  'Children lose interest in books where they can\'t see themselves in the story',
];

const featureSpecs = [
  {
    id: 1, num: 'F1', name: 'Photo Upload & AI Character Pipeline', cat: 'Core', priority: 'Must-Have',
    desc: 'Fine-tuned Stable Diffusion generates consistent child likeness from 2-3 parent photos. The technical moat -- no incumbent offers this.',
    metrics: [{ l: 'Generation', v: '< 90 sec' }, { l: 'Likeness approval', v: '>= 80%' }, { l: 'Pages', v: '12-16 illus.' }, { l: 'Photo purge', v: '24-hr default' }],
    stories: [
      {
        tab: 'Story 1.1 - Upload & preview',
        hero: 'As a parent with a child aged 3-10, I want to upload 2-3 photos and see a character preview before I pay, so that I can verify the likeness before committing.',
        gwt: [
          { g: 'Parent is on the photo upload screen', w: 'They drag-and-drop 2 JPG files (min 400x400px)', t: 'Progress bar shows; within 90 sec a 3-illustration character preview appears' },
          { g: 'Parent uploads a file larger than 10MB', w: 'They attempt to proceed', t: "Inline error: 'This photo is too large. Please use a photo under 10MB.' File removed from queue." },
          { g: 'Parent uploads only 1 photo', w: 'They attempt to proceed to intake', t: "Non-blocking warning: 'Adding a second photo helps. You can continue with one.' Proceed stays active." },
        ],
        ac: ['Upload accepts JPG, PNG, HEIC; rejects PDF, GIF, SVG with clear error', 'File size limit: 10MB per photo; 25MB total', 'Min resolution 400x400px -- lower triggers advisory (non-blocking)', '1 photo minimum to proceed; 2-3 recommended', 'Preview shows 3 sample illustrations within 90 sec', "Preview includes 'Looks good' and 'Retake photos' options", 'Photos stored AES-256; purge_at = created_at + 24h', 'COPPA consent checkbox required before photos accepted'],
      },
      {
        tab: 'Story 1.2 - Retake photos',
        hero: "As a parent whose character preview doesn't look right, I want to retake photos without losing my intake data, so that I don't have to start over entirely.",
        gwt: [
          { g: 'Parent has completed intake and dislikes preview', w: "They click 'Retake photos'", t: 'Only the photo upload step is shown; all intake data (name, age, interest) is preserved in session state' },
          { g: 'Parent uploads new photos and regeneration completes', w: 'New preview is shown', t: 'New character preview replaces the old; parent proceeds without re-entering intake data' },
        ],
        ac: ['Photo replacement available at any point before payment', 'Intake form data persists across retakes (session/local state)', 'Regeneration uses same intake data -- only photos change', 'Parent can retake up to 5 times without penalty', "After 3 failed regeneration attempts: 'Having trouble -- try a different photo' + support link"],
      },
    ],
  },
  {
    id: 2, num: 'F2', name: 'Story Intake Form & Template Engine', cat: 'Core', priority: 'Must-Have',
    desc: "Five-question intake maps the child's interests to one of 5 story templates. Interest-driven narrative -- not name-swap -- is the core differentiator.",
    metrics: [{ l: 'Questions', v: '5 (3 required)' }, { l: 'Templates MVP', v: '5 stories' }, { l: 'Completion target', v: '< 3 min' }, { l: 'Auto-save', v: 'Every 10 sec' }],
    stories: [
      {
        tab: 'Story 2.1 - Complete intake',
        hero: "As a parent completing the form, I want to answer 5 questions in under 3 minutes with immediate validation, so that I don't abandon the form mid-way.",
        gwt: [
          { g: 'Parent has approved character preview', w: 'They reach the intake form', t: 'All 5 questions visible on a single scrollable screen -- no pagination' },
          { g: 'Parent skips Q4 and Q5 (both optional) and clicks Continue', w: 'System validates', t: 'Q4 and Q5 accepted blank; only Q1, Q2, Q3 validated as required' },
          { g: "Parent submits freetext interest 'My child loves volcanoes'", w: 'System maps the input', t: "'Volcanoes' matched to 'Planet Explorer' via fuzzy match; parent not asked to choose again" },
        ],
        ac: ['Single scrollable screen -- no pagination or modals', 'Q1 name: required, letters/hyphens/spaces, max 30 chars', 'Q2 age: required picker 2-12, defaults to 6', "Q3 interest: dropdown (10 options) + 'Something else' freetext", 'Q4 favourite thing: optional, 50 char max', 'Q5 avoid: optional, 100 char + pre-set chip suggestions', 'Form auto-saves to session every 10 seconds', 'Inline validation on blur -- not on submit', "CTA 'Generate my book' disabled until Q1/Q2/Q3 complete", 'Time-to-complete < 3 min for 80% of users (PostHog)'],
      },
    ],
  },
  {
    id: 3, num: 'F3', name: 'Digital Book Viewer & Delivery', cat: 'Core', priority: 'Must-Have',
    desc: 'Parent receives a beautiful full-screen book viewer within 5 minutes of payment. Tablet-first, PDF download, persistent shareable link -- no app install needed.',
    metrics: [{ l: 'Delivery target', v: '< 5 min p95' }, { l: 'Primary device', v: 'Tablet' }, { l: 'Formats', v: 'Viewer + PDF' }, { l: 'Sharing', v: 'No login needed' }],
    stories: [
      {
        tab: 'Story 3.1 - Receive book',
        hero: "As a parent who has just paid, I want to receive the book within 5 minutes in a full-screen viewer, so that I can show my child immediately while we're still in the moment.",
        gwt: [
          { g: 'Parent completes Stripe checkout', w: 'Payment is confirmed', t: "Redirected to 'Your book is being created...' screen with progress indicator and < 5 min ETA" },
          { g: 'Book generation completes and webhook fires', w: 'Tab is still open', t: 'Parent\'s tab auto-updates to book viewer -- no manual refresh; email with link also sent' },
        ],
        ac: ['Progress screen polls /api/book/status every 10 seconds', 'Book viewer auto-updates on completion -- no refresh', 'Full-screen viewer with page-flip animation, swipe gesture', 'Left/right arrows on desktop, swipe on touch, page indicator (3 of 14)', "First page: cover with child's name + character illustration", 'Viewer URL is persistent and shareable (e.g. /book/[bookId])', 'PDF download button always visible', 'Email delivery within 2 min of completion via SendGrid', 'If generation > 10 min: email with apology + ETA; Sentry alert'],
      },
      {
        tab: 'Story 3.2 - Share with family',
        hero: 'As a parent, I want to share a link grandparents can read without an account, so that the whole family can enjoy the book without friction.',
        gwt: [
          { g: "Parent clicks 'Share book'", w: 'Sharing modal appears', t: 'Short link generated and copyable; WhatsApp and email share buttons present' },
          { g: 'Grandparent opens shared link without an account', w: 'They access the viewer', t: "Full book readable; soft CTA at bottom: 'Make a book for your grandchild' -- no login required" },
        ],
        ac: ['Share link unique per book, persistent, does not expire', 'No login required to read a shared book', 'Shared viewer is the same full-screen reading experience', "Footer CTA: 'Make a book for your child'", 'Parent can revoke share link from account dashboard', 'Share link tracks opens (PostHog: shared_book_opened) -- no PII stored'],
      },
    ],
  },
  {
    id: 4, num: 'F4', name: 'Subscription & Character Continuity', cat: 'Core', priority: 'Must-Have',
    desc: 'Monthly adventures for the same character -- no re-intake needed. The subscription is the retention engine and the switching cost no competitor can match.',
    metrics: [{ l: 'Price', v: '$8-10/mo' }, { l: 'Target churn', v: '< 18%/mo' }, { l: 'Offer timing', v: 'Post-delivery' }, { l: 'Cancel max', v: '2 clicks' }],
    stories: [
      {
        tab: 'Story 4.1 - Subscribe',
        hero: "As a parent who just read the first book with their child, I want to subscribe to monthly adventures without re-entering details, so that the character's story continues effortlessly.",
        gwt: [
          { g: 'Parent opens viewer and reads to the final page', w: 'Last page is displayed for 3 seconds', t: "Full-screen end-card: '[Name]'s next adventure is waiting. Subscribe for $8/month.' Prominent CTA." },
          { g: "Parent clicks 'Subscribe'", w: 'Stripe subscription checkout loads', t: "Payment in < 3 clicks (Apple/Google Pay); confirmation: 'First adventure arriving on [date]'" },
          { g: "Subscriber's monthly renewal date arrives", w: 'System auto-generates new book', t: "Email: '[Name]'s new adventure is ready!' Same character profile; different template from previous month" },
        ],
        ac: ['Subscription end-card appears after last page AND in Day 2 post-purchase email', 'Subscribe: single Stripe Checkout session for recurring price', 'No new intake form -- existing profile reused', 'Monthly auto-generation starts 3 days before billing date', 'System never repeats same template back-to-back', "Parent email 3 days before delivery: 'Next adventure almost ready'", "Parent can update child's interests at any time; applies next month", 'Cancel in <= 2 clicks from account settings -- no dark patterns', "On cancel: 'Pause instead?' offer (1-3 months) before confirmation", 'Win-back email at day 30 post-cancellation'],
      },
      {
        tab: 'Story 4.2 - Cancel gracefully',
        hero: 'As a parent who wants to cancel, I want to do so in 2 clicks without guilt, so that I leave with a positive impression and my book library intact.',
        gwt: [
          { g: 'Parent navigates to Account Settings > Subscription', w: "They click 'Cancel subscription'", t: "Modal: 'Are you sure? [Name]'s adventures are saved forever.' Buttons: 'Pause instead' and 'Yes, cancel'" },
          { g: "Parent clicks 'Yes, cancel'", w: 'Stripe subscription is cancelled', t: 'Confirmation email sent; all past books remain accessible; win-back email queued for day 30' },
        ],
        ac: ['2 clicks maximum from Account Settings', 'No confirmation page loops, no forced reason selection', 'Stripe cancelled immediately; access continues to end of billing period', 'Pause option: skip 1, 2, or 3 months', 'All purchased books permanently accessible post-cancellation', "Cancellation email: 'Your [N] adventures are saved in your library forever'"],
      },
    ],
  },
  {
    id: 5, num: 'F5', name: 'Free Snippet Lead Magnet', cat: 'Growth', priority: 'Should-Have',
    desc: 'Top-of-funnel conversion tool. Name + interest -> 3-page story preview in 60 seconds. No account, no photos, no payment. Target: 8-12% snippet-to-paid CVR.',
    metrics: [{ l: 'Fields required', v: '2 only' }, { l: 'Generation', v: '< 60 sec p95' }, { l: 'Rate limit', v: '3/hr per IP' }, { l: 'Target CVR', v: '8-12%' }],
    stories: [
      {
        tab: 'Story 5.1 - Preview before buying',
        hero: 'As a prospective parent, I want a 3-page story preview in 60 seconds without an account, so that I can evaluate quality before spending money.',
        gwt: [
          { g: 'Visitor lands on homepage', w: 'They see the snippet tool hero section', t: "Two visible fields: 'Child's name' and 'What are they into?' + prominent 'Create free preview' button" },
          { g: "Visitor fills name and interest and clicks 'Create free preview'", w: 'System generates snippet', t: 'Viewer opens in < 60 sec with watermark; purchase CTA visible on every preview page' },
          { g: 'Visitor completes snippet and sees last preview page', w: 'They finish reading', t: "Full-screen CTA: 'See the full 14-page adventure for $15. Add photos to make [name] the illustrated hero.'" },
        ],
        ac: ['Two fields only: name + interest dropdown. No photos, no account, no payment.', 'Rate limit: 3/hr per IP (Redis TTL). 4th attempt shows purchase CTA instead', 'Generation < 60 seconds for 95th percentile', "Preview watermark: 'Preview -- Add photos to see [name] as the hero'", 'Email capture: optional, shown after snippet loads -- not gated', 'Optional email is single opt-in; GDPR-compliant unsubscribe', 'Purchase CTA persistent on all 3 preview pages and as end-card', 'Snippet viewer URL is shareable (no login required)', 'Conversion tracked: PostHog snippet_cta_clicked'],
      },
    ],
  },
  {
    id: 6, num: 'F6', name: 'Classroom Bulk Ordering Tool', cat: 'Growth', priority: 'Should-Have',
    desc: 'Teacher submits a class list; 25-35 personalised books generated in < 24 hrs. Every physical book contains a parent referral code -- the zero-CAC acquisition flywheel.',
    metrics: [{ l: 'Package price', v: '$2,999/class' }, { l: 'Batch size', v: 'Up to 35' }, { l: 'Processing', v: '< 24 hrs' }, { l: 'Parent CVR target', v: '> 20%' }],
    stories: [
      {
        tab: 'Story 6.1 - Educator bulk order',
        hero: 'As a K-3 teacher, I want to submit my class list and receive 25 personalised books without creating each one manually, so that every student gets a story featuring them.',
        gwt: [
          { g: 'Educator has an active school account', w: 'They navigate to the Classroom tool', t: "Two options: 'Import CSV' and 'Add students manually'; downloadable CSV template provided" },
          { g: 'Educator uploads a valid CSV (name, age, interest per row)', w: 'System validates', t: 'Preview table shows all 25 students with matched story template; errors highlighted row-by-row' },
          { g: "Educator approves preview and clicks 'Generate all books'", w: 'Batch job is queued', t: 'Confirmation email with ETA (< 24 hrs); dashboard shows per-student generation progress' },
        ],
        ac: ['CSV format: student_name, age, primary_interest, favourite_thing (opt), avoid (opt)', 'Max 35 students per batch', 'Row-level error reporting before generation -- teacher fixes inline', 'Books use curated character library (no parent photos -- bulk format)', 'Each book contains parent insert with unique referral code per school/teacher', 'Referral codes tracked: code -> school -> teacher -> student book', 'Educator dashboard: per-student status (queued / generating / complete / failed)', 'Digital: ZIP download with all PDFs named by student', 'Print: bulk Printful order if educator provides home addresses', 'Educator invoiced separately (Stripe invoice, net-30)'],
      },
    ],
  },
];

export default function AdventuresOfDetail({ onBack, fullView = false }: Props) {
  const [discoveryTab, setDiscoveryTab] = useState<'proof' | 'hypothesis' | 'community' | 'personas'>('proof');
  const [activeFeature, setActiveFeature] = useState<number | null>(null);
  const [activeStory, setActiveStory] = useState(0);
  const [productTab, setProductTab] = useState<'prd' | 'mvp' | 'architecture' | 'demo'>('prd');
  const [prdSection, setPrdSection] = useState<string>('s1');
  const [metricsTab, setMetricsTab] = useState<'business' | 'technical'>('business');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 600);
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
      <section className="pt-28 pb-20 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-3 py-1 bg-amber-100 text-amber-700 text-sm font-medium rounded-full mb-6">
                AI-Powered Storytelling
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Adventures Of
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                An AI-powered personalized storybook platform where children become the heroes of their own adventures. Parents upload photos and share interests, allowing AI to generate custom stories and illustrations tailored to each child.
              </p>
              {!fullView && (
                <a
                  href="#/adventures-of-full"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-amber-600 text-white font-medium rounded-lg hover:bg-amber-700 transition-all hover:shadow-lg hover:shadow-amber-200 active:scale-95"
                >
                  Inside the Project
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/1yFahXuHIss?rel=0"
                    title="Adventures Of - Demo Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo */}
      {!fullView && (
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Play className="w-5 h-5 text-amber-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Demo</h2>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200">
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/KpXDpGE9_eU?rel=0"
                title="Adventures Of - Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
      )}


      {/* Section Navigation Tabs */}
      {fullView && (
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
            {[
              { label: 'Problem', target: 'problem' },
              { label: 'Market Gap', target: 'market-gap' },
              { label: 'Competitive Analysis', target: 'competitive-analysis' },
              { label: 'Customer Discovery', target: 'customer-discovery' },
              { label: 'Product', target: 'product' },
              { label: 'Metrics', target: 'metrics' },
              { label: 'Future Roadmap', target: 'future-roadmap' },
            ].map((tab) => (
              <button
                key={tab.target}
                onClick={() => document.getElementById(tab.target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg whitespace-nowrap transition-colors"
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>
      )}

      {fullView && (<>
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
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Lightbulb className="w-5 h-5 text-amber-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Why Now</h2>
          </div>
          <p className="text-gray-600 max-w-5xl mb-10 leading-relaxed">
            With the personalized children's book market projected to exceed $1 billion, merging AI technology with storytelling presents a timely opportunity. This venture capitalizes on the demand for affordable, personalized children's products, fostering a unique reading experience.
          </p>
          <div className="bg-white rounded-xl border border-amber-100 p-6 shadow-sm mb-8">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 bg-amber-400 rounded-full flex-shrink-0" />
                <span className="text-sm text-gray-600">Generative AI has matured enough to produce high-quality, safe content for children at scale</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 bg-amber-400 rounded-full flex-shrink-0" />
                <span className="text-sm text-gray-600">Print-on-demand infrastructure makes physical book delivery economically viable at low volumes</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 bg-amber-400 rounded-full flex-shrink-0" />
                <span className="text-sm text-gray-600">Screen-time concerns are driving parents toward interactive reading experiences over passive media</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 bg-amber-400 rounded-full flex-shrink-0" />
                <span className="text-sm text-gray-600">Existing competitors offer static templates with minimal AI integration, leaving a gap for truly dynamic personalization</span>
              </div>
            </div>
          </div>

          {/* Timing Risks */}
          <div className="bg-white rounded-xl border border-red-100 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Timing Risks</h3>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-1.5 w-2 h-2 bg-red-400 rounded-full flex-shrink-0" />
              <div>
                <span className="text-sm font-semibold text-gray-900">Competitive Response</span>
                <p className="text-sm text-gray-600 leading-relaxed mt-1">
                  Incumbents may adopt similar AI technologies, increasing competition and potentially lowering margins.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1. Market Gap */}
      <section id="market-gap" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Search className="w-5 h-5 text-amber-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Market Gap</h2>
          </div>

          {/* Underserved Customer Segments */}
          <div className="mb-12">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Underserved Customer Segments</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Educational institutions</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Personalized books offer significant engagement potential for classrooms, yet the market lacks tailored B2B sales strategies. There's a notable opportunity in providing stories that integrate with curricula, offered at bulk rates to schools and districts.
                </p>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Special needs children</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  There's a substantial gap in personalized stories that cater to children with special needs such as ADHD and autism. Existing products don't adequately address these children's specific experiences and learning requirements.
                </p>
              </div>
            </div>
          </div>

          {/* Feature Gaps */}
          <div className="mt-12">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Feature Gaps</h3>
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <h4 className="font-semibold text-gray-900 mb-2">Cultural representation</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                There's a need for more culturally diverse stories that reflect various family structures and backgrounds. Current offerings don't fully meet this demand, providing an opportunity for specialized content that resonates with diverse audiences.
              </p>
            </div>
          </div>

          {/* Integration Opportunities */}
          <div className="mt-12">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Integration Opportunities</h3>
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <h4 className="font-semibold text-gray-900 mb-2">Educational partnerships</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Partnering with educational institutions can open significant channels for expansion, offering personalized stories as part of literacy and engagement tools within the classroom environment.
              </p>
            </div>
          </div>

          {/* Differentiation Levers */}
          <div className="mt-12">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Differentiation Levers</h3>
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <h4 className="font-semibold text-gray-900 mb-2">Subscription-based models</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Implementing a subscription service for continuous engagement through new stories can solidify customer relationships and increase lifetime value, offering a competitive edge in market retention.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Competitive Analysis */}
      <section id="competitive-analysis" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Crosshair className="w-5 h-5 text-orange-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Competitive Analysis</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden text-sm">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="text-left px-4 py-3 font-semibold">Company</th>
                  <th className="text-left px-4 py-3 font-semibold">Personalization depth</th>
                  <th className="text-center px-4 py-3 font-semibold">Price</th>
                  <th className="text-center px-4 py-3 font-semibold">Photo likeness</th>
                  <th className="text-center px-4 py-3 font-semibold">Subscription</th>
                  <th className="text-center px-4 py-3 font-semibold">Schools</th>
                  <th className="text-center px-4 py-3 font-semibold">Type</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr className="bg-amber-50/50 font-medium">
                  <td className="px-4 py-3 text-amber-800 font-semibold">Adventures Of</td>
                  <td className="px-4 py-3 text-amber-700">Deep AI — photo + interests + narrative</td>
                  <td className="px-4 py-3 text-center text-amber-700">$15 digital</td>
                  <td className="px-4 py-3 text-center text-amber-700">Yes (fine-tuned)</td>
                  <td className="px-4 py-3 text-center text-amber-700">$8/mo</td>
                  <td className="px-4 py-3 text-center text-amber-700">Core GTM</td>
                  <td className="px-4 py-3 text-center text-amber-700">YOU</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-gray-900 font-medium">Wonderbly</td>
                  <td className="px-4 py-3 text-gray-600">Name swap only</td>
                  <td className="px-4 py-3 text-center text-gray-600">$25–35</td>
                  <td className="px-4 py-3 text-center text-gray-600">No</td>
                  <td className="px-4 py-3 text-center text-gray-600">No</td>
                  <td className="px-4 py-3 text-center text-gray-600">No</td>
                  <td className="px-4 py-3 text-center text-gray-600">Direct rival</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-gray-900 font-medium">I See Me!</td>
                  <td className="px-4 py-3 text-gray-600">Name + physical traits</td>
                  <td className="px-4 py-3 text-center text-gray-600">$35–45</td>
                  <td className="px-4 py-3 text-center text-gray-600">No</td>
                  <td className="px-4 py-3 text-center text-gray-600">No</td>
                  <td className="px-4 py-3 text-center text-gray-600">No</td>
                  <td className="px-4 py-3 text-center text-gray-600">Direct rival</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-gray-900 font-medium">Hooray Heroes</td>
                  <td className="px-4 py-3 text-gray-600">Photo template insertion</td>
                  <td className="px-4 py-3 text-center text-gray-600">$35–55</td>
                  <td className="px-4 py-3 text-center text-gray-600">Template only</td>
                  <td className="px-4 py-3 text-center text-gray-600">No</td>
                  <td className="px-4 py-3 text-center text-gray-600">No</td>
                  <td className="px-4 py-3 text-center text-gray-600">Direct rival</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-gray-900 font-medium">Story Bug</td>
                  <td className="px-4 py-3 text-gray-600">Name + themes</td>
                  <td className="px-4 py-3 text-center text-gray-600">$16–20</td>
                  <td className="px-4 py-3 text-center text-gray-600">No</td>
                  <td className="px-4 py-3 text-center text-gray-600">Limited</td>
                  <td className="px-4 py-3 text-center text-gray-600">No</td>
                  <td className="px-4 py-3 text-center text-gray-600">Direct rival</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-gray-900 font-medium">Etsy creators</td>
                  <td className="px-4 py-3 text-gray-600">Variable</td>
                  <td className="px-4 py-3 text-center text-gray-600">$8–25</td>
                  <td className="px-4 py-3 text-center text-gray-600">Sometimes</td>
                  <td className="px-4 py-3 text-center text-gray-600">No</td>
                  <td className="px-4 py-3 text-center text-gray-600">No</td>
                  <td className="px-4 py-3 text-center text-gray-600">Indirect</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-gray-900 font-medium">AI wrapper apps</td>
                  <td className="px-4 py-3 text-gray-600">Prompt-driven, inconsistent</td>
                  <td className="px-4 py-3 text-center text-gray-600">$0–10</td>
                  <td className="px-4 py-3 text-center text-gray-600">Inconsistent</td>
                  <td className="px-4 py-3 text-center text-gray-600">Some</td>
                  <td className="px-4 py-3 text-center text-gray-600">No</td>
                  <td className="px-4 py-3 text-center text-gray-600">Emerging threat</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-gray-900 font-medium">Storybird / Book Creator</td>
                  <td className="px-4 py-3 text-gray-600">DIY tools only</td>
                  <td className="px-4 py-3 text-center text-gray-600">Free–$15</td>
                  <td className="px-4 py-3 text-center text-gray-600">No</td>
                  <td className="px-4 py-3 text-center text-gray-600">Yes</td>
                  <td className="px-4 py-3 text-center text-gray-600">Core users</td>
                  <td className="px-4 py-3 text-center text-gray-600">Indirect</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 2. Customer Discovery */}
      <section id="customer-discovery" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-teal-100 rounded-lg">
              <Users className="w-5 h-5 text-teal-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Customer Discovery</h2>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-200 mb-10">
            {[
              { key: 'proof' as const, label: 'Proof & Signals', icon: TrendingUp },
              { key: 'hypothesis' as const, label: 'Hypothesis', icon: Lightbulb },
              { key: 'personas' as const, label: 'User Personas', icon: UserCheck },
              { key: 'community' as const, label: 'Customer Verbatims', icon: MessageCircle },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setDiscoveryTab(tab.key)}
                className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors -mb-px ${
                  discoveryTab === tab.key
                    ? 'border-teal-600 text-teal-700'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {discoveryTab === 'proof' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Proof & Signals</h3>
                <p className="text-gray-600 leading-relaxed max-w-3xl">
                  The market for AI-powered personalized kids books shows solid potential, driven by unique personalization features and a robust growth trajectory. With a strong inclination towards affordable, engaging content, this venture can spearhead the evolving storytelling landscape.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50 text-teal-700 rounded-full text-sm font-medium border border-teal-100">Personalized Storybooks</span>
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50 text-teal-700 rounded-full text-sm font-medium border border-teal-100">Affordable Custom Tales</span>
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50 text-teal-700 rounded-full text-sm font-medium border border-teal-100">Kids Become Heroes</span>
              </div>

              {/* Emotional Frustration Signals */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Emotional Frustration Signals</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-2">High cost of custom books</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Existing personalized books can become expensive, making them inaccessible for many families.
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-2">Lack of personalization</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Current options don't adequately reflect the diversity and individuality of children's interests and experiences.
                    </p>
                  </div>
                </div>
              </div>

              {/* Time-Sensitive Needs */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Time-Sensitive Needs</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-2">Explosive market growth</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Market projected to grow over 9% annual growth rate, signaling an urgent need to capture share before it commoditizes.
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-2">AI technology advancements</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Rapid improvements in AI allow more sophisticated personalized content, pushing innovation timelines.
                    </p>
                  </div>
                </div>
              </div>

              {/* Systemic Barriers */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Systemic Barriers</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-2">Content creation bottleneck</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Traditional publishing pipelines are slow and expensive, creating barriers to producing personalized content at scale.
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-2">Distribution limitations</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Existing personalized book companies rely on physical-only distribution, limiting reach and increasing per-unit costs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {discoveryTab === 'hypothesis' && (
            <div className="space-y-8">
              <h3 className="text-xl font-bold text-gray-900">Hypotheses to test</h3>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <h4 className="font-semibold text-gray-900 mb-2">H1 — Disappointment gap</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Parents buy personalized books expecting something magical. What they get is a name-swap with generic art. The product fails the child's test: 3 reads then the drawer.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <h4 className="font-semibold text-gray-900 mb-2">H4 — Subscription is natural for families</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Kids don't want one story about themselves. They want a series. Parents already subscribe to streaming, toy boxes, meal kits. A monthly book for their child fits the pattern.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <h4 className="font-semibold text-gray-900 mb-2">H2 — Illustration matters more than narrative</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    A child who doesn't recognize themselves in the pictures disengages, regardless of how good the story is. Photo accuracy is the emotional hook.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <h4 className="font-semibold text-gray-900 mb-2">H5 — School channel converts parents</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    A child who brings home a personalized book from school will ask parents for another one. The teacher is the distribution channel; the child is the salesperson.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <h4 className="font-semibold text-gray-900 mb-2">H3 — Interests drive re-reads</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    A dinosaur-obsessed 5-year-old will re-read a dinosaur adventure. A generic fantasy story — even with their name — won't hold attention past the first week.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <h4 className="font-semibold text-gray-900 mb-2">H6 — Price point sensitivity</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    $15 digital / $25 print sits in a gap the market hasn't filled. Incumbents charge $35–$55. The question is whether parents feel $15 is enough to convey quality.
                  </p>
                </div>
              </div>

              {/* Interview Segments */}
              <div className="pt-4">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Interview segments</h3>
                <div className="overflow-x-auto">
                  <table className="w-full bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden text-sm">
                    <thead>
                      <tr className="bg-gray-900 text-white">
                        <th className="text-left px-5 py-3 font-semibold">Segment</th>
                        <th className="text-left px-5 py-3 font-semibold">Who they are</th>
                        <th className="text-center px-5 py-3 font-semibold"># to interview</th>
                        <th className="text-left px-5 py-3 font-semibold">Key hypothesis</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      <tr>
                        <td className="px-5 py-4 font-semibold text-gray-900">A — Parents</td>
                        <td className="px-5 py-4 text-gray-600">Have bought a personalized book in last 12 months, child aged 3–10</td>
                        <td className="px-5 py-4 text-center text-gray-600">8–10</td>
                        <td className="px-5 py-4 text-gray-600">H1, H2, H3, H4</td>
                      </tr>
                      <tr>
                        <td className="px-5 py-4 font-semibold text-gray-900">B — Educators</td>
                        <td className="px-5 py-4 text-gray-600">K–3 teachers or literacy coordinators, currently assign independent reading</td>
                        <td className="px-5 py-4 text-center text-gray-600">5–7</td>
                        <td className="px-5 py-4 text-gray-600">H5, classroom channel</td>
                      </tr>
                      <tr>
                        <td className="px-5 py-4 font-semibold text-gray-900">C — Gift buyers</td>
                        <td className="px-5 py-4 text-gray-600">Bought personalized book as gift (birthday, holiday), not for own child</td>
                        <td className="px-5 py-4 text-center text-gray-600">3–5</td>
                        <td className="px-5 py-4 text-gray-600">H1, H6, gift occasion</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {discoveryTab === 'community' && (
            <div className="space-y-8">
              <h3 className="text-xl font-bold text-gray-900">Customer Verbatims</h3>

              {/* The "Barely Personalized" Pain */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-3 h-3 bg-red-500 rounded-full" />
                  <h4 className="font-bold text-gray-900">The "Barely Personalized" Pain (Disappointment with incumbents)</h4>
                </div>
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 border-l-4 border-l-red-200">
                    <p className="text-sm text-gray-700 italic leading-relaxed">
                      "It's a copy and paste book idea. Barely personalized, let's be honest! I paid $30 for my first three kids books and now I would like to buy one for my fourth and it's $103!!!!!!!! Are you out of your mind!!!!! That is completely insane. Very disappointed in &lt;competitor company&gt;! This is just pathetic"
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 border-l-4 border-l-red-200">
                    <p className="text-sm text-gray-700 italic leading-relaxed">
                      "It does not worth the money... I really wanted to like it but it was disappointing."
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 border-l-4 border-l-red-200">
                    <p className="text-sm text-gray-700 italic leading-relaxed">
                      "I was disappointed by the standard of writing in the &lt;competitor&gt;. The rhymes were not great and the story just 'meh'."
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 border-l-4 border-l-red-200">
                    <p className="text-sm text-gray-700 italic leading-relaxed">
                      "I've heard lots of people talk about liking them, but my kids weren't keen. Novelty with no real story."
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 border-l-4 border-l-red-200">
                    <p className="text-sm text-gray-700 italic leading-relaxed">
                      "I got the 'lost my name' books for my kids last Christmas aged 4 & 6. I liked them but the kids aren't bothered at all. I bought one for a friend's 2 year old and apparently she loved it, so perhaps it works better with younger children."
                    </p>
                  </div>
                </div>
              </div>

              {/* The Illustration / Likeness Gap */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-3 h-3 bg-amber-400 rounded-full" />
                  <h4 className="font-bold text-gray-900">The Illustration / Likeness Gap</h4>
                </div>
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 border-l-4 border-l-amber-200">
                    <p className="text-sm text-gray-700 italic leading-relaxed">
                      "I really liked the concept, however I was disappointed by a couple of things. The skin color I chose was much lighter than the color printed for the book, and the dedication written in the book was the example given, instead of what I wrote."
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 border-l-4 border-l-amber-200">
                    <p className="text-sm text-gray-700 italic leading-relaxed">
                      "This was my first time ordering a personalized book and I absolutely love it!! The images look just like my son and you have completely [control] of how your child appears on the pages before the [print]."
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 border-l-4 border-l-amber-200">
                    <p className="text-sm text-gray-700 italic leading-relaxed">
                      "My daughter looked at it yesterday and it made her cry it was so beautiful, thank you."
                    </p>
                  </div>
                </div>
              </div>

              {/* The Re-Read Signal */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-3 h-3 bg-emerald-500 rounded-full" />
                  <h4 className="font-bold text-gray-900">The Re-Read Signal (What happens when it works)</h4>
                </div>
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 border-l-4 border-l-emerald-200">
                    <p className="text-sm text-gray-700 italic leading-relaxed">
                      "The 3-year-old especially loved it requesting his mom to read it multiple times already. I am blown away at how the children and dog pictures throughout the book are so lifelike."
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 border-l-4 border-l-emerald-200">
                    <p className="text-sm text-gray-700 italic leading-relaxed">
                      "The story is really plain, but the magical thing is that it's personalized and while I was reading it, I couldn't stop smiling. This is supposed to be for kids, but I think that if you're a book lover, this will be a nice addition to your collection."
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 border-l-4 border-l-emerald-200">
                    <p className="text-sm text-gray-700 italic leading-relaxed">
                      "Grabbed this book at a thrift store... and once I realized it was a personalized creation, it made me a little sad that it had been discarded."
                    </p>
                  </div>
                </div>
              </div>

              {/* Parent Desire for Interest-Based Stories */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-3 h-3 bg-blue-500 rounded-full" />
                  <h4 className="font-bold text-gray-900">Parent Desire for Interest-Based Stories (The Unmet Need)</h4>
                </div>
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 border-l-4 border-l-blue-200">
                    <p className="text-sm text-gray-700 italic leading-relaxed">
                      "When my oldest was little, he was obsessed with dinosaurs, and I found them all over the house. I thought it would be a good idea for a book where the parent finds a dinosaur in a shoe or bath tub or dresser drawer and when they say 'there's a dinosaur in my shoe,' the kid says 'That's not a shoe. That's a cave!' ...Maybe one day I'll write it and give it to my son if he ever decides to have kids."
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 border-l-4 border-l-blue-200">
                    <p className="text-sm text-gray-700 italic leading-relaxed">
                      "Every parent knows the struggle: you buy a beautiful children's book, read it once, and it disappears into the toy bin, never to be requested again. Meanwhile, that one tattered book with the torn cover? The one they've heard four hundred times? That's the one they want every single night."
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 border-l-4 border-l-blue-200">
                    <p className="text-sm text-gray-700 italic leading-relaxed">
                      "We've had parents tell us their child started saying things like 'I'm brave, just like in my book!' and 'I can be kind to everyone, like in my story!' These aren't just cute anecdotes — they're exactly how children build self-concept."
                    </p>
                  </div>
                </div>
              </div>

              {/* Insights */}
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Insight</h4>
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <ul className="space-y-2">
                    {[
                      'Name-swap feels like a gimmick / "barely personalised"',
                      'Story quality lets parents down',
                      'Illustration mismatch is a real, unprompted complaint',
                      'Accurate photo likeness triggers a strong emotional reaction',
                      'The re-read problem is universal and real',
                      "Parents want interest-based stories but can't find them",
                      'When it works (likeness + re-reads), word-of-mouth follows',
                    ].map((insight, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-1.5 w-2 h-2 bg-gray-400 rounded-full flex-shrink-0" />
                        <span className="text-sm text-gray-700 leading-relaxed">{insight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {discoveryTab === 'personas' && (
            <div className="space-y-8">
              <h3 className="text-xl font-bold text-gray-900">User Personas</h3>
              <p className="text-gray-600 leading-relaxed max-w-3xl">
                6 key personas helping us create personalized, inclusive and engaging reading experiences for every child.
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Persona 1 */}
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-amber-600">1.</span>
                    <h4 className="font-semibold text-gray-900">Sarah Chen</h4>
                  </div>
                  <p className="text-xs text-teal-600 font-medium mb-3">The Overwhelmed Parent</p>
                  <p className="text-sm text-gray-600 italic leading-relaxed mb-4">"I just want my kid to feel special without spending a fortune or turning it into another project."</p>
                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="font-semibold text-gray-700">Goals:</span>
                      <ul className="mt-1 space-y-1 text-gray-600">
                        <li>Give her child a personalized, high-quality reading experience</li>
                        <li>Find engagement tools that don't require extensive input</li>
                        <li>Create meaningful, keepsake-quality gifts</li>
                      </ul>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">Pain Points:</span>
                      <ul className="mt-1 space-y-1 text-gray-600">
                        <li>Generic books, illustrations don't look like her kid</li>
                        <li>Time poverty -- no time for complex creation</li>
                        <li>Cost guilt at $40-60 price points</li>
                      </ul>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">Key Motivators:</span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Easy</span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Affordable</span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">High Quality</span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Kids Re-read</span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Recognizable</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Persona 2 */}
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-amber-600">2.</span>
                    <h4 className="font-semibold text-gray-900">David Martinez</h4>
                  </div>
                  <p className="text-xs text-teal-600 font-medium mb-3">The Special Needs Parent</p>
                  <p className="text-sm text-gray-600 italic leading-relaxed mb-4">"Finding books where my son actually sees himself represented feels impossible. When I do find something, it's either too expensive or takes months to arrive."</p>
                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="font-semibold text-gray-700">Goals:</span>
                      <ul className="mt-1 space-y-1 text-gray-600">
                        <li>Find books with disability representation</li>
                        <li>Age-appropriate content at the right cognitive level</li>
                        <li>Build self-confidence through meaningful stories</li>
                      </ul>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">Pain Points:</span>
                      <ul className="mt-1 space-y-1 text-gray-600">
                        <li>Lack of representation; often "inspiration porn"</li>
                        <li>Level mismatch for unique needs</li>
                        <li>Expensive & slow custom options</li>
                      </ul>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">Key Motivators:</span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Representation</span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Understands</span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Accessible</span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Diverse</span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Respectful</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Persona 3 */}
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-amber-600">3.</span>
                    <h4 className="font-semibold text-gray-900">Mrs. Elizabeth Johnson</h4>
                  </div>
                  <p className="text-xs text-teal-600 font-medium mb-3">The Educator</p>
                  <p className="text-sm text-gray-600 italic leading-relaxed mb-4">"I have 25 students with completely different reading levels and interests. If I could give each of them a book that actually engages them at their level, that's a game-changer for literacy."</p>
                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="font-semibold text-gray-700">Goals:</span>
                      <ul className="mt-1 space-y-1 text-gray-600">
                        <li>Engage all students regardless of reading level</li>
                        <li>Save preparation time</li>
                        <li>Track reading progress</li>
                        <li>Justify spending to administrators</li>
                      </ul>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">Pain Points:</span>
                      <ul className="mt-1 space-y-1 text-gray-600">
                        <li>Diverse needs, one-size-fits-all books don't work</li>
                        <li>Limited classroom budget</li>
                        <li>Time-consuming to create custom materials</li>
                      </ul>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">Key Motivators:</span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Student Engagement</span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Time-Saving</span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Evidence-Based</span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Budget-Friendly</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Persona 4 */}
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-amber-600">4.</span>
                    <h4 className="font-semibold text-gray-900">Michael Thompson</h4>
                  </div>
                  <p className="text-xs text-teal-600 font-medium mb-3">The Gift-Giver (Grandparent/Relative)</p>
                  <p className="text-sm text-gray-600 italic leading-relaxed mb-4">"I want to give a gift that's meaningful and memorable -- not just another toy that will be forgotten."</p>
                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="font-semibold text-gray-700">Goals:</span>
                      <ul className="mt-1 space-y-1 text-gray-600">
                        <li>Give memorable, personal gifts</li>
                        <li>Strengthen connection with grandchildren</li>
                        <li>Find unique gifts easily</li>
                      </ul>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">Pain Points:</span>
                      <ul className="mt-1 space-y-1 text-gray-600">
                        <li>Hard to find unique, meaningful gifts</li>
                        <li>Don't know child's interests as well</li>
                        <li>Shipping delays for custom orders</li>
                      </ul>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">Key Motivators:</span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Meaningful</span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Easy</span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Reliable</span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Kid Will Love</span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Easy Gifting</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Persona 5 */}
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-amber-600">5.</span>
                    <h4 className="font-semibold text-gray-900">Jessica Williams</h4>
                  </div>
                  <p className="text-xs text-teal-600 font-medium mb-3">The Tech-Savvy Early Adopter</p>
                  <p className="text-sm text-gray-600 italic leading-relaxed mb-4">"I love finding innovative products that make a real difference. If it's AI-powered and actually works, I'm all in."</p>
                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="font-semibold text-gray-700">Goals:</span>
                      <ul className="mt-1 space-y-1 text-gray-600">
                        <li>Discover innovative products that solve problems</li>
                        <li>Provide best-in-class experiences for her kids</li>
                        <li>Share recommendations with her community</li>
                      </ul>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">Pain Points:</span>
                      <ul className="mt-1 space-y-1 text-gray-600">
                        <li>Skeptical of products that over-promise</li>
                        <li>Poor user experience or clunky tech</li>
                        <li>Generic AI content</li>
                      </ul>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">Key Motivators:</span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Innovative</span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">High Quality</span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Works Well</span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Share-Worthy</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Persona 6 */}
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-amber-600">6.</span>
                    <h4 className="font-semibold text-gray-900">Mr. Robert Anderson</h4>
                  </div>
                  <p className="text-xs text-teal-600 font-medium mb-3">The School Administrator</p>
                  <p className="text-sm text-gray-600 italic leading-relaxed mb-4">"If this can improve literacy outcomes and make teachers' lives easier while fitting our budget, I need to take a serious look."</p>
                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="font-semibold text-gray-700">Goals:</span>
                      <ul className="mt-1 space-y-1 text-gray-600">
                        <li>Improve student literacy outcomes</li>
                        <li>Support teachers with effective tools</li>
                        <li>Ensure strong ROI on investments</li>
                      </ul>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">Pain Points:</span>
                      <ul className="mt-1 space-y-1 text-gray-600">
                        <li>Tight budgets, many competing priorities</li>
                        <li>Need proven results</li>
                        <li>Complex procurement processes</li>
                      </ul>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">Key Motivators:</span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Student Outcomes</span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">ROI</span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Evidence</span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">Scalable</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* How to use these personas */}
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200 mt-8">
                <h4 className="font-semibold text-gray-900 mb-4 text-center">How to Use These Personas</h4>
                <div className="grid md:grid-cols-5 gap-4 text-center text-xs text-gray-600">
                  <div>
                    <div className="font-semibold text-gray-800 mb-1">Empathize</div>
                    <p>Understand their world, challenges and goals</p>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800 mb-1">Personalize</div>
                    <p>Tailor messaging and experiences that resonate</p>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800 mb-1">Deliver Value</div>
                    <p>Solve real problems with relevant, high-impact solutions</p>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800 mb-1">Build Loyalty</div>
                    <p>Create advocates who share and come back</p>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800 mb-1">Prioritize</div>
                    <p>Guide product decisions around the needs that matter most</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. Proposal - Feature Specifications */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-green-100 rounded-lg">
              <FileText className="w-5 h-5 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Proposal</h2>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              Must-have
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <span className="w-2 h-2 rounded-full bg-amber-600" />
              Should-have
            </div>
          </div>

          {/* Feature Grid */}
          <div className="grid md:grid-cols-3 gap-3 mb-8">
            {featureSpecs.map((f) => (
              <button
                key={f.id}
                onClick={() => { setActiveFeature(activeFeature === f.id ? null : f.id); setActiveStory(0); }}
                className={`text-left rounded-xl border p-4 transition-all ${
                  activeFeature === f.id
                    ? 'border-gray-900 bg-gray-50 shadow-sm'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className={`text-xs font-medium mb-1 ${f.priority === 'Must-Have' ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {f.num} &middot; {f.cat.toUpperCase()}
                </div>
                <div className="text-sm font-medium text-gray-900 mb-2">{f.name}</div>
                <div className="flex items-center justify-between">
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    f.priority === 'Must-Have' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                  }`}>
                    {f.priority}
                  </span>
                  <span className="text-xs text-gray-400">{f.stories.length} {f.stories.length === 1 ? 'story' : 'stories'}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Detail Panel */}
          {activeFeature === null ? (
            <div className="rounded-xl border border-gray-200 p-12 text-center text-gray-400">
              <Crosshair className="w-6 h-6 mx-auto mb-3 opacity-40" />
              <p className="text-sm">Select a feature above to explore its user stories</p>
            </div>
          ) : (() => {
            const f = featureSpecs.find(x => x.id === activeFeature)!;
            const s = f.stories[activeStory];
            return (
              <div className="rounded-xl border border-gray-200 overflow-hidden">
                {/* Header */}
                <div className="p-5 border-b border-gray-100">
                  <h3 className="font-semibold text-gray-900 mb-1">{f.num} — {f.name}</h3>
                  <p className="text-sm text-gray-600">{f.desc}</p>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 border-b border-gray-100">
                  {f.metrics.map((m) => (
                    <div key={m.l} className="p-4 border-r border-gray-100 last:border-r-0">
                      <div className="text-xs text-gray-500 mb-1">{m.l}</div>
                      <div className="text-sm font-semibold text-gray-900">{m.v}</div>
                    </div>
                  ))}
                </div>

                {/* Story Tabs */}
                <div className="p-5">
                  <div className="flex flex-wrap gap-2 mb-5">
                    {f.stories.map((st, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveStory(i)}
                        className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                          activeStory === i
                            ? 'border-gray-900 text-gray-900 font-medium'
                            : 'border-gray-200 text-gray-500 hover:border-gray-300'
                        }`}
                      >
                        {st.tab}
                      </button>
                    ))}
                  </div>

                  {/* User Story */}
                  <div className="bg-gray-50 rounded-lg p-4 mb-5">
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">User Story</div>
                    <p className="text-sm text-gray-700 leading-relaxed">{s.hero}</p>
                  </div>

                  {/* GWT & AC */}
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="rounded-lg border border-gray-200 overflow-hidden">
                      <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
                        <span className="text-xs font-medium text-gray-600">Given / When / Then ({s.gwt.length} scenario{s.gwt.length > 1 ? 's' : ''})</span>
                      </div>
                      <div className="divide-y divide-gray-100">
                        {s.gwt.map((g, i) => (
                          <div key={i} className="p-4 space-y-2">
                            <div><span className="text-xs font-semibold text-emerald-700 uppercase">Given</span><p className="text-xs text-gray-600 mt-0.5">{g.g}</p></div>
                            <div><span className="text-xs font-semibold text-blue-700 uppercase">When</span><p className="text-xs text-gray-600 mt-0.5">{g.w}</p></div>
                            <div><span className="text-xs font-semibold text-amber-700 uppercase">Then</span><p className="text-xs text-gray-600 mt-0.5">{g.t}</p></div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-lg border border-gray-200 overflow-hidden">
                      <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
                        <span className="text-xs font-medium text-gray-600">Acceptance criteria ({s.ac.length} items)</span>
                      </div>
                      <div className="p-3 space-y-2">
                        {s.ac.map((item, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <Shield className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                            <span className="text-xs text-gray-600 leading-relaxed">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* 5. Product */}
      <section id="product" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-rose-100 rounded-lg">
              <Package className="w-5 h-5 text-rose-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Product</h2>
          </div>

          {/* Product Tabs */}
          <div className="flex border-b border-gray-200 mb-10">
            {[
              { key: 'prd' as const, label: 'PRD', icon: FileText },
              { key: 'mvp' as const, label: 'MVP', icon: Rocket },
              { key: 'architecture' as const, label: 'System Architecture', icon: Brain },
              { key: 'demo' as const, label: 'Demo', icon: Play },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setProductTab(tab.key)}
                className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors -mb-px ${
                  productTab === tab.key
                    ? 'border-teal-600 text-teal-700'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* PRD Tab */}
          {productTab === 'prd' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">Product Requirements Document</h3>
                <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-md border border-gray-200">Draft v1.0 &middot; May 2026</span>
              </div>

              {/* PRD Navigation */}
              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  { id: 's1', label: '1 · Executive' },
                  { id: 's2', label: '2 · Problem' },
                  { id: 's3', label: '3 · Users & Stories' },
                  { id: 's4', label: '4 · Features' },
                  { id: 's5', label: '5 · Technical' },
                  { id: 's6', label: '6 · UX' },
                  { id: 's7', label: '7 · Non-Functional' },
                  { id: 's8', label: '8 · Metrics' },
                  { id: 's9', label: '9 · Implementation' },
                  { id: 's10', label: '10 · Risks' },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setPrdSection(s.id)}
                    className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                      prdSection === s.id
                        ? 'border-gray-900 text-gray-900 font-medium bg-white'
                        : 'border-gray-200 text-gray-500 hover:border-gray-300'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              {/* S1 - Executive */}
              {prdSection === 's1' && (
                <div className="space-y-6">
                  <div className="bg-sky-50 rounded-xl p-5 border border-sky-100">
                    <p className="text-sm text-gray-700 leading-relaxed">
                      <span className="font-semibold text-gray-900">Vision:</span> Adventures Of generates fully personalised AI storybooks where every child is the hero — built around their face, name, age, and deepest interests — delivered digitally in minutes and physically in days, with a monthly subscription that makes the character's adventures never-ending.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="bg-white rounded-lg p-4 border border-gray-100">
                      <div className="text-xs text-gray-500 mb-1">Document status</div>
                      <div className="font-semibold text-gray-900">Draft v1.0</div>
                      <div className="text-xs text-gray-400">Pending review</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-gray-100">
                      <div className="text-xs text-gray-500 mb-1">Product stage</div>
                      <div className="font-semibold text-gray-900">Pre-MVP</div>
                      <div className="text-xs text-gray-400">Idea to validation</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-gray-100">
                      <div className="text-xs text-gray-500 mb-1">MVP timeline</div>
                      <div className="font-semibold text-gray-900">6-8 weeks</div>
                      <div className="text-xs text-gray-400">Kickoff to launch</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-gray-100">
                      <div className="text-xs text-gray-500 mb-1">Target ARR</div>
                      <div className="font-semibold text-gray-900">$100K-$1M</div>
                      <div className="text-xs text-gray-400">12-month horizon</div>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="bg-white rounded-xl p-5 border border-gray-100">
                      <h4 className="font-semibold text-gray-900 mb-3">Target users</h4>
                      <ul className="space-y-1.5 text-sm text-gray-600">
                        <li>Parents of children aged 3-10 seeking reusable personalised content</li>
                        <li>Gift buyers wanting a standout present under $30</li>
                        <li>K-3 classroom educators integrating literacy tools</li>
                      </ul>
                      <h4 className="font-semibold text-gray-900 mt-5 mb-3">Core differentiators</h4>
                      <ul className="space-y-1.5 text-sm text-gray-600">
                        <li>Photo-accurate AI character likeness across every page</li>
                        <li>Interest-driven narrative — not name-swap template</li>
                        <li>Monthly subscription with character continuity</li>
                        <li>School channel creating zero-CAC parent demos</li>
                      </ul>
                    </div>
                    <div className="bg-white rounded-xl p-5 border border-gray-100">
                      <h4 className="font-semibold text-gray-900 mb-3">Strategic alignment</h4>
                      <ul className="space-y-1.5 text-sm text-gray-600">
                        <li>Captures underserved $1B+ personalised books market</li>
                        <li>First-mover on AI photo-likeness — 12-18 month lead</li>
                        <li>Subscription converts one-time gift into lifetime value</li>
                        <li>Classroom channel = viral, ad-free distribution at scale</li>
                      </ul>
                      <h4 className="font-semibold text-gray-900 mt-5 mb-3">Resource requirements</h4>
                      <ul className="space-y-1.5 text-sm text-gray-600">
                        <li>Solo founder build using AI tooling and no-code stack</li>
                        <li>$0-$10K initial budget; Printful for POD fulfilment</li>
                        <li>6-8 week MVP timeline to first paying customer</li>
                        <li>Fine-tuned Stable Diffusion model as core technical asset</li>
                      </ul>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Success definition</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <div className="bg-white rounded-lg p-4 border border-gray-100">
                        <div className="text-xs text-gray-500 mb-1">Primary KPI</div>
                        <div className="font-bold text-teal-700">3,000</div>
                        <div className="text-xs text-gray-400">Active subscribers (12-mo)</div>
                      </div>
                      <div className="bg-white rounded-lg p-4 border border-gray-100">
                        <div className="text-xs text-gray-500 mb-1">Secondary KPI</div>
                        <div className="font-bold text-teal-700">1,500/mo</div>
                        <div className="text-xs text-gray-400">One-time book sales</div>
                      </div>
                      <div className="bg-white rounded-lg p-4 border border-gray-100">
                        <div className="text-xs text-gray-500 mb-1">Subscription churn</div>
                        <div className="font-bold text-emerald-600">&lt; 18%</div>
                        <div className="text-xs text-gray-400">Monthly target</div>
                      </div>
                      <div className="bg-white rounded-lg p-4 border border-gray-100">
                        <div className="text-xs text-gray-500 mb-1">CAC target</div>
                        <div className="font-bold text-emerald-600">$15-$25</div>
                        <div className="text-xs text-gray-400">Blended</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* S2 - Problem */}
              {prdSection === 's2' && (
                <div className="space-y-6">
                  <div className="bg-red-50 rounded-xl p-5 border border-red-100">
                    <p className="text-sm text-gray-700 leading-relaxed">
                      <span className="font-semibold text-gray-900">Validated pain (score 9/10):</span> Parents spend $35-$55 expecting a magical moment. They receive a name-swap: generic illustrations, pre-written template, same story regardless of the child's interests. The book gets read three times, then lives in a drawer.
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-5">
                      <div className="bg-white rounded-xl p-5 border border-gray-100">
                        <h4 className="font-semibold text-gray-900 mb-3">Quantified pain points</h4>
                        <ul className="space-y-2 text-sm text-gray-600">
                          <li><span className="font-medium text-gray-800">Cost:</span> Incumbents charge $35-$55 for a product that fails engagement within weeks</li>
                          <li><span className="font-medium text-gray-800">Illustration mismatch:</span> No competitor generates photo-accurate character likeness</li>
                          <li><span className="font-medium text-gray-800">Narrative mismatch:</span> Every child gets the same template regardless of interests</li>
                          <li><span className="font-medium text-gray-800">No re-read value:</span> Single-purchase model has no retention mechanic</li>
                          <li><span className="font-medium text-gray-800">No school channel:</span> Educators have zero personalised reading tools that scale</li>
                        </ul>
                      </div>
                      <div className="bg-white rounded-xl p-5 border border-gray-100">
                        <h4 className="font-semibold text-gray-900 mb-3">Revenue model</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between text-gray-600"><span className="font-medium text-gray-800">$14.99</span><span>Digital storybook — entry price</span></div>
                          <div className="flex justify-between text-gray-600"><span className="font-medium text-gray-800">$24.99</span><span>Printed edition — keepsake value</span></div>
                          <div className="flex justify-between text-gray-600"><span className="font-medium text-gray-800">$8-10/mo</span><span>Subscription — character continuity</span></div>
                          <div className="flex justify-between text-gray-600"><span className="font-medium text-gray-800">$2K-$5K</span><span>School package — B2B recurring</span></div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-5">
                      <div className="bg-white rounded-xl p-5 border border-gray-100">
                        <h4 className="font-semibold text-gray-900 mb-3">Market opportunity</h4>
                        <div className="bg-gray-50 rounded-lg p-4 mb-3">
                          <div className="text-xs text-gray-500">Total addressable market</div>
                          <div className="text-xl font-bold text-teal-700">$1B+</div>
                          <div className="text-xs text-gray-400">By 2031 &middot; 9.2% CAGR</div>
                        </div>
                        <ul className="space-y-1.5 text-sm text-gray-600">
                          <li>Gift-giving segment: hundreds of millions annually</li>
                          <li>K-12 literacy tools: adjacent TAM at significant scale</li>
                        </ul>
                      </div>
                      <div className="bg-white rounded-xl p-5 border border-gray-100">
                        <h4 className="font-semibold text-gray-900 mb-3">Why now</h4>
                        <ul className="space-y-1.5 text-sm text-gray-600">
                          <li>SD fine-tuning enables consistent likeness at low cost</li>
                          <li>Print-on-demand (Printful) = zero inventory</li>
                          <li>LLMs generate age-appropriate narratives at negligible cost</li>
                          <li>Consumer AI expectations rising</li>
                          <li className="font-medium text-gray-800">Window: 12-18 months before a funded incumbent reacts</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* S3 - Users & Stories */}
              {prdSection === 's3' && (
                <div className="space-y-6">
                  <h4 className="font-semibold text-gray-900">Primary personas</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-sky-50 rounded-xl p-5 border-l-4 border-l-sky-500">
                      <div className="text-xs font-medium text-sky-600 mb-1">PERSONA A</div>
                      <div className="font-semibold text-gray-900 mb-2">The Engaged Parent</div>
                      <p className="text-xs text-gray-600 mb-3">Sarah, 34 — tried Wonderbly, mildly disappointed. Child (age 6) has obsessive dinosaur phase. Already subscribes to 3+ family services.</p>
                      <div className="text-xs"><span className="font-medium text-sky-700">Goals:</span> <span className="text-gray-600">Engagement, re-reads, subscription that fits</span></div>
                      <div className="text-xs mt-1"><span className="font-medium text-red-600">Pain:</span> <span className="text-gray-600">Spent $35 on a book in a drawer within 2 weeks</span></div>
                    </div>
                    <div className="bg-blue-50 rounded-xl p-5 border-l-4 border-l-blue-500">
                      <div className="text-xs font-medium text-blue-600 mb-1">PERSONA B</div>
                      <div className="font-semibold text-gray-900 mb-2">The Gift Buyer</div>
                      <p className="text-xs text-gray-600 mb-3">Mike, 41 — shopping for niece's birthday. Budget $25-30. Wants something memorable.</p>
                      <div className="text-xs"><span className="font-medium text-blue-700">Goals:</span> <span className="text-gray-600">Wow factor, easy to order, in-time delivery</span></div>
                      <div className="text-xs mt-1"><span className="font-medium text-red-600">Pain:</span> <span className="text-gray-600">Can't customise beyond name. Generic art.</span></div>
                    </div>
                    <div className="bg-amber-50 rounded-xl p-5 border-l-4 border-l-amber-500">
                      <div className="text-xs font-medium text-amber-600 mb-1">PERSONA C</div>
                      <div className="font-semibold text-gray-900 mb-2">The Educator</div>
                      <p className="text-xs text-gray-600 mb-3">Mrs. Chen, 38 — 2nd grade teacher, 25 students. Struggles with engagement for reluctant readers.</p>
                      <div className="text-xs"><span className="font-medium text-amber-700">Goals:</span> <span className="text-gray-600">Every student engaged, parent follow-through</span></div>
                      <div className="text-xs mt-1"><span className="font-medium text-red-600">Pain:</span> <span className="text-gray-600">Generic books don't hook reluctant readers</span></div>
                    </div>
                  </div>

                  <h4 className="font-semibold text-gray-900 pt-2">Core user stories</h4>
                  <div className="space-y-3">
                    {[
                      { color: 'bg-sky-50 border-sky-200', label: 'Book Creation', text: 'As an engaged parent, I want to upload photos and answer 5 questions so that I receive a storybook where my child is the recognisable hero of an adventure built around their actual interests.' },
                      { color: 'bg-orange-50 border-orange-200', label: 'Subscription', text: "As an engaged parent, I want to subscribe to a monthly story so that my child receives a new adventure featuring their established character every month without re-entering their details." },
                      { color: 'bg-green-50 border-green-200', label: 'Classroom', text: "As an educator, I want to commission 25 personalised reading assignments for my class so that every student has a book featuring them as the hero, and parents receive a product they'll want more of." },
                      { color: 'bg-amber-50 border-amber-200', label: 'Lead Magnet', text: "As a prospective customer, I want to create a quick story snippet featuring my child's name so that I can experience the personalisation quality before committing to a purchase." },
                    ].map((epic) => (
                      <div key={epic.label} className={`rounded-xl p-5 border ${epic.color}`}>
                        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">{epic.label}</div>
                        <p className="text-sm text-gray-700 italic leading-relaxed">"{epic.text}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* S4 - Features */}
              {prdSection === 's4' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                    <div className="bg-white rounded-lg p-4 border border-gray-100 text-center">
                      <div className="text-xl font-bold text-emerald-600">9</div>
                      <div className="text-xs text-gray-500">Must-Have</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-gray-100 text-center">
                      <div className="text-xl font-bold text-blue-600">3</div>
                      <div className="text-xs text-gray-500">Should-Have</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-gray-100 text-center">
                      <div className="text-xl font-bold text-amber-600">2</div>
                      <div className="text-xs text-gray-500">Could-Have</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-gray-100 text-center">
                      <div className="text-xl font-bold text-gray-400">2</div>
                      <div className="text-xs text-gray-500">Won't (MVP)</div>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="text-left px-4 py-2 text-xs font-medium text-gray-600">Feature</th>
                          <th className="text-left px-4 py-2 text-xs font-medium text-gray-600">Description</th>
                          <th className="text-center px-4 py-2 text-xs font-medium text-gray-600">Priority</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {[
                          { name: 'Photo upload & processing', desc: 'Accept 2-3 parent photos, validate format/size, pass to image pipeline.', p: 'Must' },
                          { name: '5-question intake form', desc: 'Name, age, primary interest, favourite thing, topics to avoid.', p: 'Must' },
                          { name: 'AI character generation', desc: 'Fine-tuned SD model generates consistent child likeness across 12-16 illustrations.', p: 'Must' },
                          { name: 'Story template engine', desc: '5-7 branching templates (dinosaur, space, ocean, forest, sport, city, fantasy).', p: 'Must' },
                          { name: 'Digital book delivery', desc: 'PDF or interactive viewer delivered within 5 min of payment.', p: 'Must' },
                          { name: 'Payment & checkout', desc: 'Stripe for one-time ($15 digital, $25 print) and subscription ($8-10/mo).', p: 'Must' },
                          { name: 'Print-on-demand (Printful)', desc: 'Order routed to Printful on print purchase. 5-7 day delivery.', p: 'Must' },
                          { name: 'User account & child profile', desc: 'Email/password + Google OAuth. Stores child data, order history.', p: 'Must' },
                          { name: 'Free snippet tool', desc: '3-page preview generator requiring name + interest only. < 60 seconds.', p: 'Must' },
                          { name: 'Subscription management', desc: 'Subscribe, pause, cancel. Monthly auto-generation. Cancel in 2 clicks.', p: 'Should' },
                          { name: 'Educator bulk ordering', desc: 'CSV upload for class list, bulk generation, educator dashboard.', p: 'Should' },
                          { name: 'Re-read tracking', desc: 'Track opens/page-dwell per book. Flag high-engagement stories.', p: 'Should' },
                          { name: 'Interest-based upsell', desc: "'Your child might also love...' based on interest data.", p: 'Could' },
                          { name: 'Gift flow', desc: 'Gift recipient info separate from buyer. Personalised gift message.', p: 'Could' },
                          { name: 'Multilingual stories', desc: 'Non-English story generation (Spanish first).', p: "Won't" },
                          { name: 'AR/animated pages', desc: 'Animated illustrations. Not in MVP scope.', p: "Won't" },
                        ].map((f) => (
                          <tr key={f.name} className="bg-white">
                            <td className="px-4 py-2.5 font-medium text-gray-900 text-xs">{f.name}</td>
                            <td className="px-4 py-2.5 text-gray-600 text-xs">{f.desc}</td>
                            <td className="px-4 py-2.5 text-center">
                              <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                                f.p === 'Must' ? 'bg-emerald-50 text-emerald-700' :
                                f.p === 'Should' ? 'bg-blue-50 text-blue-700' :
                                f.p === 'Could' ? 'bg-amber-50 text-amber-700' :
                                'bg-gray-100 text-gray-500'
                              }`}>{f.p}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* S5 - Technical */}
              {prdSection === 's5' && (
                <div className="space-y-6">
                  <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
                    <p className="text-sm text-gray-700 leading-relaxed">
                      <span className="font-semibold text-gray-900">Architecture philosophy:</span> MVP is built for speed of learning, not scale. The one custom component worth building properly from day one is the photo-to-illustration pipeline — that is the technical moat. Everything else is stitching together proven tools.
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="bg-white rounded-xl p-5 border border-gray-100">
                      <h4 className="font-semibold text-gray-900 mb-3">Frontend</h4>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {['Next.js (React)', 'Tailwind CSS', 'Vercel CDN', 'Stripe.js', 'PDF.js / Flipbook.js'].map(t => (
                          <span key={t} className="text-xs px-2.5 py-1 bg-gray-100 text-gray-600 rounded-md border border-gray-200">{t}</span>
                        ))}
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-3">Backend</h4>
                      <div className="flex flex-wrap gap-2">
                        {['Next.js API routes', 'PostgreSQL (Supabase)', 'Redis (job queue)', 'Stripe API', 'Printful API', 'SendGrid'].map(t => (
                          <span key={t} className="text-xs px-2.5 py-1 bg-gray-100 text-gray-600 rounded-md border border-gray-200">{t}</span>
                        ))}
                      </div>
                    </div>
                    <div className="bg-white rounded-xl p-5 border border-gray-100">
                      <h4 className="font-semibold text-gray-900 mb-3">AI / ML pipeline</h4>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {['Stable Diffusion fine-tuned', 'DreamBooth / LoRA', 'Replicate.com GPU', 'GPT-4o / Claude'].map(t => (
                          <span key={t} className="text-xs px-2.5 py-1 bg-gray-100 text-gray-600 rounded-md border border-gray-200">{t}</span>
                        ))}
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-3">Infrastructure</h4>
                      <div className="flex flex-wrap gap-2">
                        {['AWS S3 / Cloudflare R2', 'Cloudflare CDN', 'Sentry', 'PostHog', 'GitHub Actions CI/CD'].map(t => (
                          <span key={t} className="text-xs px-2.5 py-1 bg-gray-100 text-gray-600 rounded-md border border-gray-200">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Performance targets</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {[
                        { l: 'Snippet generation', v: '< 60 sec', s: 'Name + interest to preview' },
                        { l: 'Full book generation', v: '< 5 min', s: 'Photos to digital delivery' },
                        { l: 'Page load (web)', v: '< 2 sec', s: 'Core Web Vitals LCP' },
                        { l: 'Uptime target', v: '99.5%', s: 'MVP; 99.9% at scale' },
                      ].map(m => (
                        <div key={m.l} className="bg-white rounded-lg p-4 border border-gray-100">
                          <div className="text-xs text-gray-500 mb-1">{m.l}</div>
                          <div className="font-bold text-emerald-600">{m.v}</div>
                          <div className="text-xs text-gray-400">{m.s}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* S6 - UX */}
              {prdSection === 's6' && (
                <div className="space-y-6">
                  <h4 className="font-semibold text-gray-900">Six design principles</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      { n: 1, title: "The child's delight first", desc: "Every design decision: does this make the child more likely to re-read the book? Parents are the buyer; the child is the judge." },
                      { n: 2, title: "Speed over feature richness", desc: "A parent should complete the intake form in under 3 minutes. Every added question reduces conversion." },
                      { n: 3, title: "Expectation-setting over surprise", desc: "Show parents example pages from similar profiles before they pay." },
                      { n: 4, title: "Trust through transparency", desc: "Show parents exactly what happens to their child's photos — processed, then deleted. No fine print." },
                      { n: 5, title: "Low-friction subscription entry", desc: "The subscription offer appears after the first book is delivered — not before." },
                      { n: 6, title: "Educator-grade simplicity", desc: "The classroom tool must be completable in one sitting — no training required." },
                    ].map(p => (
                      <div key={p.n} className="bg-white rounded-lg p-4 border border-gray-100">
                        <div className="text-xs text-gray-400 mb-1">PRINCIPLE {p.n}</div>
                        <div className="text-sm font-medium text-gray-900 mb-1">{p.title}</div>
                        <p className="text-xs text-gray-600">{p.desc}</p>
                      </div>
                    ))}
                  </div>
                  <h4 className="font-semibold text-gray-900 pt-2">Critical user flow: Parent to first digital book</h4>
                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      { label: 'Upload photos', sub: '2-3 photos', bg: 'bg-sky-50 text-sky-700' },
                      { label: 'Answer 5 questions', sub: 'Name, age, interest...', bg: 'bg-emerald-50 text-emerald-700' },
                      { label: 'Preview 3 pages', sub: 'Before payment', bg: 'bg-blue-50 text-blue-700' },
                      { label: 'Pay $15', sub: 'Stripe checkout', bg: 'bg-amber-50 text-amber-700' },
                      { label: 'Receive book', sub: 'Email + account < 5 min', bg: 'bg-green-50 text-green-700' },
                    ].map((step, i) => (
                      <div key={step.label} className="flex items-center gap-2">
                        <div className={`rounded-lg px-4 py-3 text-center ${step.bg}`}>
                          <div className="text-xs font-medium">{step.label}</div>
                          <div className="text-xs opacity-70">{step.sub}</div>
                        </div>
                        {i < 4 && <span className="text-gray-300">&rarr;</span>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* S7 - Non-Functional */}
              {prdSection === 's7' && (
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="bg-white rounded-xl p-5 border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-3">Availability & reliability</h4>
                    <ul className="space-y-1.5 text-xs text-gray-600">
                      <li>Web uptime: 99.5% SLA (MVP); 99.9% at 1,000+ MAU</li>
                      <li>Image generation: async with retry (max 3 attempts)</li>
                      <li>Graceful degradation: if AI pipeline down, queue and notify</li>
                      <li>Database: automated daily backups, point-in-time recovery</li>
                      <li>Error rate: &lt;1% unrecoverable generation failures</li>
                    </ul>
                  </div>
                  <div className="bg-white rounded-xl p-5 border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-3">Scalability</h4>
                    <ul className="space-y-1.5 text-xs text-gray-600">
                      <li><span className="font-medium">0-500 users:</span> Vertical scaling on Vercel</li>
                      <li><span className="font-medium">1,000 MAU:</span> Introduce BullMQ/Redis job queue</li>
                      <li><span className="font-medium">5,000 MAU:</span> Horizontal scaling, dedicated GPU cluster</li>
                      <li>Supabase: 500 concurrent connections out of the box</li>
                      <li>Cloudflare R2 scales automatically</li>
                    </ul>
                  </div>
                  <div className="bg-white rounded-xl p-5 border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-3">Monitoring & alerting</h4>
                    <ul className="space-y-1.5 text-xs text-gray-600">
                      <li><span className="font-medium">Sentry:</span> Error tracking, alert on &gt;5 errors/minute</li>
                      <li><span className="font-medium">PostHog:</span> Funnel analytics, session replay</li>
                      <li><span className="font-medium">Uptime:</span> Better Uptime or Checkly, PagerDuty alerts</li>
                      <li><span className="font-medium">AI pipeline:</span> Alert if queue depth &gt;50 or job age &gt;10 min</li>
                    </ul>
                  </div>
                  <div className="bg-white rounded-xl p-5 border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-3">Compliance</h4>
                    <ul className="space-y-1.5 text-xs text-gray-600">
                      <li><span className="font-medium">COPPA:</span> Parental consent flow for children under 13</li>
                      <li><span className="font-medium">GDPR:</span> Privacy-by-design, data minimisation, right to deletion</li>
                      <li><span className="font-medium">CCPA:</span> California privacy disclosures</li>
                      <li><span className="font-medium">WCAG 2.1 AA:</span> Accessibility audit before public launch</li>
                      <li>Photos deleted within 24 hrs &middot; AES-256 at rest &middot; TLS 1.3</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* S8 - Metrics */}
              {prdSection === 's8' && (
                <div className="space-y-6">
                  <h4 className="font-semibold text-gray-900">Key performance indicators</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs border-collapse">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="text-left px-3 py-2 font-medium text-gray-600">KPI / Metric</th>
                          <th className="text-left px-3 py-2 font-medium text-gray-600">Baseline</th>
                          <th className="text-left px-3 py-2 font-medium text-gray-600">Target</th>
                          <th className="text-left px-3 py-2 font-medium text-gray-600">How measured</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 bg-white">
                        {[
                          { k: 'Snippet tool CVR', b: '0%', t: '8-12%', h: 'PostHog funnel' },
                          { k: 'Checkout CVR', b: '0%', t: '25%', h: 'Stripe + PostHog' },
                          { k: 'Digital book delivery', b: 'N/A', t: '< 5 min (p95)', h: 'Backend job metrics' },
                          { k: 'Illustration satisfaction', b: 'N/A', t: '>= 4/5 (80% users)', h: 'Post-delivery survey' },
                          { k: 'Monthly subscribers', b: '0', t: '3,000 (12-mo)', h: 'Stripe MRR dashboard' },
                          { k: 'One-time sales/month', b: '0', t: '1,500 (12-mo)', h: 'Stripe + internal DB' },
                          { k: 'Monthly churn', b: 'N/A', t: '< 18%', h: 'Stripe events' },
                          { k: 'CAC (blended)', b: 'N/A', t: '$15-$25', h: 'Spend / new customers' },
                          { k: 'Re-read rate', b: 'N/A', t: '> 3 opens in 30 days', h: 'PostHog viewer events' },
                          { k: 'Classroom conversion', b: 'N/A', t: '> 20%', h: 'Referral tracking' },
                        ].map(r => (
                          <tr key={r.k}>
                            <td className="px-3 py-2 font-medium text-gray-900">{r.k}</td>
                            <td className="px-3 py-2 text-gray-500">{r.b}</td>
                            <td className="px-3 py-2 text-emerald-600 font-medium">{r.t}</td>
                            <td className="px-3 py-2 text-gray-500">{r.h}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* S9 - Implementation */}
              {prdSection === 's9' && (
                <div className="space-y-6">
                  <h4 className="font-semibold text-gray-900">Development phases</h4>
                  <div className="space-y-3">
                    {[
                      { n: '0', title: 'Discovery', time: 'Weeks 1-2', desc: 'Hypothesis interviews (15-20 parents). Tech spike: SD fine-tuning. Stripe + Printful sandbox setup.', gate: '5 interviews complete. Photo-likeness prototype rated >= 3/5.', color: 'bg-sky-100 text-sky-700' },
                      { n: '1', title: 'MVP Build', time: 'Weeks 3-6', desc: 'Photo upload, intake form, story template engine (3 templates), AI generation pipeline, digital delivery, Stripe checkout.', gate: 'End-to-end flow: photo to payment to book in < 5 min.', color: 'bg-emerald-100 text-emerald-700' },
                      { n: '2', title: 'Beta', time: 'Weeks 7-8', desc: '20 beta users (recruited from interviews). Collect satisfaction scores, conversion data, re-read signals.', gate: '80% satisfaction. Checkout CVR >= 15%.', color: 'bg-blue-100 text-blue-700' },
                      { n: '3', title: 'Public Launch', time: 'Week 9', desc: 'Snippet tool live. SEO landing page. Facebook + Reddit soft launch. 5-template library.', gate: '100 paying customers in first 30 days.', color: 'bg-amber-100 text-amber-700' },
                      { n: '4', title: 'Subscription', time: 'Weeks 10-14', desc: 'Subscription flow, monthly auto-generation, character continuity, cancellation flow.', gate: '100 active subscribers. Churn < 20%.', color: 'bg-orange-100 text-orange-700' },
                      { n: '5', title: 'Classroom', time: 'Weeks 15-20', desc: 'Educator portal, CSV bulk upload, classroom dashboard, school sales outreach (5 pilot schools).', gate: '3 schools onboarded. 20%+ parent conversion.', color: 'bg-green-100 text-green-700' },
                    ].map(phase => (
                      <div key={phase.n} className="bg-white rounded-xl p-5 border border-gray-100 flex gap-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 ${phase.color}`}>{phase.n}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-gray-900 text-sm">{phase.title}</span>
                            <span className="text-xs text-gray-400">{phase.time}</span>
                          </div>
                          <p className="text-xs text-gray-600 mb-2">{phase.desc}</p>
                          <div className="text-xs text-emerald-600 font-medium">Gate: {phase.gate}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="grid md:grid-cols-2 gap-5 pt-2">
                    <div className="bg-white rounded-xl p-5 border border-gray-100">
                      <h4 className="font-semibold text-gray-900 mb-2 text-sm">Team & resources</h4>
                      <p className="text-xs text-gray-600"><span className="font-medium">Solo founder build:</span> Next.js + Supabase + Replicate.com + Stripe + Printful</p>
                      <p className="text-xs text-gray-600 mt-1"><span className="font-medium">Freelance as-needed:</span> Illustrator (2-3 days), copywriter (1 week), QA (3-5 days)</p>
                    </div>
                    <div className="bg-white rounded-xl p-5 border border-gray-100">
                      <h4 className="font-semibold text-gray-900 mb-2 text-sm">Budget ($0-$10K)</h4>
                      <div className="space-y-1 text-xs text-gray-600">
                        <div className="flex justify-between"><span>GPU compute (Replicate.com)</span><span>$200-500/mo</span></div>
                        <div className="flex justify-between"><span>Vercel + Supabase</span><span>$50-150/mo</span></div>
                        <div className="flex justify-between"><span>Illustrator + copywriter</span><span>$1,000-2,500</span></div>
                        <div className="flex justify-between"><span>Ads (soft launch)</span><span>$500-1,000</span></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* S10 - Risks */}
              {prdSection === 's10' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-white rounded-lg p-4 border border-gray-100 text-center">
                      <div className="text-xl font-bold text-red-600">2</div>
                      <div className="text-xs text-gray-500">High risks</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-gray-100 text-center">
                      <div className="text-xl font-bold text-amber-600">4</div>
                      <div className="text-xs text-gray-500">Medium risks</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-gray-100 text-center">
                      <div className="text-xl font-bold text-emerald-600">2</div>
                      <div className="text-xs text-gray-500">Low risks</div>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs border-collapse">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="text-left px-3 py-2 font-medium text-gray-600">Risk</th>
                          <th className="text-center px-3 py-2 font-medium text-gray-600">Level</th>
                          <th className="text-left px-3 py-2 font-medium text-gray-600">Mitigation</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 bg-white">
                        {[
                          { r: 'AI photo likeness below expectations', l: 'High', m: 'Set expectations pre-purchase. Beta with 20 users. 48-hr refund.' },
                          { r: 'Funded competitor launches AI photo product', l: 'High', m: 'Accelerate subscription + classroom — switching costs a copycat cannot overcome.' },
                          { r: 'GPU costs exceed unit economics', l: 'Medium', m: 'Monitor cost/book. Fine-tune smaller model. Generation credit limit.' },
                          { r: 'Child photo privacy backlash', l: 'Medium', m: 'Privacy-first: photos deleted 24 hrs, explicit consent, COPPA from launch.' },
                          { r: 'AI stories lack quality', l: 'Medium', m: 'Human-authored templates with AI filling variables. QA with child reader panel.' },
                          { r: 'Low classroom-to-parent conversion', l: 'Medium', m: 'Design compelling parent insert. Track referral codes. Iterate copy.' },
                          { r: 'Printful fulfilment delays', l: 'Low', m: 'Test prints pre-launch. Set 7-day delivery expectation.' },
                          { r: 'Subscription churn exceeds 18%', l: 'Low', m: 'Track re-read signal as early warning. Offer pause before cancel.' },
                        ].map((risk) => (
                          <tr key={risk.r}>
                            <td className="px-3 py-2 text-gray-900 font-medium">{risk.r}</td>
                            <td className="px-3 py-2 text-center">
                              <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                                risk.l === 'High' ? 'bg-red-50 text-red-700' :
                                risk.l === 'Medium' ? 'bg-amber-50 text-amber-700' :
                                'bg-emerald-50 text-emerald-700'
                              }`}>{risk.l}</span>
                            </td>
                            <td className="px-3 py-2 text-gray-600">{risk.m}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="bg-white rounded-xl p-5 border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-3 text-sm">Open questions requiring resolution pre-launch</h4>
                    <ul className="space-y-1.5 text-xs text-gray-600">
                      <li>What is the minimum acceptable photo-likeness quality score?</li>
                      <li>Should photos be deleted after generation, or stored for subscription continuity?</li>
                      <li>What content moderation layer prevents misuse of the story generation pipeline?</li>
                      <li>Is the school B2B sale a direct sales motion or self-serve?</li>
                      <li>At what subscriber count does GPU inference require dedicated infrastructure?</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MVP Tab */}
          {productTab === 'mvp' && (
            <div className="bg-white rounded-xl">
              <iframe
                src="/adventures_of_mvp.html"
                className="w-full border-0 rounded-xl"
                style={{ height: '80vh', minHeight: '600px' }}
                title="MVP Document"
              />
            </div>
          )}

          {/* System Architecture Tab */}
          {productTab === 'architecture' && (
            <div className="bg-white rounded-xl">
              <iframe
                src="/adventures_of_system_architecture.html"
                className="w-full border-0 rounded-xl"
                style={{ height: '80vh', minHeight: '600px' }}
                title="System Architecture"
              />
            </div>
          )}

          {/* Demo Tab */}
          {productTab === 'demo' && (
            <div className="space-y-8">
              <h3 className="text-xl font-bold text-gray-900">Product Demo</h3>
              <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200">
                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/KpXDpGE9_eU"
                    title="Adventures Of Demo"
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
      <section id="metrics" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-teal-100 rounded-lg">
              <BarChart3 className="w-5 h-5 text-teal-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Metrics</h2>
          </div>

          <div className="flex gap-2 mb-8">
            <button
              onClick={() => setMetricsTab('business')}
              className={`px-5 py-2.5 rounded-lg font-medium text-sm transition-all ${metricsTab === 'business' ? 'bg-teal-600 text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              Business
            </button>
            <button
              onClick={() => setMetricsTab('technical')}
              className={`px-5 py-2.5 rounded-lg font-medium text-sm transition-all ${metricsTab === 'technical' ? 'bg-teal-600 text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              Technical
            </button>
          </div>

          {metricsTab === 'business' && (
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <div className="flex items-center gap-2 mb-5">
                <span className="w-2 h-2 rounded-full bg-teal-500" />
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Business Metrics</h4>
              </div>
              <div className="space-y-6">
                <div className="border-b border-gray-100 pb-5">
                  <div className="flex items-start justify-between mb-2">
                    <h5 className="font-semibold text-gray-900">1. Re-read rate</h5>
                    <span className="text-xs font-medium bg-teal-100 text-teal-700 px-2.5 py-1 rounded-full whitespace-nowrap ml-3">Target: 3+ opens / 30 days</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">Opens per story in the first 30 days. This is the only signal that the child (not the parent) loves the product. Every other business metric is downstream of this one.</p>
                </div>
                <div className="border-b border-gray-100 pb-5">
                  <div className="flex items-start justify-between mb-2">
                    <h5 className="font-semibold text-gray-900">2. Monthly subscription churn</h5>
                    <span className="text-xs font-medium bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full whitespace-nowrap ml-3">Target: &lt;18%</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">At 18% churn, average subscriber stays 5.6 months.</p>
                </div>
                <div className="border-b border-gray-100 pb-5">
                  <div className="flex items-start justify-between mb-2">
                    <h5 className="font-semibold text-gray-900">3. Snippet to paid conversion rate</h5>
                    <span className="text-xs font-medium bg-teal-100 text-teal-700 px-2.5 py-1 rounded-full whitespace-nowrap ml-3">Target: 8-12%</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">Top-of-funnel health indicator. If this drops below 6%, the product isn't demonstrating enough value in the preview to justify the purchase.</p>
                </div>
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <h5 className="font-semibold text-gray-900">4. Book buyer to subscriber conversion</h5>
                    <span className="text-xs font-medium bg-red-100 text-red-700 px-2.5 py-1 rounded-full whitespace-nowrap ml-3">Target: &gt;20%</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">Measured in the 48 hours after first story delivery. The subscription offer appears on the last page of the first book — the parent is sitting next to them, and the ask is "can I have another one?" If this conversion rate is below 10%, the first story isn't good enough — not the price, not the timing. Fix the product, not the offer.</p>
                </div>
              </div>
            </div>
          )}

          {metricsTab === 'technical' && (
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <div className="flex items-center gap-2 mb-5">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Technical Metrics</h4>
              </div>
              <div className="space-y-6">
                <div className="border-b border-gray-100 pb-5">
                  <div className="flex items-start justify-between mb-2">
                    <h5 className="font-semibold text-gray-900">1. Generation success rate</h5>
                    <span className="text-xs font-medium bg-red-100 text-red-700 px-2.5 py-1 rounded-full whitespace-nowrap ml-3">Target: &gt;97%</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">Below 92% is a red alert. A broken pipeline cannot generate re-reads, and re-reads are the entire business.</p>
                </div>
                <div className="border-b border-gray-100 pb-5">
                  <div className="flex items-start justify-between mb-2">
                    <h5 className="font-semibold text-gray-900">2. End-to-end generation time (p95)</h5>
                    <span className="text-xs font-medium bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full whitespace-nowrap ml-3">Target: &lt;90 seconds</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">The p95 matters more than the average — it's what the unlucky parent experiences. Above 3 minutes, the session is effectively lost.</p>
                </div>
                <div className="border-b border-gray-100 pb-5">
                  <div className="flex items-start justify-between mb-2">
                    <h5 className="font-semibold text-gray-900">3. Reading level score</h5>
                    <span className="text-xs font-medium bg-teal-100 text-teal-700 px-2.5 py-1 rounded-full whitespace-nowrap ml-3">Target: &gt;80 average</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">Tracked per story via the story_evals table. Vocabulary mismatch is the most common reason a child stops reading after page 3. This is the leading product quality indicator — it predicts re-read rate before you can measure re-read rate.</p>
                </div>
                <div className="border-b border-gray-100 pb-5">
                  <div className="flex items-start justify-between mb-2">
                    <h5 className="font-semibold text-gray-900">4. Fallback rate</h5>
                    <span className="text-xs font-medium bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full whitespace-nowrap ml-3">Target: &lt;3%</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">This is the fal.ai reliability proxy. Above 10% means the child's illustrations no longer look like them — which kills the "that's me!" moment that makes the product worth re-reading.</p>
                </div>
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <h5 className="font-semibold text-gray-900">5. Stuck stories (generating &gt;10 min)</h5>
                    <span className="text-xs font-medium bg-red-100 text-red-700 px-2.5 py-1 rounded-full whitespace-nowrap ml-3">Target: 0</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">Any story stuck in 'generating' is a parent who opened the browser and found nothing. Currently there is no cleanup cron and no client-side timeout — meaning stuck stories silently accumulate. Even one per day compounds into a trust problem quickly.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Future Roadmap Proposal */}
      <section id="future-roadmap" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-indigo-100 rounded-lg">
              <Rocket className="w-5 h-5 text-indigo-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Future Roadmap Proposal</h2>
          </div>
          <div className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm">
            <iframe
              src="/adventures_of_executive_roadmap.html"
              className="w-full border-0"
              style={{ height: '80vh', minHeight: '600px' }}
              title="Future Roadmap Proposal"
            />
          </div>
        </div>
      </section>
      </>)}

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 right-8 z-50 p-3 bg-gray-900 text-white rounded-full shadow-lg hover:bg-gray-700 transition-all duration-300 ${showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

    </div>
  );
}