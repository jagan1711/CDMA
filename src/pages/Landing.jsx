import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

const features = [
  {
    icon: '🧠',
    title: 'Contextual Memory',
    description:
      'CDMA remembers your conversations, documents, and preferences — building a living knowledge base that grows with you.',
  },
  {
    icon: '🕸️',
    title: 'Knowledge Graph',
    description:
      'Visualise how your ideas, projects, and people connect. Discover hidden relationships across your entire workspace.',
  },
  {
    icon: '⚡',
    title: 'AI-Powered Chat',
    description:
      'Get real-time streamed responses grounded in YOUR context. Not a generic chatbot — a personal memory assistant.',
  },
];

const steps = [
  { num: '01', title: 'Sign up in seconds', desc: 'Create your account and set your preferences with a quick onboarding flow.' },
  { num: '02', title: 'Start chatting', desc: 'Ask questions, take notes, or explore topics. CDMA remembers it all.' },
  { num: '03', title: 'Build your graph', desc: 'Watch your knowledge graph grow as CDMA connects your ideas automatically.' },
];

const Landing = () => {
  return (
    <div className="min-h-screen bg-bg0 text-text overflow-hidden">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-5">
        <span className="text-lg font-bold accent-text">CDMA</span>
        <div className="flex items-center gap-3">
          <Link to="/sign-in">
            <Button variant="ghost" size="sm">Sign in</Button>
          </Link>
          <Link to="/register">
            <Button variant="solid" size="sm">
              Get started
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <motion.section
        className="flex flex-col items-center text-center px-6 pt-20 md:pt-32 pb-20"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-3xl space-y-6">
          <span className="inline-block text-xs font-medium uppercase tracking-wide text-accent border border-accent/40 rounded px-4 py-1.5">
            Contextual Digital Memory Assistant
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight animate-bounceIn">
            Your memory, <span className="accent-text">supercharged</span> by AI
          </h1>

          <p className="text-muted text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            CDMA connects your conversations, documents, and ideas into a living knowledge graph — 
            giving AI the context it needs to truly help you.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <Link to="/register">
              <Button variant="solid" size="lg" className="px-8">
                Start for free →
              </Button>
            </Link>
            <Link to="/sign-in">
              <Button variant="outline" size="lg" className="px-8">
                Sign in
              </Button>
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Features */}
      <motion.section
        className="px-6 md:px-12 py-16 md:py-24"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold text-center mb-4">
            Everything you need to <span className="accent-text">remember everything</span>
          </h2>
          <p className="text-muted text-center max-w-xl mx-auto mb-12">
            Three pillars that make CDMA unlike any other AI assistant.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {features.map((f, index) => (
              <motion.div
                key={f.title}
                variants={{
                  hidden: { opacity: 0, y: 50 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div
                  className="bg-surface border border-border rounded-lg p-6 hover:border-accent/50 transition-colors"
                >
                  <div className="text-3xl mb-4">{f.icon}</div>
                  <h3 className="text-base font-semibold mb-2">{f.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{f.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* How it works */}
      <section className="px-6 md:px-12 py-16 md:py-24 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold text-center mb-12">
            Up and running in <span className="accent-text">three steps</span>
          </h2>

          <div className="space-y-8">
            {steps.map((s) => (
              <div key={s.num} className="flex items-start gap-5">
                <div className="flex-shrink-0 w-11 h-11 rounded bg-accent/15 border border-accent/30 flex items-center justify-center text-accent font-semibold text-sm">
                  {s.num}
                </div>
                <div>
                  <h3 className="text-base font-semibold mb-1">{s.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 py-20 md:py-28">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to build your <span className="accent-text">digital memory</span>?
          </h2>
          <p className="text-muted">
            Join CDMA and let AI truly understand your world.
          </p>
          <Link to="/register">
            <Button variant="solid" size="lg" className="px-10 mt-4">
              Get started — it&apos;s free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 md:px-12 py-8">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted">
          <span className="font-semibold text-text">CDMA</span>
          <span>© 2026 Contextual Digital Memory Assistant. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-text transition-colors">Privacy</a>
            <a href="#" className="hover:text-text transition-colors">Terms</a>
            <a href="#" className="hover:text-text transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
