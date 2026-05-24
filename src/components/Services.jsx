import React from 'react';
import { Headphones, Pill, MonitorSmartphone } from 'lucide-react';

export default function Services() {
  return (
    <div className="w-full flex justify-center mt-auto border-t border-gray-100 bg-white rounded-b-[2.5rem]">
      <div className="flex flex-col md:flex-row w-full max-w-6xl justify-between items-center px-8 py-10 divide-y md:divide-y-0 md:divide-x divide-gray-100">
        
        {/* Support Service */}
        <div className="flex items-center gap-4 px-8 w-full md:w-1/3 hover:-translate-y-1 transition-transform cursor-pointer">
          <div className="w-14 h-14 bg-blue-50 text-brand-blue rounded-xl flex items-center justify-center flex-shrink-0 relative overflow-hidden">
             <Headphones size={28} />
             <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-100 rounded-full"></div>
          </div>
          <div>
            <h4 className="font-bold text-brand-blue text-lg mb-1">Free support</h4>
            <p className="text-sm text-brand-slate leading-tight">An easy-to-use online<br/>Directory that lets you</p>
          </div>
        </div>

        {/* Chamber Service */}
        <div className="flex items-center gap-4 px-8 py-6 md:py-0 w-full md:w-1/3 hover:-translate-y-1 transition-transform cursor-pointer">
          <div className="w-14 h-14 bg-red-50 text-red-500 rounded-xl flex items-center justify-center flex-shrink-0 relative overflow-hidden">
             <Pill size={28} />
             <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-red-100 rounded-full"></div>
          </div>
          <div>
            <h4 className="font-bold text-brand-slate text-lg mb-1">Chambr Service</h4>
            <p className="text-sm text-brand-slate leading-tight">An easy-to-use online<br/>Directory that lets you</p>
          </div>
        </div>

        {/* Online Care */}
        <div className="flex items-center gap-4 px-8 w-full md:w-1/3 hover:-translate-y-1 transition-transform cursor-pointer">
          <div className="w-14 h-14 bg-teal-50 text-teal-500 rounded-xl flex items-center justify-center flex-shrink-0 relative overflow-hidden">
             <MonitorSmartphone size={28} />
             <div className="absolute -top-2 -left-2 w-6 h-6 bg-teal-100 rounded-full"></div>
          </div>
          <div>
            <h4 className="font-bold text-brand-slate text-lg mb-1">Online Care</h4>
            <p className="text-sm text-brand-slate leading-tight">An easy-to-use online<br/>Directory that lets you</p>
          </div>
        </div>

      </div>
    </div>
  );
}
