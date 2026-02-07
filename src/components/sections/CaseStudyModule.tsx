'use client';

import { motion } from 'framer-motion';
import { FloatingWrapper } from '@/components/ui/FloatingWrapper';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface CaseStudyModuleProps {
  id: string;
  number: string;
  title: string;
  badge: string;
  description: string;
  subtitle?: string;
  image?: string;
  children?: ReactNode;
  reverse?: boolean;
  dark?: boolean;
}

export function CaseStudyModule({
  id,
  number,
  title,
  badge,
  description,
  subtitle,
  image,
  children,
  reverse,
  dark,
}: CaseStudyModuleProps) {
  return (
    <section
      id={id}
      className={cn(
        "min-h-screen py-24 md:py-32 px-6 md:px-24 flex items-center justify-center relative",
        dark ? "bg-brand-dark text-white" : "bg-white text-brand-dark"
      )}
    >
      <div className={cn(
        "max-w-[1400px] w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center",
        reverse && "lg:flex lg:flex-row-reverse"
      )}>
        <div className="space-y-12">
          <div className="space-y-6">
            <Reveal direction={reverse ? "left" : "right"}>
                <div className="flex items-center gap-4">
                    <span className="text-sm font-black opacity-20">{number}</span>
                    <span className="text-brand-teal text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 bg-brand-teal/5 border border-brand-teal/20 rounded-full">
                        {badge}
                    </span>
                </div>
            </Reveal>
            
            <Reveal delay={0.2} direction={reverse ? "left" : "right"}>
                <h2 className="text-5xl md:text-8xl font-black tracking-tighter leading-none">{title}</h2>
            </Reveal>

            {subtitle && (
                <Reveal delay={0.3} direction={reverse ? "left" : "right"}>
                    <p className="text-xl font-medium opacity-60 leading-relaxed max-w-md">
                        {subtitle}
                    </p>
                </Reveal>
            )}
          </div>
          
          <div className={cn(
              "text-lg leading-relaxed font-medium space-y-8",
              dark ? "text-white/40" : "text-slate-500"
          )}>
            {description.split('\n\n').map((p, i) => (
                <Reveal key={i} delay={0.4 + i * 0.1}>
                    <p>{p}</p>
                </Reveal>
            ))}
          </div>
        </div>

        <div className="w-full h-full min-h-[400px] md:min-h-[600px]">
            <Reveal delay={0.5} direction="up" width="100%">
                <FloatingWrapper yOffset={20} duration={8}>
                    <div className="relative isolate group">
                        <div className={cn(
                            "glass aspect-[4/3] w-full rounded-[3rem] overflow-hidden shadow-[0_80px_160px_-40px_rgba(0,0,0,0.2)] border-white/5 p-4",
                            !dark && "bg-slate-50 border-slate-200"
                        )}>
                            <div className="w-full h-full bg-white dark:bg-slate-900 rounded-[2.2rem] flex flex-col items-center justify-center overflow-hidden relative">
                                {image ? (
                                    <motion.img 
                                        initial={{ scale: 1.1 }}
                                        whileInView={{ scale: 1 }}
                                        transition={{ duration: 1.5 }}
                                        src={image} 
                                        alt={title}
                                        className="w-full h-full object-cover"
                                    />
                                ) : children || (
                                    <div className="w-full h-full p-12 space-y-8 relative">
                                        <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/10 to-transparent pointer-events-none" />
                                        <div className="w-full space-y-4">
                                            <div className="h-6 w-3/4 bg-current/5 rounded-full" />
                                            <div className="h-6 w-1/2 bg-current/5 rounded-full" />
                                        </div>
                                        <div className="w-full flex-1 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-white/5 flex items-center justify-center relative overflow-hidden">
                                            <p className="text-xs font-black uppercase tracking-[0.4em] opacity-10">Infrastructure Visualization</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                        
                        {/* Floating Action Chip */}
                        <div className="absolute -top-6 -right-6 w-20 h-20 bg-brand-red rounded-3xl flex items-center justify-center shadow-2xl z-20 transform rotate-12 group-hover:rotate-0 transition-transform duration-500">
                            <div className="w-8 h-8 rounded-full border-[6px] border-white/20" />
                        </div>
                    </div>
                </FloatingWrapper>
            </Reveal>
        </div>
      </div>
    </section>
  );
}
