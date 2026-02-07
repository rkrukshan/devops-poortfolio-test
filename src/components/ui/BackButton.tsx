'use client';

import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export function BackButton() {
  const router = useRouter();

  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      onClick={() => router.back()}
      className="fixed top-8 left-8 z-50 flex items-center gap-3 px-6 py-3 glass rounded-full border-white/10 hover:bg-brand-teal group transition-all"
    >
      <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-white transition-colors">
        Back
      </span>
    </motion.button>
  );
}
