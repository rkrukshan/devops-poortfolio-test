'use client';

import { motion } from 'framer-motion';
import { Reveal } from '@/components/ui/Reveal';

interface ProcessProps {
  data: {
    title: string;
    description: string;
    nodes: string[];
  };
}

export function Process({ data }: ProcessProps) {
  return (
    <section id="process" className="min-h-screen py-32 px-6 md:px-24 flex flex-col items-center justify-center bg-brand-dark text-white relative overflow-hidden">
        <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
                <div className="space-y-4">
                    <Reveal direction="right">
                        <h2 className="text-4xl md:text-8xl font-black italic tracking-tighter leading-none">{data.title}</h2>
                    </Reveal>
                    <Reveal delay={0.2} direction="right">
                        <div className="w-16 h-1 bg-brand-teal rounded-full" />
                    </Reveal>
                </div>
                
                <div className="text-white/40 leading-relaxed font-medium space-y-4 max-w-md">
                    <Reveal delay={0.3}>
                        <p className="text-lg">
                            I&apos;ve developed a standardized lifecycle to ensure rapid, reliable, and secure software delivery across cloud environments.
                        </p>
                    </Reveal>
                    <Reveal delay={0.4}>
                        <p className="text-lg">
                            {data.description}
                        </p>
                    </Reveal>
                </div>
            </div>

            <div className="relative flex items-center justify-center h-[500px]">
                {/* Central Core */}
                <Reveal delay={0.5} direction="up">
                    <div className="w-32 h-32 md:w-48 md:h-48 rounded-full glass border-2 border-brand-teal/50 flex items-center justify-center p-4 relative z-10 shadow-[0_0_80px_rgba(94,181,215,0.2)]">
                        <motion.div 
                            animate={{ rotate: 360 }}
                            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                            className="w-16 h-16 bg-brand-red rounded-2xl flex items-center justify-center shadow-xl transform rotate-12"
                        >
                            <div className="w-8 h-8 rounded-full border-4 border-white/30" />
                        </motion.div>
                    </div>
                </Reveal>

                {/* Orbiting Nodes */}
                {data.nodes.map((node, i) => {
                    const angle = (i * Math.PI * 2) / data.nodes.length;
                    const radius = 180;
                    const x = Math.cos(angle) * (radius * 1.2);
                    const y = Math.sin(angle) * radius;

                    return (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                            className="absolute flex flex-col items-center"
                            style={{
                                left: `calc(50% + ${x}px)`,
                                top: `calc(50% + ${y}px)`,
                                transform: 'translate(-50%, -50%)',
                            }}
                        >
                            <motion.div 
                                whileHover={{ scale: 1.1 }}
                                className="px-6 py-3 glass border border-white/10 rounded-full whitespace-nowrap shadow-xl hover:border-brand-teal transition-colors"
                            >
                                <span className="text-[10px] font-black tracking-[0.2em] uppercase">{node}</span>
                            </motion.div>
                        </motion.div>
                    );
                })}

                {/* Connection Ring */}
                <div className="absolute w-[450px] h-[380px] border border-white/5 rounded-[100%] pointer-events-none" />
            </div>
        </div>
    </section>
  );
}
