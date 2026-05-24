import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Bone, Scissors, Zap, Shield, HeartPulse } from 'lucide-react';

const specialties = [
  { title: 'Complex Trauma', desc: 'Expert management of complex fractures, including trauma care & emergencies.', icon: Shield, color: 'bg-rose-500' },
  { title: 'Joint Replacement', desc: 'Advanced total and partial knee/hip arthroplasty for severe arthritis.', icon: Bone, color: 'bg-violet-600' },
  { title: 'Arthroscopy', desc: 'Keyhole surgeries for Knee, Hip, and Shoulder - both primary and revision.', icon: Scissors, color: 'bg-emerald-500' },
  { title: 'Pelvic Acetabular Fractures', desc: 'Specialized care in complex pelvic acetabular fractures.', icon: Activity, color: 'bg-teal-500' },
  { title: 'Hip Replacement', desc: 'Posterior and anterior approach hip surgeries with ceramic-on-poly components.', icon: HeartPulse, color: 'bg-indigo-500' },
  { title: 'Sports Injury', desc: 'Complete recovery paths for ACL tears, meniscal repairs, and rotator cuff issues.', icon: Zap, color: 'bg-amber-500' },
];

export default function Services() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">Specialized Care</h2>
        <p className="text-lg text-gray-500">
          World-class orthopedic surgical procedures tailored to your unique anatomical needs and lifestyle goals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {specialties.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -10 }}
            className="glass-card hover:bg-white transition-all duration-300 p-8 rounded-[2.5rem] group cursor-pointer relative overflow-hidden"
          >
            <div className={`absolute -right-10 -bottom-10 w-32 h-32 ${item.color} opacity-0 group-hover:opacity-10 rounded-full blur-3xl transition-opacity duration-500`} />
            
            <div className={`w-16 h-16 ${item.color} text-white rounded-3xl flex items-center justify-center mb-8 shadow-lg group-hover:rotate-6 transition-transform`}>
              <item.icon size={32} />
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-violet-600 transition-colors">{item.title}</h3>
            <p className="text-gray-600 leading-relaxed mb-6">{item.desc}</p>
            
            <button className="text-violet-600 font-bold flex items-center gap-2 group-hover:gap-4 transition-all uppercase text-xs tracking-widest">
              Learn More <div className="w-8 h-px bg-violet-600" />
            </button>
          </motion.div>
        ))}
      </div>

      {/* Trust Badge Section */}
      <section className="mt-32 p-12 bg-gray-900 rounded-[4rem] text-white flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="space-y-4">
          <h3 className="text-3xl font-bold italic bg-gradient-to-r from-violet-400 to-teal-400 bg-clip-text text-transparent">Advanced 3D Modeling</h3>
          <p className="max-w-md text-gray-400">
            We use patient-specific 3D printed bone models to plan complex reconstructive surgeries, ensuring 100% precision.
          </p>
        </div>
        <div className="flex gap-8">
          <div className="text-center">
            <h4 className="text-4xl font-bold text-white mb-1">100%</h4>
            <p className="text-xs text-teal-400 uppercase font-bold tracking-widest">Precision</p>
          </div>
          <div className="h-12 w-px bg-gray-800" />
          <div className="text-center">
            <h4 className="text-4xl font-bold text-white mb-1">4.0</h4>
            <p className="text-xs text-violet-400 uppercase font-bold tracking-widest">Tech Rating</p>
          </div>
        </div>
      </section>
    </div>
  );
}
