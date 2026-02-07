'use client';

import { motion } from 'framer-motion';
import { Reveal } from '@/components/ui/Reveal';

interface HeroProps {
  data: {
    title: string;
    subtitle: string;
    badge: string;
  };
}

export function Hero({ data }: HeroProps) {
  return (
    <section id="intro" className="min-h-screen bg-intro flex items-center px-12 md:px-24 relative overflow-hidden">
      {/* Large Background "U" shape */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="ux-bg-shape"
      >
        D
      </motion.div>
      
      <div className="relative z-10 w-full max-w-4xl">
        <div className="space-y-4">
          <Reveal delay={0.2}>
            <p className="text-white/80 font-bold text-xs tracking-[0.3em] uppercase mb-8">
              {data.subtitle}
            </p>
          </Reveal>
          
          <Reveal delay={0.4}>
            <h1 className="text-white text-6xl md:text-[10rem] font-black leading-[0.8] tracking-tighter">
              {data.title.split('\n').map((line, i) => (
                <span key={i}>{line}{i === 0 && <br />}</span>
              ))}
            </h1>
          </Reveal>

          <Reveal delay={0.6}>
            <div className="mt-12 flex items-center gap-6">
                <div className="h-px w-24 bg-white/20" />
                <p className="text-white/60 text-sm font-medium tracking-wide">SCROLL TO EXPERIENCE WEIGHTLESSNESS</p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Floating Red Badge logic (Antigravity physics) */}
      <motion.div
        animate={{ 
          y: [-20, 20, -20],
          rotate: [12, 18, 12],
          scale: [1, 1.05, 1]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-24 right-24 hidden lg:block"
      >
        <div className="w-24 h-24 bg-brand-red rounded-2xl flex items-center justify-center shadow-[0_30px_60px_rgba(239,68,68,0.4)] transform hover:scale-110 transition-transform">
            <div className="w-12 h-12 rounded-full border-[6px] border-white/20" />
        </div>
      </motion.div>
    </section>
  );
}
