import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Users, Briefcase, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const stats = [
  { label: 'Surgeries', value: '5000+', icon: Activity, color: 'text-brand' },
  { label: 'Years Experience', value: '12+', icon: Briefcase, color: 'text-brand-light' },
  { label: 'Success Rate', value: '98%', icon: Star, color: 'text-amber-500' },
  { label: 'Happy Patients', value: '2000+', icon: Users, color: 'text-brand' },
];

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col-reverse lg:flex-row items-center justify-between px-4 md:px-10 py-8 overflow-hidden">
        {/* Abstract Background Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-[30%] h-[30%] sm:w-[35%] sm:h-[35%] bg-teal-100/50 rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] sm:w-[35%] sm:h-[35%] bg-cyan-100/40 rounded-full blur-3xl -z-10 animate-pulse delay-700" />

        <div className="w-full lg:w-1/2 max-w-xl mx-auto lg:mx-0 space-y-8 z-10 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <span className="inline-block px-4 py-1.5 bg-teal-50 text-brand rounded-full text-sm font-bold tracking-wide uppercase">
              Orthopedic & Joint Specialist
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-[1.1]">
              Advanced <br />
              <span className="bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent">Orthopedic</span> Care
            </h1>
            <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
              Dr. Kiran Kumar Mannava provides world-class orthopedic treatments with a focus on minimally invasive surgeries and rapid recovery.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4 justify-center lg:justify-start"
          >
            <Link to="/about" className="btn-primary flex items-center gap-2">
              More Info <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>

        <div className="w-full lg:w-1/2 relative mt-8 lg:mt-0 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative flex items-center justify-center max-w-full mx-auto"
          >
            {/* Glowing Radial Background */}
            <div className="absolute inset-0 flex items-center justify-center -z-10">
              <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] md:w-[550px] md:h-[550px] rounded-full bg-gradient-to-br from-brand/20 via-brand-light/20 to-teal-100/20 blur-3xl"
              />
            </div>
            
            {/* Secondary inner glow ring */}
            <div className="absolute inset-0 flex items-center justify-center -z-[5]">
              <motion.div
                animate={{ scale: [1, 1.08, 1], opacity: [0.6, 0.9, 0.6] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 0.5 }}
                className="w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] md:w-[420px] md:h-[420px] rounded-full bg-gradient-to-t from-brand/15 to-brand-light/10 blur-2xl"
              />
            </div>

            <motion.img
              src="/kirang_nobg.png"
              alt="Dr. Kiran Kumar"
              className="w-full max-w-[280px] sm:max-w-[420px] md:max-w-[760px] max-h-[65vh] h-auto relative z-10 drop-shadow-[0_20px_50px_rgba(0,131,143,0.15)]"
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            />

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="hidden sm:flex absolute top-12 -left-4 md:-left-8 glass-card p-4 rounded-2xl shadow-xl z-20 flex-col sm:flex-row items-center gap-3"
            >
              <div className="w-10 h-10 bg-teal-100 text-brand rounded-full flex items-center justify-center">
                <Star size={20} fill="currentColor" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-800">Top Rated</p>
                <p className="text-[10px] text-gray-500">Expert Surgeon</p>
              </div>
            </motion.div>

            {/* Additional floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="hidden sm:flex absolute bottom-24 -right-4 md:-right-8 glass-card p-4 rounded-2xl shadow-xl z-20 flex-col sm:flex-row items-center gap-3"
            >
              <div className="w-10 h-10 bg-teal-100 text-brand rounded-full flex items-center justify-center">
                <Activity size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-800">5000+</p>
                <p className="text-[10px] text-gray-500">Surgeries Done</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 md:px-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center space-y-2"
            >
              <div className={`w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center mx-auto mb-4`}>
                <stat.icon size={28} className={stat.color} />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900">{stat.value}</h3>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action Promo */}
      <section className="py-24 px-6 md:px-12">
        <motion.div 
          whileInView={{ scale: [0.95, 1] }}
          className="max-w-6xl mx-auto bg-gradient-to-br from-brand to-brand-light rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-brand/20"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6 relative z-10">Start Your Recovery Journey Today</h2>
          <p className="text-xl text-teal-50 mb-10 max-w-2xl mx-auto relative z-10">
            Don't let joint pain hold you back. Contact Dr. Kiran Kumar Mannava for a comprehensive consultation.
          </p>
        </motion.div>
      </section>
    </div>
  );
}
