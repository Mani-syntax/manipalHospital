import React from 'react';
import { MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export default function StickyContactBar() {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] w-full max-w-[200px] px-4 md:px-0">
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1 }}
        className="glass-card flex items-center justify-center p-3 rounded-2xl shadow-2xl shadow-teal-200/50 border-teal-50"
      >
        <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 group">
          <div className="w-12 h-12 bg-teal-50 text-brand rounded-xl flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-all duration-300">
            <MessageSquare size={24} />
          </div>
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">WhatsApp</span>
        </a>
      </motion.div>
    </div>
  );
}
