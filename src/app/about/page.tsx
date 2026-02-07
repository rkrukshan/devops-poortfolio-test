'use client';

import { motion } from 'framer-motion';
import { Reveal } from '@/components/ui/Reveal';
import { CaseStudyModule } from '@/components/sections/CaseStudyModule';
import { BackButton } from '@/components/ui/BackButton';
import portfolio from '@/data/portfolio.json';

export default function AboutPage() {
  const { aboutPhilosophy } = portfolio;

  return (
    <div className="flex flex-col">
      <BackButton />
      
      <section className="min-h-[60vh] flex items-center px-12 md:px-24 bg-brand-dark text-white relative overflow-hidden">
        <div className="ux-bg-shape opacity-10">A</div>
        <div className="max-w-4xl relative z-10 pt-32">
          <Reveal>
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-none mb-8">About Me</h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-xl md:text-3xl font-medium text-white/60 max-w-2xl leading-relaxed">
              Synthesizing complex infrastructure needs into resilient digital foundations.
            </p>
          </Reveal>
        </div>
      </section>

      <CaseStudyModule
        id="philosophy"
        number="01"
        badge="PHILOSOPHY"
        title={aboutPhilosophy.title}
        description={aboutPhilosophy.description}
        image={aboutPhilosophy.image}
      />
      
      <section className="py-24 px-12 md:px-24 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24">
            <Reveal direction="right">
                <div className="space-y-8">
                    <h2 className="text-4xl font-black tracking-tighter text-brand-dark italic">My Expertise</h2>
                    <ul className="space-y-4 text-lg font-medium text-slate-500">
                        <li>— Infrastructure as Code (Terraform)</li>
                        <li>— Kubernetes Orchestration</li>
                        <li>— CI/CD Pipeline Automation</li>
                        <li>— Cloud Architecture (AWS/GCP)</li>
                        <li>— Site Reliability Engineering</li>
                    </ul>
                </div>
            </Reveal>
            <Reveal direction="left" delay={0.2}>
                <div className="space-y-8">
                    <h2 className="text-4xl font-black tracking-tighter text-brand-dark italic">Honors</h2>
                    <ul className="space-y-4 text-lg font-medium text-slate-500">
                      <li>— AWS Solutions Architect Professional</li>
                      <li>— Certified Kubernetes Administrator</li>
                      <li>— Google Cloud Professional Architect</li>
                    </ul>
                </div>
            </Reveal>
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
