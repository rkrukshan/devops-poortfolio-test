'use client';

import { motion } from 'framer-motion';
import { Reveal } from '@/components/ui/Reveal';
import { Mail, Linkedin, Twitter, ArrowRight } from 'lucide-react';
import { BackButton } from '@/components/ui/BackButton';
import portfolio from '@/data/portfolio.json';

export default function ContactPage() {
  const { contact } = portfolio;

  return (
    <div className="flex flex-col min-h-screen">
      <BackButton />
      
      <section className="flex-1 flex flex-col items-center justify-center px-6 md:px-24 bg-brand-teal relative overflow-hidden text-white pt-32">
        <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.1, scale: 1 }}
            className="ux-bg-shape"
        >
            C
        </motion.div>

        <div className="max-w-4xl w-full relative z-10 text-center space-y-12">
            <div className="space-y-4">
                <Reveal direction="down">
                    <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-none italic">{contact.title}</h1>
                </Reveal>
                <Reveal delay={0.2}>
                    <p className="text-xl md:text-2xl font-medium text-white/80">{contact.status}</p>
                </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                <Reveal delay={0.3} direction="right">
                    <a href={`mailto:${contact.email}`} className="group p-12 glass border-white/20 rounded-[3rem] block space-y-4 hover:bg-white hover:text-brand-teal transition-all">
                        <Mail className="w-8 h-8 opacity-50 group-hover:opacity-100" />
                        <div>
                            <p className="text-sm font-black uppercase tracking-widest opacity-50">Email Me</p>
                            <p className="text-2xl font-black">{contact.email}</p>
                        </div>
                    </a>
                </Reveal>
                <Reveal delay={0.4} direction="left">
                    <a href={`https://${contact.linkedin}`} className="group p-12 glass border-white/20 rounded-[3rem] block space-y-4 hover:bg-white hover:text-brand-teal transition-all">
                        <Linkedin className="w-8 h-8 opacity-50 group-hover:opacity-100" />
                        <div>
                            <p className="text-sm font-black uppercase tracking-widest opacity-50">Connect</p>
                            <p className="text-2xl font-black">{contact.linkedin}</p>
                        </div>
                    </a>
                </Reveal>
            </div>

            <Reveal delay={0.5} direction="up">
                <div className="flex justify-center gap-8">
                    {contact.socials.map((social) => (
                        <a key={social.label} href={social.url} className="font-bold uppercase tracking-[0.2em] text-xs opacity-60 hover:opacity-100 transition-opacity">
                            {social.label}
                        </a>
                    ))}
                </div>
            </Reveal>
        </div>
      </section>

      <footer className="py-12 px-6 text-center bg-brand-teal text-white/40 border-t border-white/10">
          <p className="text-[10px] font-black uppercase tracking-[0.2em]">
            © 2026 RUKMANGHAN S — DEVOPS & CLOUD ARCHITECTURE
          </p>
      </footer>
    </div>
  );
}
