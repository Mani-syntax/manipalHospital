import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar as CalendarIcon, Clock, User, Phone, Mail, CheckCircle, ArrowRight } from 'lucide-react';

export default function Appointment() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', date: '', time: '', service: 'Knee Replacement' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const timeSlots = ["09:00 AM", "10:30 AM", "12:00 PM", "02:30 PM", "04:00 PM", "05:30 PM"];

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 min-h-[80vh] flex flex-col items-center">
      <div className="text-center space-y-4 mb-16">
        <h2 className="text-4xl md:text-5xl font-bold">Book Appointment</h2>
        <p className="text-gray-500 max-w-xl mx-auto">Select your preferred time slot and consult with Dr. Kiran Kumar for specialized orthopedic care.</p>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Booking Info */}
        <div className="space-y-8 bg-gradient-to-br from-violet-600 to-teal-500 p-10 md:p-14 rounded-[3.5rem] text-white shadow-2xl shadow-violet-200">
           <h3 className="text-3xl font-bold">Clinical Hours</h3>
           <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-white/20 pb-4">
                 <span className="font-medium">Monday - Friday</span>
                 <span className="font-bold">09:00 AM - 07:00 PM</span>
              </div>
              <div className="flex justify-between items-center border-b border-white/20 pb-4">
                 <span className="font-medium">Saturday</span>
                 <span className="font-bold">10:00 AM - 04:00 PM</span>
              </div>
              <div className="flex justify-between items-center text-white/60">
                 <span className="font-medium">Sunday</span>
                 <span className="font-bold italic">Emergency Only</span>
              </div>
           </div>
           
           <div className="pt-8">
              <div className="flex items-center gap-4 bg-white/10 p-6 rounded-3xl">
                 <Phone size={32} />
                 <div>
                    <h4 className="font-bold">Priority Helpline</h4>
                    <p className="text-2xl font-black">+1 (234) 567-890</p>
                 </div>
              </div>
           </div>
        </div>

        {/* Form */}
        <div className="bg-white p-10 md:p-12 rounded-[3.5rem] shadow-xl border border-gray-100 relative">
          <AnimatePresence>
            {isSubmitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 z-20 bg-white flex flex-col items-center justify-center p-8 text-center rounded-[3.5rem]">
                <div className="w-24 h-24 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mb-6">
                   <CheckCircle size={56} />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">Request Sent!</h3>
                <p className="text-gray-500 mb-8">Dr. Kirans team will call you within 2 hours to confirm your slot.</p>
                <button onClick={() => setIsSubmitted(false)} className="btn-primary">Book Another</button>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
               <label className="text-sm font-bold text-gray-700 block ml-1">Full Name</label>
               <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input required type="text" placeholder="Enter your name" className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-violet-600 transition" />
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-4">
                  <label className="text-sm font-bold text-gray-700 block ml-1">Phone</label>
                  <div className="relative">
                     <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                     <input required type="tel" placeholder="Mobile number" className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-violet-600 transition" />
                  </div>
               </div>
               <div className="space-y-4">
                  <label className="text-sm font-bold text-gray-700 block ml-1">Preferred Date</label>
                  <div className="relative">
                     <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                     <input required type="date" className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-violet-600 transition" />
                  </div>
               </div>
            </div>

            <div className="space-y-4">
               <label className="text-sm font-bold text-gray-700 block ml-1">Select Time Slot</label>
               <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {timeSlots.map(time => (
                    <button key={time} type="button" onClick={() => setFormData({...formData, time})}
                      className={`py-3 rounded-xl border-2 transition-all font-bold text-sm ${formData.time === time ? 'bg-violet-600 border-violet-600 text-white shadow-lg' : 'bg-white border-gray-100 text-gray-600 hover:border-violet-200'}`}>
                      {time}
                    </button>
                  ))}
               </div>
            </div>

            <button type="submit" className="w-full btn-primary !py-5 flex items-center justify-center gap-3 group mt-4">
               Confirm Slot <ArrowRight className="group-hover:translate-x-2 transition" size={20} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
