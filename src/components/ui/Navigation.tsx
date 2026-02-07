'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Briefcase, User, Mail, Square } from 'lucide-react';

const homeSections = [
  { id: 'intro', label: '00' },
  { id: 'bio', label: '01' },
  { id: 'process', label: '02' },
];

const mainPages = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/projects', label: 'Projects', icon: Briefcase },
  { path: '/about', label: 'About', icon: User },
  { path: '/contact', label: 'Contact', icon: Mail },
];

export function Navigation() {
  const [activeSection, setActiveSection] = useState('intro');
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    if (pathname !== '/') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    homeSections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [pathname]);

  return (
    <>
      {/* 1. Main Floating Navigation (Top on Desktop, Bottom on Mobile) */}
      <nav className={cn(
        "fixed left-1/2 -translate-x-1/2 z-[60] transition-all duration-500",
        "bottom-8 lg:bottom-auto lg:top-8", // Mobile bottom, Desktop top
        isScrolled ? "scale-90 opacity-100" : "scale-100 opactiy-100"
      )}>
        <div className="glass-morphism rounded-full px-4 py-2 flex items-center gap-1 border border-white/10 shadow-2xl backdrop-blur-3xl">
          {mainPages.map((page) => {
            const isActive = pathname === page.path;
            const Icon = page.icon;
            
            return (
              <Link
                key={page.path}
                href={page.path}
                className={cn(
                  "relative flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 group",
                  isActive ? "text-brand-dark" : "text-slate-400 hover:text-slate-600"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-white rounded-full shadow-sm"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <Icon className={cn(
                    "w-4 h-4 relative z-10 transition-transform duration-300",
                    isActive ? "scale-110" : "group-hover:scale-110"
                )} />
                <span className="text-[10px] font-black uppercase tracking-widest relative z-10 hidden md:block">
                  {page.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* 2. Side Section Progress Dots (Desktop Home Only) */}
      <AnimatePresence>
        {pathname === '/' && (
          <motion.aside 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-end gap-6"
          >
            {homeSections.map((section) => {
                const isActive = activeSection === section.id;
                return (
                    <a
                        key={section.id}
                        href={`#${section.id}`}
                        className="group flex items-center gap-4 py-1"
                    >
                        <span className={cn(
                            "text-[9px] font-black uppercase tracking-[0.3em] transition-all duration-500 transform",
                            isActive ? "opacity-100 translate-x-0 text-slate-800" : "opacity-0 translate-x-4 text-slate-400"
                        )}>
                            {section.label}
                        </span>
                        <div className="relative flex items-center justify-center">
                            <div className={cn(
                                "w-1 h-1 rounded-full transition-all duration-500",
                                isActive ? "bg-slate-800 scale-[2.5]" : "bg-slate-200 group-hover:bg-slate-400"
                            )} />
                            {isActive && (
                                <motion.div 
                                    layoutId="side-dot-active"
                                    className="absolute inset-[-6px] border border-slate-200 rounded-full"
                                />
                            )}
                        </div>
                    </a>
                )
            })}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
