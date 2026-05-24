import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, Cell, PieChart, Pie } from 'recharts';
import { Activity, Clock, Heart, Users, TrendingUp, CheckCircle2 } from 'lucide-react';

const growthData = [
  { year: '2015', surgeries: 150 },
  { year: '2016', surgeries: 250 },
  { year: '2017', surgeries: 380 },
  { year: '2018', surgeries: 520 },
  { year: '2019', surgeries: 700 },
  { year: '2020', surgeries: 650 },
  { year: '2021', surgeries: 850 },
  { year: '2022', surgeries: 1100 },
  { year: '2023', surgeries: 1400 },
];

const treatmentData = [
  { name: 'Knee', value: 400, color: '#7c3aed' },
  { name: 'Spine', value: 300, color: '#14b8a6' },
  { name: 'Sports', value: 200, color: '#f59e0b' },
  { name: 'Trauma', value: 100, color: '#f43f5e' },
];

const successRateData = [
  { name: 'Success', value: 98, fill: '#14b8a6' },
  { name: 'Other', value: 2, fill: '#e5e7eb' },
];

const MetricCard = ({ title, value, icon: Icon, color, trend }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 space-y-4"
  >
    <div className="flex justify-between items-center">
      <div className={`p-3 rounded-2xl ${color} bg-opacity-10`}>
        <Icon className={color.replace('bg-', 'text-')} size={24} />
      </div>
      {trend && <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded-full">+{trend}%</span>}
    </div>
    <div>
      <p className="text-sm font-semibold text-gray-500">{title}</p>
      <h4 className="text-3xl font-bold text-gray-900">{value}</h4>
    </div>
  </motion.div>
);

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12 pb-32">
      <div className="space-y-2">
        <h2 className="text-4xl font-bold text-gray-900">Experience Dashboard</h2>
        <p className="text-gray-500">Real-time performance metrics and surgical analytical insights.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard title="Total Surgeries" value="5,000+" icon={Activity} color="bg-violet-600" trend="12" />
        <MetricCard title="Success Rate" value="98.2%" icon={CheckCircle2} color="bg-teal-500" />
        <MetricCard title="Happy Patients" value="2k+" icon={Heart} color="bg-rose-500" trend="8" />
        <MetricCard title="Recovery Avg" value="14 Days" icon={Clock} color="bg-amber-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <TrendingUp size={20} className="text-violet-600" /> Surgical Growth Track
            </h3>
            <select className="bg-gray-50 border-none text-xs font-bold rounded-lg px-3 py-2 outline-none">
              <option>Last 10 Years</option>
            </select>
          </div>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={growthData}>
                <defs>
                  <linearGradient id="colorSurg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#7c3aed" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="surgeries" stroke="#7c3aed" strokeWidth={4} fillOpacity={1} fill="url(#colorSurg)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col items-center justify-center">
          <h3 className="text-xl font-bold mb-8 text-center w-full">Surgery Success</h3>
          <div className="h-[250px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={successRateData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                  {successRateData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-black text-gray-900">98%</span>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Rate</span>
            </div>
          </div>
          <div className="w-full space-y-3 mt-4">
             <div className="flex justify-between items-center text-sm">
                <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-teal-500" /> Successful</span>
                <span className="font-bold">4,900</span>
             </div>
             <div className="flex justify-between items-center text-sm">
                <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-gray-200" /> Follow-ups</span>
                <span className="font-bold">100</span>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
         <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold mb-8">Treatment Distribution</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={treatmentData}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <Tooltip cursor={{fill: '#faf8ff'}} contentStyle={{ borderRadius: '12px' }} />
                  <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                    {treatmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
         </div>

         <div className="bg-gradient-to-br from-violet-600 to-teal-500 p-8 rounded-[2.5rem] shadow-xl text-white flex flex-col justify-center">
            <h3 className="text-2xl font-bold mb-4">Patient-Centric Outcomes</h3>
            <p className="text-violet-100 mb-8 leading-relaxed">
               Our data-driven approach focuses on reducing recovery time and maximizing longitudinal outcomes. Every chart reflects a commitment to clinical safety and precision.
            </p>
            <div className="grid grid-cols-2 gap-4">
               <div className="bg-white/10 p-4 rounded-2xl">
                  <MetricsIcon value="20%" label="Faster Recovery" />
               </div>
               <div className="bg-white/10 p-4 rounded-2xl">
                  <MetricsIcon value="0.5%" label="Complication Rate" />
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

const MetricsIcon = ({ value, label }) => (
  <div>
    <h5 className="text-2xl font-bold">{value}</h5>
    <p className="text-[10px] text-violet-200 uppercase font-bold tracking-widest">{label}</p>
  </div>
);
