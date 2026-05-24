import React from 'react';
import { X } from 'lucide-react';

export default function HotspotCard({ title, description, rate, icon: Icon, onClose }) {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 bg-white/95 backdrop-blur-xl border border-blue-200 p-6 rounded-2xl shadow-2xl pointer-events-auto">
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 transition-colors"
      >
        <X size={20} />
      </button>
      
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
          <Icon size={24} />
        </div>
        <h3 className="text-xl font-bold text-gray-900">{title}</h3>
      </div>
      
      <p className="text-gray-600 text-sm mb-4 leading-relaxed">
        {description}
      </p>
      
      <div className="bg-gray-50 rounded-lg p-3 border border-gray-100 border-l-4 border-l-blue-500">
        <span className="text-xs text-gray-500 uppercase tracking-wider block mb-1 font-semibold">Success Rate</span>
        <span className="text-2xl font-bold text-blue-700">{rate}</span>
      </div>
    </div>
  );
}
