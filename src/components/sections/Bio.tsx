'use client';

import { motion } from 'framer-motion';
import { Reveal } from '@/components/ui/Reveal';

interface BioProps {
  data: {
    title: string;
    subtitle: string;
    description: string;
    portrait: string;
    history: Array<{ org: string; role: string; year: string }>;
  };
}

export function Bio({ data }: BioProps) {
  return (
    <section id="bio" className="min-h-screen flex flex-col items-center justify-center py-24 px-6 md:px-24 bg-white relative">
        <div className="max-w-5xl w-full">
            <div className="flex flex-col md:flex-row items-center gap-12 mb-24">
                <Reveal direction="right">
                    <div className="relative group">
                        <div className="absolute -inset-4 bg-brand-teal/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden border-8 border-slate-50 shadow-2xl relative">
                            <img 
                                src={data.portrait} 
                                alt={data.subtitle}
                                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                            />
                        </div>
                    </div>
                </Reveal>
                
                <div className="space-y-6">
                    <Reveal delay={0.2}>
                        <h2 className="text-4xl md:text-7xl font-black leading-[0.9] tracking-tighter text-brand-dark italic">
                            {data.title}
                        </h2>
                    </Reveal>
                    <Reveal delay={0.3}>
                        <p className="text-xl md:text-2xl font-black text-brand-teal tracking-tighter italic">
                            {data.subtitle}
                        </p>
                    </Reveal>
                </div>
            </div>

            <div className="text-slate-600 leading-relaxed font-medium mb-32 max-w-2xl">
                <Reveal delay={0.4}>
                    <p className="text-lg md:text-2xl">
                        {data.description}
                    </p>
                </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-16 border-t border-slate-100">
                {data.history.map((item, i) => (
                    <Reveal key={i} delay={0.6 + i * 0.1} direction="up">
                        <div className="group flex flex-col items-center text-center space-y-4">
                            <motion.div 
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center font-black text-slate-400 group-hover:bg-brand-teal group-hover:text-white transition-all shadow-sm"
                            >
                                {item.org}
                            </motion.div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{item.role}</p>
                                <p className="text-xs font-black">{item.year}</p>
                            </div>
                        </div>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
  );
}
