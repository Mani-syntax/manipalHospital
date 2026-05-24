import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, MessageSquare, Clock, ArrowRight, ExternalLink } from 'lucide-react';

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20 space-y-24 mb-32">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Get In Touch</h2>
        <p className="text-gray-500">Contact Dr. Kiran Kumar's clinical team for consultations, emergency trauma care, or visit our specialized facility.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <ContactCard icon={MapPin} title="Visit Us" content="123 Hospital Road, Medical District, City Center" color="text-brand" bgColor="bg-teal-50" />
        <ContactCard icon={Mail} title="Email Us" content="contact@drkiranortho.com" color="text-brand-light" bgColor="bg-cyan-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-[4rem] overflow-hidden shadow-2xl border border-gray-100 p-4 md:p-8">
        <div className="p-8 md:p-12 space-y-8">
           <h3 className="text-3xl font-bold text-gray-900">Quick Message</h3>
           <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <input type="text" placeholder="Your Name" className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-brand transition" />
                 <input type="email" placeholder="Email Address" className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-brand transition" />
              </div>
              <input type="text" placeholder="Subject" className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-brand transition" />
              <textarea placeholder="Tell us how we can help..." rows="5" className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-brand transition" />
              <button className="btn-primary w-full !py-5 flex items-center justify-center gap-2 group">
                 Send Message <ArrowRight className="group-hover:translate-x-2 transition" size={20} />
              </button>
           </form>
        </div>

        <div className="relative rounded-[3rem] overflow-hidden min-h-[400px] h-full bg-teal-50 group">
           <div className="absolute inset-0 bg-gradient-to-br from-brand/10 to-brand-light/10" />
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-16 h-16 bg-gradient-to-br from-brand to-brand-light text-white rounded-full flex items-center justify-center shadow-2xl animate-bounce">
                 <MapPin size={32} />
              </div>
           </div>
           <a href="https://google.com/maps" target="_blank" rel="noreferrer"
             className="absolute bottom-10 left-10 right-10 flex items-center justify-between p-6 bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl group-hover:-translate-y-2 transition-transform">
              <div>
                 <h4 className="font-bold text-gray-900">Dr. Kiran Ortho Clinic</h4>
                 <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-1">Open Now until 07:00 PM</p>
              </div>
              <div className="w-10 h-10 bg-brand text-white rounded-xl flex items-center justify-center">
                 <ExternalLink size={18} />
              </div>
           </a>
        </div>
      </div>

      {/* Emergency Section */}
      <section className="bg-brand rounded-[3rem] p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-teal-100">
         <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
               <Clock size={32} />
            </div>
            <div>
               <h3 className="text-2xl font-bold">Orthopedic Consultation</h3>
               <p className="text-teal-50">Reach out to us via the form above or message us on WhatsApp for specialized care.</p>
            </div>
         </div>
         <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="bg-white text-brand font-bold px-10 py-5 rounded-full hover:bg-gray-100 transition shadow-xl text-lg flex items-center gap-3">
            WhatsApp Us <MessageSquare size={24} />
         </a>
      </section>
    </div>
  );
}

const ContactCard = ({ icon: Icon, title, content, color, bgColor }) => (
  <motion.div whileHover={{ y: -10 }}
    className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-50 space-y-4 text-center hover:shadow-xl transition-all">
    <div className={`w-16 h-16 ${bgColor} ${color} rounded-3xl flex items-center justify-center mx-auto mb-4`}>
       <Icon size={28} />
    </div>
    <h3 className="text-xl font-bold text-gray-900">{title}</h3>
    <p className="text-gray-500 font-medium leading-relaxed">{content}</p>
  </motion.div>
);
