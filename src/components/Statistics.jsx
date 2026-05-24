import React from 'react';

export default function Statistics() {
  return (
    <div className="w-full flex justify-start items-center gap-12 md:gap-24 px-8 pb-12 mt-4">
      <div>
        <h3 className="text-3xl font-bold text-brand-blue mb-1">50k+</h3>
        <p className="text-brand-slate font-medium text-sm">Happy patient</p>
      </div>
      <div>
        <h3 className="text-3xl font-bold text-brand-blue mb-1">350+</h3>
        <p className="text-brand-slate font-medium text-sm">Specialist Doctor</p>
      </div>
      <div>
        <h3 className="text-3xl font-bold text-brand-blue mb-1">98%</h3>
        <p className="text-brand-slate font-medium text-sm">Our Success</p>
      </div>
    </div>
  );
}
