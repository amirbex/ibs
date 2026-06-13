import React, { useState } from 'react';
import { presentationData } from './data';
import { Accordion } from './components/Accordion';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu, X, CheckSquare, Target, CheckCircle2,
  Droplets, Coffee, Briefcase, Factory,
  Users, BookOpen, Layers, Monitor, PhoneCall,
  MapPin, Wrench, ShieldCheck, Map, Banknote, FileText, ChevronLeft
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  GlassWater: Droplets,
  Coffee: Coffee,
  Briefcase: Briefcase,
  Factory: Factory
};

function Section({ children, className = "", id }: { children: React.ReactNode, className?: string, id?: string }) {
  return (
    <section id={id} className={`min-h-[80vh] flex flex-col justify-center py-20 ${className}`}>
      <div className="w-full max-w-6xl mx-auto px-6">
        {children}
      </div>
    </section>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -40% 0px' }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { id: 'mission', label: 'معرفی و مأموریت' },
    { id: 'departments', label: 'دپارتمان‌ها و خدمات' },
    { id: 'spaces', label: 'فضاها و تجهیزات' },
    { id: 'team', label: 'ساختار و مسیر' },
    { id: 'advantages', label: 'مزایا و اسناد' }
  ];

  return (
    <div className="min-h-screen font-sans bg-[var(--color-bg-main)] text-[var(--color-text-main)] selection:bg-[var(--color-brand-primary-light)] selection:text-[var(--color-text-main)]" dir="rtl">
      
      {/* HEADER */}
      <header className="sticky top-0 bg-[var(--color-bg-card)]/90 backdrop-blur-md z-40 border-b border-[var(--color-border)] shadow-sm">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-black text-[var(--color-brand-primary)] tracking-wider">IBS</span>
            <span className="h-6 w-px bg-[var(--color-border)]"></span>
            <span className="text-[var(--color-brand-secondary)] font-medium text-sm hidden sm:block">Iran Bar School | مدرسه بار ایران</span>
          </div>
          <div className="hidden lg:flex items-center gap-2">
             {navLinks.map((link) => (
               <a 
                 key={link.id} 
                 href={`#${link.id}`} 
                 className={`px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${activeSection === link.id ? 'bg-[var(--color-brand-primary)] text-white shadow-md shadow-[var(--color-brand-primary)]/20' : 'text-[var(--color-text-muted)] hover:bg-[var(--color-bg-main)] hover:text-[var(--color-brand-secondary)]'}`}
               >
                 {link.label}
               </a>
             ))}
          </div>
          <button 
             className="lg:hidden p-2 text-[var(--color-text-main)] hover:bg-[var(--color-bg-main)] rounded-lg transition-colors border border-[var(--color-border)]"
             onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
             {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
         {isMenuOpen && (
            <motion.div 
               initial={{ opacity: 0, height: 0 }}
               animate={{ opacity: 1, height: 'auto' }}
               exit={{ opacity: 0, height: 0 }}
               className="lg:hidden bg-[var(--color-bg-card)] border-b border-[var(--color-border)] overflow-hidden sticky top-20 z-30 shadow-lg"
            >
               <div className="flex flex-col p-4 space-y-1">
                 {navLinks.map((link) => (
                   <a 
                     key={link.id} 
                     href={`#${link.id}`} 
                     onClick={() => setIsMenuOpen(false)} 
                     className={`font-medium py-3 px-4 rounded-xl transition-all duration-300 ${activeSection === link.id ? 'bg-[var(--color-brand-primary)] text-white shadow-md' : 'text-[var(--color-text-muted)] hover:bg-[var(--color-bg-main)]'}`}
                   >
                     {link.label}
                   </a>
                 ))}
               </div>
            </motion.div>
         )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <Section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-brand-primary-light)]/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[var(--color-brand-accent)]/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col items-center justify-center text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-[var(--color-brand-primary)] mb-6 leading-tight"
          >
            {presentationData.hero.title}
          </motion.h1>
          <motion.h2 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.2 }}
             className="text-xl md:text-2xl text-[var(--color-brand-secondary)] font-medium max-w-3xl mb-12 leading-relaxed"
          >
            {presentationData.hero.description}
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-[var(--color-bg-card)]/80 backdrop-blur border border-[var(--color-border)] rounded-3xl p-8 md:p-12 w-full max-w-4xl shadow-xl shadow-[var(--color-border)]"
          >
            <div className="flex flex-col gap-y-4">
               <span className="text-sm font-semibold text-[var(--color-brand-accent)] mb-2 uppercase tracking-wide">هدف غایی مرکز</span>
               <p className="text-lg font-medium text-[var(--color-text-main)] leading-loose">{presentationData.hero.outcome}</p>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* MISSION & VISION */}
      <Section id="mission" className="bg-[var(--color-bg-card)]/40 border-y border-[var(--color-border)]">
         <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="max-w-4xl mx-auto space-y-8"
         >
           <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-brand-secondary)] mb-10 text-center">
             جایگاه و مأموریت 
           </h2>
           
           <div className="bg-[var(--color-brand-primary-light)]/10 border-r-4 border-[var(--color-brand-primary)] p-8 rounded-l-3xl">
             <div className="flex items-center gap-3 mb-4">
               <Target className="w-8 h-8 text-[var(--color-brand-primary)]" />
               <h3 className="text-2xl font-bold text-[var(--color-brand-secondary-dark)]">مأموریت</h3>
             </div>
             <p className="text-lg text-[var(--color-text-muted)] leading-loose text-justify">
               {presentationData.missionVision.mission}
             </p>
           </div>
           
           <div className="bg-[var(--color-brand-accent)]/10 border-r-4 border-[var(--color-brand-accent)] p-8 rounded-l-3xl">
             <div className="flex items-center gap-3 mb-4">
               <BookOpen className="w-8 h-8 text-[#D4AA30]" />
               <h3 className="text-2xl font-bold text-[var(--color-brand-secondary-dark)]">چشم‌انداز</h3>
             </div>
             <p className="text-lg text-[var(--color-text-muted)] leading-loose text-justify">
               {presentationData.missionVision.vision}
             </p>
           </div>
         </motion.div>
      </Section>

      {/* DEPARTMENTS */}
      <Section id="departments">
         <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-brand-secondary)] mb-4 text-center">
           حوزه‌های اصلی آموزشی IBS
         </h2>
         <p className="text-center text-lg text-[var(--color-text-muted)] mb-16 max-w-2xl mx-auto">
           با توجه به تمرکز آموزشگاه، سرفصل‌ها به چهار دپارتمان اصلی تقسیم می‌شوند.
         </p>

         <div className="max-w-5xl mx-auto space-y-6">
           {presentationData.departments.map((dep, idx) => {
             const Icon = iconMap[dep.icon] || CheckSquare;
             return (
               <Accordion 
                 key={idx} 
                 title={dep.title} 
                 content={
                   <div className="space-y-6">
                     <div className="flex items-start gap-4 text-[var(--color-brand-secondary)] mb-4 p-4 bg-[var(--color-brand-secondary)]/5 rounded-xl border border-[var(--color-brand-secondary)]/10">
                       <Icon className="w-8 h-8 text-[var(--color-brand-primary)] shrink-0" />
                       <span className="font-medium text-lg leading-relaxed text-[var(--color-brand-secondary-dark)]">{dep.description}</span>
                     </div>
                     <h4 className="font-bold text-[var(--color-text-main)] mb-3 flex items-center gap-2">
                        <ChevronLeft className="w-5 h-5 text-[var(--color-brand-accent)]" />
                        زیرشاخه‌های پیشنهادی:
                     </h4>
                     <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-6 text-[var(--color-text-muted)]">
                       {dep.items.map((item, id) => (
                         <li key={id} className="flex items-start gap-2">
                           <div className="w-2 h-2 rounded-full bg-[var(--color-brand-primary-light)] mt-2 shrink-0"></div>
                           <span className="leading-relaxed">{item}</span>
                         </li>
                       ))}
                     </ul>
                   </div>
                 } 
               />
             );
           })}
         </div>
      </Section>

      {/* SERVICES & MARKETS & REGISTRATION */}
      <Section className="bg-[var(--color-brand-secondary-dark)] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[var(--color-brand-primary)]/20 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[var(--color-brand-secondary)]/40 rounded-full blur-[100px] -translate-x-1/3 translate-y-1/3 pointer-events-none" />
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
          
          {/* Services */}
          <div>
            <h2 className="text-3xl font-bold mb-10 flex items-center gap-3 text-white">
              <Layers className="w-8 h-8 text-[var(--color-brand-accent)]" />
              مدل خدمات IBS
            </h2>
            <div className="space-y-6">
              {presentationData.services.map((svc, idx) => (
                <div key={idx} className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:bg-white/10 transition backdrop-blur-md">
                  <h3 className="text-xl font-bold text-[var(--color-brand-primary-light)] mb-2">{svc.title}</h3>
                  <p className="text-sm text-[var(--color-border)] mb-4 leading-relaxed">{svc.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {svc.items.map((item, i) => (
                      <span key={i} className="px-3 py-1.5 bg-[var(--color-brand-secondary)]/50 rounded-lg text-sm text-stone-100 border border-white/5">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Markets & Registration */}
          <div className="space-y-16">
            <div>
               <h2 className="text-3xl font-bold mb-8 flex items-center gap-3 text-white">
                 <Users className="w-8 h-8 text-[var(--color-brand-accent)]" />
                 بازار هدف IBS
               </h2>
               <div className="space-y-4">
                  {presentationData.markets.map((market, idx) => (
                    <div key={idx} className="flex flex-col p-5 bg-white/5 rounded-xl border border-white/10 backdrop-blur-md hover:border-[var(--color-brand-primary-light)]/50 transition">
                      <span className="font-bold text-lg text-white mb-2">{market.title}</span>
                      <span className="text-[var(--color-border)] leading-relaxed text-sm">{market.description}</span>
                    </div>
                  ))}
               </div>
            </div>

            <div>
               <h2 className="text-3xl font-bold mb-8 flex items-center gap-3 text-white">
                 <MapPin className="w-8 h-8 text-[var(--color-brand-primary)]" />
                 مسیرهای ثبت‌نام و پذیرش
               </h2>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 {presentationData.registration.map((reg, idx) => {
                   const Icon = reg.type.includes('آنلاین') ? Monitor : reg.type.includes('تلفنی') ? PhoneCall : MapPin;
                   return (
                     <div key={idx} className="bg-[var(--color-brand-secondary)]/30 p-5 rounded-xl border border-[var(--color-brand-secondary)] flex flex-col items-center text-center gap-3">
                       <Icon className="w-8 h-8 text-[var(--color-brand-primary-light)]" />
                       <span className="font-bold text-white">{reg.type}</span>
                       <span className="text-xs text-[var(--color-border)] leading-relaxed">{reg.description}</span>
                     </div>
                   );
                 })}
               </div>
            </div>
          </div>
        </div>
      </Section>

      {/* SPACES & EQUIPMENT */}
      <Section id="spaces">
        <div className="max-w-6xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-brand-secondary)] mb-4">
             بخش‌های فیزیکی مورد نیاز
          </h2>
          <p className="text-lg text-[var(--color-text-muted)] max-w-2xl mx-auto">
             کلاس‌های تئوری، لابراتوارها و انبارهای تخصصی محیط کار واقعی را شبیه‌سازی می‌کنند.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
           {presentationData.spaces.map((space, idx) => (
             <div key={idx} className="bg-[var(--color-bg-card)] p-6 rounded-2xl shadow-sm border border-[var(--color-border)] hover:shadow-md transition group">
               <h3 className="font-bold text-lg text-[var(--color-brand-primary)] mb-2 group-hover:text-[var(--color-brand-primary-dark)] transition">{space.title}</h3>
               <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">{space.desc}</p>
               <ul className="text-xs text-[var(--color-text-main)] space-y-2 opacity-80">
                  {space.items.map((it, i) => (
                     <li key={i} className="flex gap-2">
                        <span className="text-[var(--color-brand-accent)]">•</span>
                        {it}
                     </li>
                  ))}
               </ul>
             </div>
           ))}
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          <h3 className="text-2xl font-bold text-[var(--color-brand-secondary)] text-center mb-8 flex items-center justify-center gap-3">
            <Wrench className="w-8 h-8 text-[var(--color-brand-accent)]" />
            تجهیزات مورد نیاز دپارتمان‌ها
          </h3>
          {presentationData.equipment.map((eq, idx) => (
            <Accordion 
              key={idx} 
              title={`تجهیزات: ${eq.category}`} 
              content={
                <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-[var(--color-text-muted)]">
                  {eq.items.map((item, i) => (
                     <li key={i} className="flex items-start gap-2">
                       <CheckCircle2 className="w-4 h-4 text-[var(--color-brand-primary-light)] mt-1 shrink-0" />
                       <span className="leading-relaxed">{item}</span>
                     </li>
                  ))}
                </ul>
              } 
            />
          ))}
        </div>
      </Section>

      {/* TEAM, REVENUE, ROADMAP */}
      <Section id="team" className="bg-[var(--color-bg-card)]/40 border-y border-[var(--color-border)]">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Team */}
            <div>
              <h2 className="text-3xl font-bold text-[var(--color-brand-secondary)] mb-8 flex items-center gap-3">
                 <Users className="w-8 h-8 text-[var(--color-brand-primary)]" />
                 ساختار تیم اجرایی IBS
              </h2>
              <div className="space-y-4 mb-16">
                {presentationData.team.map((t, idx) => (
                  <div key={idx} className="flex flex-col p-5 bg-[var(--color-bg-card)] rounded-xl shadow-sm border border-[var(--color-border)] hover:border-[var(--color-brand-primary-light)] transition">
                    <span className="font-bold text-lg text-[var(--color-brand-primary-dark)] mb-2">{t.role}</span>
                    <span className="text-[var(--color-text-muted)] text-sm leading-relaxed">{t.responsibilities}</span>
                  </div>
                ))}
              </div>

              <h2 className="text-3xl font-bold text-[var(--color-brand-secondary)] mb-8 flex items-center gap-3">
                 <Banknote className="w-8 h-8 text-[var(--color-brand-accent)]" />
                 مدل درآمدی پیشنهادی
              </h2>
              <div className="flex flex-wrap gap-3">
                 {presentationData.revenue.map((rev, idx) => (
                    <span key={idx} className="bg-white border border-[var(--color-border)] text-[var(--color-text-main)] px-4 py-2 rounded-xl text-sm shadow-sm">
                       {rev}
                    </span>
                 ))}
              </div>
            </div>

            {/* Roadmap */}
            <div>
              <h2 className="text-3xl font-bold text-[var(--color-brand-secondary)] mb-10 flex items-center gap-3">
                 <Map className="w-8 h-8 text-[var(--color-brand-primary)]" />
                 مسیر پیشنهادی راه‌اندازی
              </h2>
              <div className="relative border-r-2 border-[var(--color-brand-primary-light)]/40 pr-8 space-y-12">
                 {presentationData.roadmap.map((step, idx) => (
                   <div key={idx} className="relative">
                     <div className="absolute w-5 h-5 bg-[var(--color-brand-primary)] rounded-full -right-[43px] top-1 outline outline-4 outline-[var(--color-bg-main)] shadow-sm"></div>
                     <h3 className="font-bold text-2xl text-[var(--color-brand-secondary-dark)] mb-3">{step.phase}</h3>
                     <p className="text-[var(--color-text-muted)] text-lg leading-relaxed bg-[var(--color-bg-card)] p-5 rounded-xl border border-[var(--color-border)] shadow-sm">{step.desc}</p>
                   </div>
                 ))}
              </div>
            </div>

         </div>
      </Section>

      {/* ADVANTAGES, DOCS & CONCLUSION */}
      <Section id="advantages" className="pb-10 pt-20">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Advantages and Docs */}
            <div>
              <h3 className="text-3xl font-bold text-[var(--color-brand-secondary)] flex items-center gap-3 mb-8">
                <ShieldCheck className="w-8 h-8 text-[var(--color-brand-primary)]" />
                مزیت‌های رقابتی IBS
              </h3>
              <ul className="space-y-4 mb-16">
                {presentationData.advantages.map((adv, idx) => (
                  <li key={idx} className="flex items-start gap-3 bg-[var(--color-bg-card)] p-5 rounded-xl border border-[var(--color-border)] shadow-sm hover:shadow-md transition">
                    <CheckSquare className="w-6 h-6 text-[var(--color-status-success)] shrink-0 mt-0.5" />
                    <span className="text-[var(--color-text-main)] font-medium leading-relaxed">{adv}</span>
                  </li>
                ))}
              </ul>

              <h3 className="text-2xl font-bold text-[var(--color-brand-secondary)] mb-6 flex items-center gap-3">
                 <FileText className="w-7 h-7 text-[var(--color-brand-accent)]" />
                 اسناد و فرم‌های مورد نیاز (SOP)
              </h3>
              <div className="flex flex-wrap gap-2">
                {presentationData.documents.map((doc, idx) => (
                   <span key={idx} className="text-xs font-medium px-4 py-2 bg-[var(--color-bg-main)] text-[var(--color-text-muted)] rounded-full border border-[var(--color-border)] hover:bg-[var(--color-border)] transition cursor-default">
                      {doc}
                   </span>
                ))}
              </div>
            </div>

            {/* Conclusion */}
            <div className="bg-[var(--color-brand-primary)] text-white p-10 md:p-14 rounded-3xl relative overflow-hidden group shadow-xl shadow-[var(--color-brand-primary)]/20 sticky top-24">
               <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-brand-primary-dark)] to-[var(--color-brand-primary-light)] opacity-80 group-hover:opacity-100 transition duration-700"></div>
               
               <div className="relative z-10">
                 <h2 className="text-3xl font-black mb-8 text-white">جمع‌بندی نهایی</h2>
                 <p className="text-xl leading-loose text-white/90 mb-8 font-medium">
                   {presentationData.conclusion.text}
                 </p>
                 
                 <ul className="space-y-3 mb-10 pl-4 border-r-2 border-white/20 pr-4">
                    {presentationData.conclusion.pillars.map((pillar, idx) => (
                       <li key={idx} className="text-lg font-bold flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-[var(--color-brand-accent)]" />
                          {pillar}
                       </li>
                    ))}
                 </ul>

                 <p className="text-lg leading-loose text-white/80 border-t border-white/20 pt-8 text-justify">
                   {presentationData.conclusion.summary}
                 </p>

                 <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-6">
                   <div className="text-center md:text-right">
                     <h3 className="text-3xl font-black tracking-wider text-white">IBS</h3>
                     <span className="text-sm font-bold text-[var(--color-brand-accent)] opacity-90">مدرسه بار ایران</span>
                   </div>
                 </div>
               </div>
            </div>

         </div>
      </Section>
      
    </div>
  );
}
