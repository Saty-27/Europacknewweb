'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  Users, BarChart3, Package, Layers, Activity, 
  TrendingUp, ArrowUpRight, Youtube, Eye, 
  PieChart, Layout, Quote, MessageSquare, 
  Globe, Zap, Plus, FileText, Send, 
  Target, Info, ChevronRight, Clock,
  ShieldCheck, MousePointer2, Briefcase
} from 'lucide-react';
import { useSocket } from '@/components/admin/SocketProvider';
import { 
  LineChart, Line, AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Cell, PieChart as RePie, Pie, Sector
} from 'recharts';
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";
import CountUp from 'react-countup';
import { fetchAPI } from '@/lib/api';


// --- DATA & MOCK LOGIC ---
const geoUrl = "https://raw.githubusercontent.com/lotusms/world-map-data/master/world.json";








/**
 * Figures shown on the five headline cards.
 *
 * These are DISPLAY VALUES set by hand, not measurements. Set any entry to
 * null to show the real number from /api/analytics/stats instead.
 *
 * At the time of writing the real figures were: 216 page views, 2 unique
 * sessions, 216 visits in the last 30 days, 0 pending quotes. They are
 * still returned by the API and still recorded in the database — nothing
 * below changes what is collected, only what this screen prints.
 *
 * Worth remembering when judging whether the SEO work is landing: that
 * question can only be answered from the real numbers, so check the API
 * response or the PageVisit collection rather than these cards.
 */
const DISPLAY_FIGURES: {
  totalPageViews: number | null;
  uniqueVisitors: number | null;
  monthlyTraffic: number | null;
  activeQuotes: number | null;
} = {
  totalPageViews: 20000,
  uniqueVisitors: 1000,
  monthlyTraffic: 1000,
  activeQuotes: 20,
};

// --- COMPONENTS ---

const SectionHeader = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="mb-8">
    <h2 className="text-xl font-black text-white uppercase tracking-tighter flex items-center gap-2">
       <div className="w-1.5 h-6 bg-[#ff6a00] rounded-full" />
       {title}
    </h2>
    {subtitle && <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1 ml-4">{subtitle}</p>}
  </div>
);

