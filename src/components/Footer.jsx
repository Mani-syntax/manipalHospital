import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10 px-6 md:px-12 overflow-hidden relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-20">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-teal-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              K
            </div>
            <span className="font-bold text-2xl tracking-tight text-gray-900">Dr. Kirankumar</span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
            Expert orthopedic care dedicated to restoring mobility and enhancing quality of life through surgical precision and compassionate care.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-gray-50 text-gray-400 flex items-center justify-center hover:bg-violet-600 hover:text-white transition shadow-sm hover:shadow-lg"><Facebook size={18} /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-50 text-gray-400 flex items-center justify-center hover:bg-violet-600 hover:text-white transition shadow-sm hover:shadow-lg"><Twitter size={18} /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-50 text-gray-400 flex items-center justify-center hover:bg-violet-600 hover:text-white transition shadow-sm hover:shadow-lg"><Instagram size={18} /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-50 text-gray-400 flex items-center justify-center hover:bg-violet-600 hover:text-white transition shadow-sm hover:shadow-lg"><Youtube size={18} /></a>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Specialties</h4>
          <ul className="space-y-4 text-sm text-gray-500 font-medium">
            <li><Link to="/services" className="hover:text-violet-600 transition">Knee Replacement</Link></li>
            <li><Link to="/services" className="hover:text-violet-600 transition">Spine Surgery</Link></li>
            <li><Link to="/services" className="hover:text-violet-600 transition">Sports Injury Recovery</Link></li>
            <li><Link to="/services" className="hover:text-violet-600 transition">Trauma & Fracture Care</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Quick Links</h4>
          <ul className="space-y-4 text-sm text-gray-500 font-medium">
            <li><Link to="/about" className="hover:text-violet-600 transition">About Doctor</Link></li>
            <li><Link to="/dashboard" className="hover:text-violet-600 transition">Exp Dashboard</Link></li>
            <li><Link to="/achievements" className="hover:text-violet-600 transition">Achievements</Link></li>
            <li><Link to="/success" className="hover:text-violet-600 transition">Patient Stories</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-10 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">
          © 2024 Dr. Kirankumarr Orthopedics. All Rights Reserved.
        </p>
        <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">
           Made with <Heart size={10} className="text-rose-500 fill-rose-500" /> for Healthy Joints
        </div>
      </div>
    </footer>
  );
}
