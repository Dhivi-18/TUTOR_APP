
import React from 'react';
import { Brain, Cpu, MessageSquare, Shield, Zap, Globe } from 'lucide-react';

const features = [
  {
    title: 'Adaptive Learning Engine',
    description: 'Our neural network identifies your knowledge gaps in real-time and modifies difficulty levels dynamically.',
    icon: Brain,
    color: 'text-indigo-600',
    bg: 'bg-indigo-50'
  },
  {
    title: 'Socratic Dialogue',
    description: 'The AI doesn’t just give answers. It guides you through discovery with structured questioning techniques.',
    icon: MessageSquare,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50'
  },
  {
    title: 'Multi-Modal Support',
    description: 'Upload handwritten notes, textbook images, or use voice commands to interact with your tutor.',
    icon: Cpu,
    color: 'text-amber-600',
    bg: 'bg-amber-50'
  },
  {
    title: 'Institution Verified',
    description: 'All curriculum content is cross-referenced with accredited academic standards and certifications.',
    icon: Shield,
    color: 'text-blue-600',
    bg: 'bg-blue-50'
  },
  {
    title: 'Instant Explanations',
    description: 'Get deep-dive breakdowns of complex topics in seconds, tailored to your existing level of expertise.',
    icon: Zap,
    color: 'text-rose-600',
    bg: 'bg-rose-50'
  },
  {
    title: 'Global Curriculum',
    description: 'Switch between SAT, GRE, IB, A-Levels, and hundreds of other standardized curricula instantly.',
    icon: Globe,
    color: 'text-violet-600',
    bg: 'bg-violet-50'
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-indigo-600 font-bold uppercase tracking-widest text-sm mb-4">Core Capabilities</h2>
          <h3 className="serif text-4xl text-slate-900 mb-6">Designed for Rigorous Academic Excellence.</h3>
          <p className="text-lg text-slate-600">
            Lumina AI combines advanced language models with pedagogical theory to create an environment where true understanding thrives.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className={`${feature.bg} ${feature.color} w-12 h-12 rounded-xl flex items-center justify-center mb-6`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h4>
              <p className="text-slate-600 leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
