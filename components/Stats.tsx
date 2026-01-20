
import React from 'react';

const Stats: React.FC = () => {
  const stats = [
    { label: 'Active Students', value: '500,000+' },
    { label: 'Subject Areas', value: '150+' },
    { label: 'Average Score Increase', value: '32%' },
    { label: 'Global Rank', value: '#1 AI Tutor' },
  ];

  return (
    <section className="bg-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-slate-400 text-sm font-medium uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
