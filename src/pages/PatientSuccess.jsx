import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, Play, CheckCircle2, ArrowRight, Users } from 'lucide-react';

const testimonials = [
  { name: 'Sarah Jenkins', procedure: 'TKR - Total Knee Replacement', text: 'I was living in constant pain for 5 years. Two months after the surgery at Dr. Kirans clinic, I am back to hiking and playing with my grandkids!', rating: 5 },
  { name: 'Michael Chen', procedure: 'ACL Reconstruction', text: 'As an athlete, I feared my career was over. The surgical precision and the specialized recovery path here were exceptional.', rating: 5 },
  { name: 'Robert White', procedure: 'Spinal Decompression', text: 'Dr. Kirans team guided me through every step. The minimally invasive approach meant I was home in 48 hours.', rating: 5 },
];

export default function PatientSuccess() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20 space-y-32 mb-40">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold">Patient Success Stories</h2>
        <p className="text-gray-500">Witness the journey of recovery and transformation through real surgical outcomes and patient voices.</p>
      </div>

      {/* Featured Video */}
      <section className="relative rounded-[4rem] overflow-hidden bg-gray-900 aspect-video md:aspect-[21/9] flex items-center justify-center group shadow-2xl">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1576091160550-217359f42f8c?auto=format&fit=crop&q=80&w=2070')] bg-cover bg-center opacity-40 group-hover:scale-110 transition-transform duration-1000" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-transparent to-transparent opacity-80" />
        <div className="relative z-10 text-center space-y-6">
          <motion.button whileHover={{ scale: 1.1 }} className="w-20 h-20 bg-gradient-to-br from-violet-600 to-teal-500 text-white rounded-full flex items-center justify-center shadow-2xl shadow-violet-600/50">
            <Play size={32} className="ml-2" />
          </motion.button>
          <div className="space-y-2">
            <h3 className="text-2xl md:text-3xl font-bold text-white">The Recovery Path: Sarahs Journey</h3>
            <p className="text-teal-400 font-bold uppercase tracking-widest text-sm">Full Recovery Case Study</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="glass-card p-10 rounded-[3rem] space-y-6 relative overflow-hidden bg-white hover:shadow-2xl transition-all"
          >
            <Quote className="text-violet-100 absolute top-6 right-6" size={48} />
            <div className="flex gap-1 text-amber-400">
               {[...Array(t.rating)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
            </div>
            <p className="text-gray-700 leading-relaxed italic">"{t.text}"</p>
            <div className="pt-6 border-t border-gray-50">
               <h4 className="font-bold text-gray-900">{t.name}</h4>
               <p className="text-xs text-violet-600 font-bold uppercase tracking-widest mt-1">{t.procedure}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Case Metrics */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
         <CaseMetric value="98%" label="TKR Recovery" desc="Surgical success in 4k+ cases" />
         <CaseMetric value="0.2%" label="Complication Rate" desc="International medical standard" />
         <CaseMetric value="95%" label="Patient Happiness" desc="From verified internal surveys" />
         <CaseMetric value="15k" label="Active Lives" desc="Total patients treated annually" />
      </section>

      {/* Before / After Teaser */}
      <section className="bg-violet-50 rounded-[4rem] p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-12">
         <div className="space-y-6 max-w-lg">
            <h3 className="text-4xl font-bold">Proven Recovery Protocols</h3>
            <p className="text-gray-600 leading-relaxed">
               Every surgical case is documented to improve future outcomes. Our internal database shows a 15% faster recovery time compared to national averages.
            </p>
            <div className="space-y-4">
               <div className="flex items-center gap-3 text-gray-800 font-bold">
                  <CheckCircle2 size={24} className="text-teal-500" />
                  <span>Real-time gait analysis post-surgery</span>
               </div>
               <div className="flex items-center gap-3 text-gray-800 font-bold">
                  <CheckCircle2 size={24} className="text-teal-500" />
                  <span>Personalized physiotherapy dashboard</span>
               </div>
            </div>
         </div>
         <div className="relative">
             <div className="w-64 h-64 bg-white rounded-full flex items-center justify-center shadow-xl border-8 border-white p-2">
                <div className="w-full h-full bg-violet-100/50 rounded-full flex items-center justify-center">
                   <Users size={64} className="text-violet-600" />
                </div>
             </div>
             <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 4 }}
               className="absolute -top-4 -right-4 bg-white px-4 py-2 rounded-full shadow-lg text-xs font-black text-teal-600">
                100% Verified
             </motion.div>
         </div>
      </section>
    </div>
  );
}

const CaseMetric = ({ value, label, desc }) => (
  <div className="space-y-2 p-8 hover:bg-white rounded-3xl transition">
    <h4 className="text-4xl font-black text-violet-600">{value}</h4>
    <p className="font-bold text-gray-800 text-sm uppercase tracking-widest">{label}</p>
    <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
  </div>
);
