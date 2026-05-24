import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function MetricsOverlay() {
  const containerRef = useRef();
  
  useEffect(() => {
    const panels = gsap.utils.toArray('.metric-panel');
    
    panels.forEach((panel) => {
      gsap.fromTo(panel, 
        { opacity: 0, x: -50 }, 
        {
          opacity: 1, 
          x: 0,
          scrollTrigger: {
            trigger: panel,
            start: "top 80%",
            end: "bottom 20%",
            scrub: true,
          }
        }
      );
    });
  }, []);

  return (
    <section ref={containerRef} className="w-full flex justify-start items-center relative" style={{ height: "200vh" }}>
      <div className="sticky top-1/3 left-10 md:left-20 flex flex-col gap-12 w-full md:w-1/3 z-20 pointer-events-none">
        
        <div className="metric-panel bg-[#0c1322]/80 backdrop-blur-md p-6 rounded-2xl border-l-4 border-[#00E5FF] shadow-[0_0_30px_rgba(0,229,255,0.1)]">
          <h3 className="text-4xl font-extrabold text-[#00E5FF] mb-2">15+ Years</h3>
          <p className="text-gray-300 text-lg font-medium">Of Medical Excellence</p>
        </div>
        
        <div className="metric-panel bg-[#0c1322]/80 backdrop-blur-md p-6 rounded-2xl border-l-4 border-[#00E5FF] shadow-[0_0_30px_rgba(0,229,255,0.1)]">
          <h3 className="text-4xl font-extrabold text-[#00E5FF] mb-2">5000+</h3>
          <p className="text-gray-300 text-lg font-medium">Successful Surgeries</p>
        </div>
        
        <div className="metric-panel bg-[#0c1322]/80 backdrop-blur-md p-6 rounded-2xl border-l-4 border-[#00E5FF] shadow-[0_0_30px_rgba(0,229,255,0.1)]">
          <h3 className="text-4xl font-extrabold text-[#00E5FF] mb-2">98%</h3>
          <p className="text-gray-300 text-lg font-medium">Procedure Success Rate</p>
        </div>
        
      </div>
    </section>
  );
}
