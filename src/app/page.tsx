import { Hero } from "@/components/sections/Hero";
import { Bio } from "@/components/sections/Bio";
import { Process } from "@/components/sections/Process";
import { CaseStudyModule } from "@/components/sections/CaseStudyModule";
import portfolio from "@/data/portfolio.json";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero data={portfolio.hero} />
      <Bio data={portfolio.bio} />
      <Process data={portfolio.process} />
      
      {portfolio.caseStudies.map((study) => (
        <CaseStudyModule
          key={study.id}
          {...study}
        />
      ))}

      <footer className="py-24 px-6 text-center border-t border-slate-100 bg-white">
          <p className="text-[10px] font-black opacity-30 uppercase tracking-[0.2em] text-brand-dark">
            © 2026 RUKMANGHAN S — DEVOPS ENGINEER PORTFOLIO
          </p>
      </footer>
    </div>
  );
}
