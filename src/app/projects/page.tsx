'use client';

import { motion } from 'framer-motion';
import { Reveal } from '@/components/ui/Reveal';
import Link from 'next/link';
import { BackButton } from '@/components/ui/BackButton';
import portfolio from '@/data/portfolio.json';

export default function ProjectsPage() {
  return (
    <div className="flex flex-col">
      <BackButton />
      
      <section className="min-h-[50vh] flex items-center px-12 md:px-24 bg-white relative overflow-hidden">
        <div className="ux-bg-shape opacity-5 text-brand-dark">P</div>
        <div className="max-w-4xl relative z-10 pt-32">
          <Reveal>
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-none text-brand-dark">Projects</h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-xl md:text-2xl font-medium text-slate-400 mt-8">Selected works from 2024 to 2026.</p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 px-6 md:px-24 bg-white">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            {portfolio.projects.map((project, i) => (
                <Reveal key={project.id} delay={0.3 + i * 0.1} direction="up" width="100%">
                    <Link href={`/projects/${project.id}`} className="group block space-y-6">
                        <div className="relative aspect-[16/10] rounded-[2.5rem] overflow-hidden shadow-2xl">
                            <motion.img 
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.8 }}
                                src={project.image} 
                                alt={project.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-brand-dark/0 group-hover:bg-brand-dark/20 transition-colors duration-500" />
                            <div className="absolute top-8 right-8 w-12 h-12 bg-white rounded-full flex items-center justify-center translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                                <span className="text-brand-dark">→</span>
                            </div>
                        </div>
                        <div className="px-4">
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-teal mb-1">{project.category}</p>
                            <h2 className="text-3xl font-black tracking-tighter">{project.title}</h2>
                        </div>
                    </Link>
                </Reveal>
            ))}
        </div>
      </section>

      <footer className="py-24 px-6 text-center border-t border-slate-100 bg-white">
          <p className="text-[10px] font-black opacity-30 uppercase tracking-[0.2em] text-brand-dark">
            © 2026 RUKMANGHAN S — DEVOPS ENGINEER PORTFOLIO
          </p>
      </footer>
    </div>
  );
}
