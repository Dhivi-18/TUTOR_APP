
import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white pt-16 pb-24 lg:pt-32 lg:pb-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              Now powered by Gemini 3 Pro
            </div>
            <h1 className="serif text-5xl lg:text-6xl xl:text-7xl leading-tight text-slate-900 mb-6">
              The Future of <span className="text-indigo-600 italic">Personalized</span> Learning.
            </h1>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl">
              Lumina AI provides professional-grade tutoring for students and corporate learners. Achieve mastery with a curriculum that adapts to your unique cognitive profile.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button className="flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200">
                Start Learning Free
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-all">
                Book a Demo
              </button>
            </div>
            <div className="space-y-3">
              {['Individual learning paths', '24/7 Academic support', 'Industry-certified content'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6 mt-16 lg:mt-0 relative">
            <div className="absolute -inset-4 bg-indigo-500/10 blur-3xl rounded-full"></div>
            <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1470&auto=format&fit=crop" 
              alt="Students learning with AI" 
              className="relative rounded-2xl shadow-2xl object-cover aspect-[4/3] w-full border-8 border-white"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-slate-100 max-w-xs animate-bounce-slow">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                  <span className="text-indigo-600 font-bold">AI</span>
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Dr. Lumina</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-tighter">Your AI Mentor</div>
                </div>
              </div>
              <p className="text-xs text-slate-600 italic">"I've analyzed your progress. Let's focus on Advanced Calculus today to strengthen your foundation."</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
