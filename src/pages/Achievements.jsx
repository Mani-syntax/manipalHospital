import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, BookOpen, Medal, Star } from 'lucide-react';

const milestones = [
  { year: '2023', title: 'Excellence in Robotic Arthroplasty', desc: 'Awarded by the International Orthopedic Association for pioneering surgical techniques.' },
  { year: '2020', title: 'Over 1000 Total Knee Replacements', desc: 'Recognized for achieving a major surgical milestone with 0% infection rate.' },
  { year: '2018', title: 'Best Consultant Surgeon', desc: 'State Medical Excellence Awards for patient care and surgical outcomes.' },
  { year: '2015', title: 'Distinguished Fellow Award', desc: 'Global Health Institute for contributions to orthopedic research.' },
];

const publications = [
  { title: "Rapid Recovery Protocols in Hip Replacement", journal: "Journal of Arthroplasty (2022)" },
  { title: "Complication Management in Complex Trauma", journal: "International Ortho Review (2019)" },
  { title: "The Future of Robotic Orthopedic Surgery", journal: "Medical Tech Monthly (2021)" },
];

export default function Achievements() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20 space-y-32">
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold">Achievements & Milestones</h2>
        <p className="text-gray-500 max-w-2xl mx-auto">A legacy of clinical excellence, innovation, and dedicated research in orthopedics.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        <div className="space-y-12">
          <div className="flex items-center gap-4 mb-8">
            <Trophy className="text-amber-500" size={32} />
            <h3 className="text-2xl font-bold">Career Timeline</h3>
          </div>
          <div className="relative border-l-2 border-gray-100 ml-6 pl-10 space-y-16">
            {milestones.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} className="relative">
                <div className="absolute -left-[51px] top-1 w-5 h-5 bg-white border-4 border-violet-500 rounded-full" />
                <span className="text-violet-600 font-bold text-lg">{m.year}</span>
                <h4 className="text-xl font-bold text-gray-900 mt-1">{m.title}</h4>
                <p className="text-gray-500 mt-2 leading-relaxed">{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-12">
          <section className="glass-card p-10 rounded-[3rem] space-y-8 bg-white border-none shadow-xl">
             <div className="flex items-center gap-4">
               <Award className="text-violet-600" size={32} />
               <h3 className="text-2xl font-bold">Recognitions</h3>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <AwardBadge icon={Medal} text="Best Surgeon 2022" />
                <AwardBadge icon={Star} text="Top Specialist" />
                <AwardBadge icon={Trophy} text="Research Excellence" />
                <AwardBadge icon={Award} text="Service Gold" />
             </div>
          </section>

          <section className="space-y-8 pl-6">
             <div className="flex items-center gap-4 text-gray-900">
               <BookOpen size={32} className="text-teal-500" />
               <h3 className="text-2xl font-bold">Research Publications</h3>
             </div>
             <div className="space-y-6">
                {publications.map((p, i) => (
                  <motion.div key={i} whileHover={{ x: 10 }} className="p-6 bg-gray-50 rounded-2xl border-l-4 border-violet-600 cursor-pointer">
                    <h5 className="font-bold text-gray-900">{p.title}</h5>
                    <p className="text-sm text-gray-500 mt-1 italic">{p.journal}</p>
                  </motion.div>
                ))}
             </div>
          </section>
        </div>
      </div>
    </div>
  );
}

const AwardBadge = ({ icon: Icon, text }) => (
  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl hover:bg-white transition shadow-sm cursor-pointer group">
    <Icon className="text-gray-400 group-hover:text-violet-500 transition" size={20} />
    <span className="text-xs font-bold text-gray-600">{text}</span>
  </div>
);
