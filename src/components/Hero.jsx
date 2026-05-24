import React from 'react';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative w-full flex flex-col md:flex-row items-center pt-6 px-0 pb-0 overflow-hidden bg-white">
      {/* Background Split */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-surface -z-0"></div>

      {/* Decorative Curves */}
      <svg className="absolute top-10 right-20 w-48 h-48 text-brand-light/20 -z-0 opacity-50" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="10 5" />
      </svg>
      {/* Left Content */}
      <div className="w-full md:w-1/2 pl-8 md:pl-12 pr-4 z-10 space-y-8 py-12">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-[1.15]">
          Excellence in<br />
          Orthopedic Care
        </h1>
        <p className="text-brand-muted text-lg max-w-md leading-relaxed">
          Dr. Kiran Kumar Mannava provides world-class orthopedic treatments with a focus on minimally invasive surgeries and rapid recovery.
        </p>
        
        <div className="flex flex-wrap items-center gap-6 pt-4">
          <button className="bg-brand text-white font-medium px-8 py-3.5 rounded-lg shadow-lg shadow-brand/30 hover:bg-brand-dark transition">
            Learn More
          </button>
          <a href="/services" className="font-semibold text-brand hover:text-brand-dark transition">
            Our Services
          </a>
        </div>
      </div>

      {/* Right Content - Doctor Image */}
      <div className="w-full md:w-1/2 relative mt-16 md:mt-0 flex justify-center items-end self-stretch z-10 pr-12">
        {/* Floating Consultation Card */}
        <div className="absolute top-1/4 -left-12 bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-xl border border-teal-50 z-30 animate-bounce-slow">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center text-white">
              <Youtube size={16} />
            </div>
            <span className="text-xs font-bold text-gray-800">Available</span>
          </div>
          <p className="text-[10px] text-gray-500 font-medium ml-11">Expert Care</p>
          <div className="mt-2 flex items-center gap-2 ml-11">
            <div className="w-5 h-5 bg-teal-100 rounded-full"></div>
            <span className="text-[10px] font-bold text-gray-700">Patient Centric</span>
          </div>
        </div>

        {/* Floating Patient Card */}
        <div className="absolute top-[60%] -right-8 bg-white/95 backdrop-blur-sm p-3 rounded-xl shadow-lg border border-teal-50 z-30">
          <p className="text-[10px] font-bold text-gray-800 mb-2">Happy Patients</p>
          <div className="flex -space-x-2">
            {[1,2,3,4].map(i => (
              <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-teal-50 flex items-center justify-center text-[8px] font-bold text-brand">
                {i}
              </div>
            ))}
          </div>
        </div>
        
        <img 
          src="/kirang_nobg.png" 
          alt="Dr. Kiran Kumar" 
          className="w-full max-w-[600px] object-contain h-auto drop-shadow-2xl z-20 hover:scale-105 transition-transform duration-500 pointer-events-none"
        />
      </div>

      {/* Social Media Icons (Absolute right) */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-5 pr-8 border-l border-gray-200 py-4">
        <a href="#" className="w-10 h-10 rounded-full bg-brand text-white flex items-center justify-center hover:scale-110 transition shadow-md shadow-brand/20">
          <Facebook size={18} fill="currentColor" />
        </a>
        <a href="#" className="w-10 h-10 rounded-full bg-brand text-white flex items-center justify-center hover:scale-110 transition shadow-md shadow-brand/20">
          <Twitter size={18} fill="currentColor" />
        </a>
        <a href="#" className="w-10 h-10 rounded-full bg-white border border-gray-200 text-brand flex items-center justify-center hover:scale-110 transition shadow-sm">
          <Instagram size={18} />
        </a>
        <a href="#" className="w-10 h-10 rounded-full bg-white border border-gray-200 text-brand flex items-center justify-center hover:scale-110 transition shadow-sm">
          <Youtube size={18} />
        </a>
      </div>
    </div>
  );
}