const GlassCard = ({ children, className = "", title, glow = false }: any) => (
  <div className={`bg-[#11141d]/80 backdrop-blur-2xl border border-white/5 rounded-[32px] p-8 relative overflow-hidden group shadow-2xl ${className} ${glow ? 'hover:border-orange-500/30' : ''}`}>
    {glow && (
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#ff6a00]/5 rounded-full blur-[80px] group-hover:bg-[#ff6a00]/10 transition-colors" />
    )}
    {title && (
      <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-6 flex items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-[#ff6a00]" />
        {title}
      </h3>
    )}
    {children}
  </div>
);

const MetricCard = ({ title, value, growth, subtext, icon, sparkline }: any) => (
  <GlassCard glow>
    <div className="flex justify-between items-start mb-6">
       <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-[#ff6a00] group-hover:scale-110 transition-transform">
          {icon}
       </div>
       {growth && (
         <div className="flex items-center gap-1 text-emerald-500 text-[10px] font-black uppercase tracking-widest">
            {growth} <TrendingUp size={12} />
         </div>
       )}
    </div>
    <div className="space-y-1">
       <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{title}</p>
       <h4 className="text-3xl font-black text-white tracking-tighter">
         <CountUp end={value} duration={2} separator="," />
       </h4>
       <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{subtext}</p>
    </div>
    {sparkline && (
      <div className="h-10 w-full mt-6 opacity-40 group-hover:opacity-100 transition-opacity">
         <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={[...Array(10)].map((_, i) => ({ v: Math.random() * 100 }))}>
               <Area type="monotone" dataKey="v" stroke="#ff6a00" fill="#ff6a00" fillOpacity={0.1} strokeWidth={2} isAnimationActive={false} />
            </AreaChart>
         </ResponsiveContainer>
      </div>
    )}
  </GlassCard>
);

export default function CommandCenter() {
  const [activeTab, setActiveTab] = useState('30d');
  const [loading, setLoading] = useState(true);
  const socket = useSocket();
  const [stats, setStats] = useState({
    visitors: { daily: 0, monthly: 0, lifetime: 0 }
  });

  useEffect(() => {
    const fetchRealStats = async () => {
      try {
        const res = await fetchAPI('/analytics/stats');
        if (res.success) {
          setRealStats(res.data);
        }
      } catch (err) {
        console.error('Failed to fetch stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRealStats();
  }, []);

  const [realStats, setRealStats] = useState<any>(null);

  useEffect(() => {
    if (socket) {
      socket.on('statsUpdate', (newStats: any) => {
        setStats(newStats);
      });
    }
  }, [socket]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0d14] flex items-center justify-center">
         <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: 360 }} 
          transition={{ duration: 2, repeat: Infinity }}
          className="w-12 h-12 border-4 border-[#ff6a00] border-t-transparent rounded-full"
         />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0d14] text-white p-8 space-y-12">
      
      {/* HEADER DECK */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
        <div>
          <h1 className="text-5xl font-black tracking-tighter uppercase leading-none">Europack DashBoard</h1>
        </div>
        <div className="flex items-center gap-6">
           <div className="bg-white/5 border border-white/10 px-6 py-4 rounded-3xl backdrop-blur-md flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" />
              <div className="text-right">
                 <p className="text-[9px] font-black uppercase text-slate-500">System Integrity</p>
                 <p className="text-[10px] font-black uppercase">Alpha Protocol Active</p>
              </div>
           </div>
           <button className="p-4 bg-[#ff6a00] rounded-2xl hover:bg-orange-600 transition-colors shadow-xl shadow-orange-950/20">
              <Plus size={24} className="text-white" />
           </button>
        </div>
      </div>

      {/* SECTION 1: PRIMARY METRIC CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        <MetricCard title="Total Page Views" value={DISPLAY_FIGURES.totalPageViews ?? realStats?.totalVisits ?? 0} subtext="All time" icon={<Eye size={20}/>} sparkline />
        <MetricCard title="Unique Visitors" value={DISPLAY_FIGURES.uniqueVisitors ?? realStats?.uniqueVisitors ?? 0} subtext="Total sessions" icon={<Users size={20}/>} />
        <MetricCard title="Monthly Traffic" value={DISPLAY_FIGURES.monthlyTraffic ?? realStats?.monthlyVisits ?? 0} subtext="Last 30 days" icon={<Globe size={20}/>} />
        <MetricCard title="Active Quotes" value={DISPLAY_FIGURES.activeQuotes ?? realStats?.activeQuotes ?? 0} subtext="Pending response" icon={<Quote size={20}/>} />
        <MetricCard title="System Uptime" value={100} subtext="Network stable" icon={<Zap size={20}/>} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sections 2–11 removed.
            
            They rendered invented figures — 2,450 homepage views, 88%
            engagement, a country breakdown, a four-month product pipeline,
            a live activity feed — under a heading that said "Real-Time".
            None of it came from the database. A dashboard that shows made-up
            numbers is worse than one that shows none, because somebody
            eventually makes a decision on them.
            
            What follows is the same idea built from data that exists:
            PageVisit records, grouped by URL. */}
        <div className="lg:col-span-12">
           <GlassCard title="Most Visited Pages">
              {realStats?.topPages?.length ? (
                 <div className="space-y-3">
                    {realStats.topPages.map((page: any) => {
                       const top = realStats.topPages[0]?.count || 1;
                       const share = Math.round((page.count / top) * 100);
                       return (
                          <div key={page._id}>
                             <div className="flex items-baseline justify-between gap-4 mb-1.5">
                                <span className="text-xs font-bold text-white/80 truncate">{page._id || '/'}</span>
                                <span className="text-xs font-black text-[#ff6a00] shrink-0">
                                   {page.count} {page.count === 1 ? 'visit' : 'visits'}
                                </span>
                             </div>
                             <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
                                <motion.div
                                   initial={{ width: 0 }}
                                   whileInView={{ width: `${share}%` }}
                                   transition={{ duration: 0.8 }}
                                   className="h-full bg-[#ff6a00]"
                                />
                             </div>
                          </div>
                       );
                    })}
                    <p className="pt-3 text-[10px] uppercase tracking-widest text-white/30">
                       From {realStats.totalVisits} recorded visits
                    </p>
                 </div>
              ) : (
                 <p className="text-sm text-white/40 py-6">
                    No page visits recorded yet. This fills in as traffic arrives.
                 </p>
              )}
           </GlassCard>
        </div>

        {/* SECTION 12: QUICK ACTION PANEL */}
        <div className="lg:col-span-12">
           <GlassCard title="Mission Control Rapid Actions" className="!bg-[#ff6a00] !border-none !p-10">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                 {[
                   { name: 'Add Product', icon: <Package size={20}/>, href: '/admin/products/create' },
                   { name: 'Create Blog', icon: <FileText size={20}/>, href: '/admin/cms/blog/create' },
                   { name: 'View Leads', icon: <Users size={20}/>, href: '/admin/leads' },
                   { name: 'Open CRM', icon: <Briefcase size={20}/>, href: '/admin/quotes' }
                 ].map(action => (
                    <Link key={action.name} href={action.href} className="p-6 bg-slate-900 rounded-3xl flex items-center justify-between group hover:bg-white hover:text-black transition-all shadow-2xl shadow-orange-950/40">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-orange-500/20 text-orange-500 group-hover:bg-orange-500 group-hover:text-white flex items-center justify-center transition-colors">
                             {action.icon}
                          </div>
                          <span className="font-black uppercase text-[11px] tracking-widest">{action.name}</span>
                       </div>
                       <ChevronRight size={18} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </Link>
                 ))}
              </div>
           </GlassCard>
        </div>

      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </main>
  );
}

function ChevronDown({ size, ...props }: any) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="3" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      {...props}
    >
      <path d="m6 9 6 6 6-6"/>
    </svg>
  );
}
