
import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Dr. Sarah Jenkins',
    role: 'Dean of Faculty, Oxford Online',
    content: "Lumina's adaptive logic is the most advanced I've seen. It doesn't just assist; it enhances the cognitive capabilities of our students.",
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1376&auto=format&fit=crop'
  },
  {
    name: 'Marcus Thorne',
    role: 'Senior Data Engineer',
    content: 'The technical depth Lumina provides for high-level coding concepts saved me months of independent study. It is truly a masterclass experience.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1374&auto=format&fit=crop'
  },
  {
    name: 'Elena Rodriguez',
    role: 'Graduate Student, MIT',
    content: 'It identified my weakness in statistical mechanics within 10 minutes and built a bridge from my strengths in calculus to help me understand.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1470&auto=format&fit=crop'
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl serif font-bold text-slate-900 mb-4">Endorsed by Excellence.</h2>
          <div className="flex justify-center gap-1 mb-6 text-amber-400">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
              <div className="flex items-center gap-4 mb-6">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-indigo-50" />
                <div>
                  <div className="font-bold text-slate-900 text-sm">{t.name}</div>
                  <div className="text-slate-500 text-xs">{t.role}</div>
                </div>
              </div>
              <p className="text-slate-600 italic text-sm leading-relaxed flex-grow">
                "{t.content}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
