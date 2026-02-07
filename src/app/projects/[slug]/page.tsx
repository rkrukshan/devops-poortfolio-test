'use client';

import { use } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { CaseStudyModule } from '@/components/sections/CaseStudyModule';
import { BackButton } from '@/components/ui/BackButton';
import portfolio from '@/data/portfolio.json';
import { notFound } from 'next/navigation';

export default function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const project = portfolio.projects.find(p => p.id === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex flex-col">
      <BackButton />
      
      <section className="min-h-[70vh] flex items-center px-12 md:px-24 bg-brand-dark text-white relative overflow-hidden pt-32">
        <div className="ux-bg-shape opacity-10">{project.title.charAt(0)}</div>
        <div className="max-w-5xl relative z-10">
          <Reveal>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-teal mb-4">{project.category}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="text-6xl md:text-[8rem] font-black tracking-tighter leading-none mb-8">
                {project.title.toUpperCase()}
            </h1>
          </Reveal>
          <div className="flex gap-12 border-t border-white/10 pt-12">
            <Reveal delay={0.2}>
                <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-30 text-white">Role</p>
                    <p className="font-bold">{project.role}</p>
                </div>
            </Reveal>
            <Reveal delay={0.3}>
                <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-30 text-white">Timeline</p>
                    <p className="font-bold">{project.timeline}</p>
                </div>
            </Reveal>
          </div>
        </div>
      </section>

      {project.caseStudies?.map((study) => (
        <CaseStudyModule
          key={study.id}
          {...study}
        />
      ))}

      <section className="py-24 px-6 md:px-24 bg-white text-center">
        <Reveal direction="up">
            <h2 className="text-3xl font-black mb-8 italic">Want to see the full prototype?</h2>
            <a href="/contact" className="inline-block px-12 py-6 bg-brand-dark text-white rounded-full font-black uppercase tracking-widest hover:bg-brand-teal transition-colors">
                Request Access
            </a>
        </Reveal>
      </section>

      <footer className="py-24 px-6 text-center border-t border-slate-100 bg-white">
          <p className="text-[10px] font-black opacity-30 uppercase tracking-[0.2em] text-brand-dark">
            © 2026 RUKMANGHAN S — DEVOPS ENGINEER PORTFOLIO
          </p>
      </footer>
    </div>
  );
}
