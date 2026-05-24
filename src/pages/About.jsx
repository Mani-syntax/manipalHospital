import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Building, Heart, CheckCircle2 } from 'lucide-react';

const education = [
  { year: '2019', title: 'Cadaveric Hip Arthroplasty', institution: 'MS Ramaiah Cadaveric Lab' },
  { year: 'Postgrad', title: 'MS (Orthopaedics)', institution: 'Kasturba Medical College, Manipal' },
  { year: 'Undergrad', title: 'MBBS', institution: 'Medical University' },
];

const experience = [
  { year: 'Present', title: 'Consultant - Orthopaedics', institution: 'Manipal Hospitals, Vijayawada' },
  { year: 'Past Experience', title: 'Orthopaedic Surgeon', institution: 'Kasturba Medical College, Manipal' },
  { year: 'Fellowship', title: 'Fellowship in Joint Replacement', institution: 'Depuy J&J' },
];

const metrics = [
  { label: 'Surgery Success Rate', value: 98, color: 'bg-violet-600' },
  { label: 'Patient Satisfaction', value: 95, color: 'bg-teal-500' },
  { label: 'Recovery Rate Improvement', value: 90, color: 'bg-amber-500' },
];

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-24 pb-32">
      {/* Profile Header */}
      <section className="flex flex-col-reverse lg:flex-row gap-12 items-center">
        <div className="w-full lg:w-2/5 space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">Meet Dr. Kiran Kumar Mannava</h2>
          <p className="text-xl text-violet-600 font-semibold tracking-wide">Orthopedic Consultant & Joint Replacement Surgeon</p>
          <p className="text-gray-600 leading-relaxed text-lg">
            With over 12+ years of dedicated experience in surgical excellence, Dr. Kiran Kumar Mannava has transformed the lives of thousands. Specializing in advanced minimally invasive joint replacements, he combines technical precision with a patient-first approach.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
            <div className="flex items-center gap-3 text-gray-700">
              <CheckCircle2 className="text-teal-500" size={20} />
              <span className="font-medium">Board Certified Surgeon</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700">
              <CheckCircle2 className="text-teal-500" size={20} />
              <span className="font-medium">Fellowship Trained in Arthroplasty</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700">
              <CheckCircle2 className="text-teal-500" size={20} />
              <span className="font-medium">International Medical Member</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700">
              <CheckCircle2 className="text-teal-500" size={20} />
              <span className="font-medium">Expert in Robotic Surgery</span>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-3/5">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative mx-auto max-w-full"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-violet-100/50 to-teal-100/50 rounded-[3rem] -z-10 rotate-6" />
            <img src="/kirang_nobg.png" alt="Dr. Kiran" className="w-full h-auto drop-shadow-2xl grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer rounded-3xl" />
          </motion.div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="bg-white rounded-[3rem] p-12 shadow-xl border border-gray-100">
        <h3 className="text-3xl font-bold mb-12 text-center">Clinical Excellence Metrics</h3>
        <div className="space-y-10 max-w-4xl mx-auto">
          {metrics.map((m, i) => (
            <div key={i} className="space-y-3">
              <div className="flex justify-between items-end">
                <span className="font-bold text-gray-700">{m.label}</span>
                <span className="text-2xl font-black text-violet-600">{m.value}%</span>
              </div>
              <div className="h-4 w-full bg-gray-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${m.value}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className={`h-full ${m.color} rounded-full`}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <div className="flex items-center gap-4 mb-10">
            <GraduationCap className="text-violet-600" size={32} />
            <h3 className="text-3xl font-bold">Education</h3>
          </div>
          <div className="space-y-8 pl-4 border-l-2 border-violet-100 ml-4">
            {education.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="relative pl-8"
              >
                <div className="absolute left-[-41px] top-0 w-5 h-5 bg-white border-4 border-violet-600 rounded-full" />
                <span className="text-sm font-bold text-violet-600">{item.year}</span>
                <h4 className="text-xl font-bold text-gray-900">{item.title}</h4>
                <p className="text-gray-500">{item.institution}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-4 mb-10">
            <Building className="text-teal-500" size={32} />
            <h3 className="text-3xl font-bold">Professional Journey</h3>
          </div>
          <div className="space-y-8 pl-4 border-l-2 border-teal-100 ml-4">
            {experience.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="relative pl-8"
              >
                <div className="absolute left-[-41px] top-0 w-5 h-5 bg-white border-4 border-teal-500 rounded-full" />
                <span className="text-sm font-bold text-teal-600">{item.year}</span>
                <h4 className="text-xl font-bold text-gray-900">{item.title}</h4>
                <p className="text-gray-500">{item.institution}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
