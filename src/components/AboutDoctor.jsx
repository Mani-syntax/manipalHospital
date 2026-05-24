import React, { useEffect, useRef, useState } from 'react';
import { Award, GraduationCap, Medal, Star } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Counter = ({ end, duration = 2, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef();

  useEffect(() => {
    let obj = { val: 0 };
    gsap.to(obj, {
      val: end,
      duration: duration,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ref.current,
        start: "top 80%",
        once: true
      },
      onUpdate: () => setCount(Math.floor(obj.val))
    });
  }, [end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

export default function AboutDoctor() {
  const sectionRef = useRef();

  useEffect(() => {
    gsap.fromTo(".about-card", 
      { opacity: 0, y: 50 }, 
      {
        opacity: 1, 
        y: 0,
        stagger: 0.2,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-4 md:px-20 bg-gradient-to-b from-transparent to-[#03060c] relative z-20 pointer-events-auto">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-blue-400">
          Meet The Specialist
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Timeline / Experience */}
          <div className="about-card glass-card p-8">
            <div className="flex items-center gap-4 mb-6">
              <Star className="text-[#00E5FF]" size={32} />
              <h3 className="text-2xl font-semibold text-white">Experience</h3>
            </div>
            <ul className="space-y-4 text-gray-300">
              <li className="relative pl-6 before:content-[''] before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-[#00E5FF] before:rounded-full">
                <span className="font-bold text-white">Consultant - Orthopaedics</span>
                <p className="text-sm">Manipal Hospitals, Vijayawada</p>
              </li>
              <li className="relative pl-6 before:content-[''] before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-[#00E5FF] before:rounded-full">
                <span className="font-bold text-white">Extensive Experience</span>
                <p className="text-sm">Kasturba Medical College, Manipal</p>
              </li>
              <li className="relative pl-6 before:content-[''] before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-[#00E5FF] before:rounded-full">
                <span className="font-bold text-white">Fellowship in Joint Replacement Surgery</span>
                <p className="text-sm">Depuy J&J</p>
              </li>
            </ul>
          </div>

          {/* Education & Certs */}
          <div className="about-card glass-card p-8">
            <div className="flex items-center gap-4 mb-6">
              <GraduationCap className="text-[#00E5FF]" size={32} />
              <h3 className="text-2xl font-semibold text-white">Education</h3>
            </div>
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-bold text-white">M.S. (Orthopaedics)</h4>
                <p className="text-gray-400 text-sm">Orthopaedic Specialization</p>
              </div>
              <div>
                <h4 className="text-lg font-bold text-white">M.B.B.S.</h4>
                <p className="text-gray-400 text-sm">Medical Degree</p>
              </div>
              <div>
                <h4 className="text-lg font-bold text-white">FIJR</h4>
                <p className="text-gray-400 text-sm">Fellowship in Joint Replacement</p>
              </div>
            </div>
          </div>

          {/* Awards */}
          <div className="about-card glass-card p-8">
            <div className="flex items-center gap-4 mb-6">
              <Medal className="text-[#00E5FF]" size={32} />
              <h3 className="text-2xl font-semibold text-white">Awards</h3>
            </div>
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-bold text-white">4.9/5 Rating</h4>
                <p className="text-gray-400 text-sm">Based on Patient Reviews</p>
              </div>
              <div>
                <h4 className="text-lg font-bold text-white">Authored Publications</h4>
                <p className="text-gray-400 text-sm">BMJ, JAJS & Multiple Conferences</p>
              </div>
            </div>
          </div>
        </div>

        {/* Counter Metrics */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="about-card glass p-6 rounded-2xl text-center">
            <div className="text-4xl md:text-5xl font-bold text-[#00E5FF] mb-2">
              <Counter end={5000} suffix="+" />
            </div>
            <p className="text-sm text-gray-400 uppercase tracking-widest">Surgeries</p>
          </div>
          <div className="about-card glass p-6 rounded-2xl text-center">
            <div className="text-4xl md:text-5xl font-bold text-[#00E5FF] mb-2">
              <Counter end={12} suffix="+" />
            </div>
            <p className="text-sm text-gray-400 uppercase tracking-widest">Years Exp</p>
          </div>
          <div className="about-card glass p-6 rounded-2xl text-center">
            <div className="text-4xl md:text-5xl font-bold text-[#00E5FF] mb-2">
              <Counter end={98} suffix="%" />
            </div>
            <p className="text-sm text-gray-400 uppercase tracking-widest">Success</p>
          </div>
          <div className="about-card glass p-6 rounded-2xl text-center">
            <div className="text-4xl md:text-5xl font-bold text-[#00E5FF] mb-2">
              <Counter end={10} duration={2} suffix="k+" />
            </div>
            <p className="text-sm text-gray-400 uppercase tracking-widest">Happy Patients</p>
          </div>
        </div>
      </div>
    </section>
  );
}
