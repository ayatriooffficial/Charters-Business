'use client';
import {useState} from 'react';
import Image from 'next/image';

const BROWN='#893f22', DARK='#380d02';
const wrap='mx-auto w-full max-w-[1216px] px-4 md:px-0';
const Eyebrow=({children,light})=><p className={`text-[13px] font-medium uppercase tracking-[.18em] ${light?'text-white/90':'text-black'}`}>{children}</p>;
const H2=({children,light,className=''})=><h2 className={`mt-3 text-[30px] font-medium leading-[1.15] tracking-tight md:text-[40px] ${light?'text-white':'text-black'} ${className}`}>{children}</h2>;
const Sub=({children,light})=><p className={`mt-4 text-[16px] leading-relaxed md:text-[17px] ${light?'text-white/90':'text-[#333]'}`}>{children}</p>;
const Head=({eyebrow,title,sub,light,titleClass})=>(
 <div><Eyebrow light={light}>{eyebrow}</Eyebrow><H2 light={light} className={titleClass}>{title}</H2>{sub&&<Sub light={light}>{sub}</Sub>}</div>);
const BrownBtn=({children,className=''})=><a href="#faq" className={`inline-flex h-10 items-center justify-center bg-[#893f22] px-8 text-[13px] font-semibold uppercase tracking-[.12em] text-white hover:bg-[#74331a] ${className}`}>{children}</a>;
const CtaBar=({text,btn='Request a Callback'})=>(
 <div className={wrap}><div className="flex flex-col gap-4 bg-[#380d02] px-5 py-5 md:flex-row md:items-center md:justify-between md:px-7 md:py-0 md:h-[72px]">
  <p className="flex items-center gap-3 text-[16px] font-semibold text-white md:text-[18px]"><span aria-hidden className="text-[#e85d04]">✳</span>{text}</p>
  <BrownBtn className="shrink-0 md:w-[272px]">{btn}</BrownBtn></div></div>);
const NumCard=({n,title,items,tall})=>(
 <div className={`bg-white p-6 max-md:w-[300px] max-md:shrink-0 md:p-8 ${tall?'md:min-h-[430px]':'md:min-h-[300px]'}`}>
  <p className="text-[18px] font-bold text-[#893f22]">{n}</p>
  <h3 className="mt-3 text-[20px] font-semibold leading-snug text-[#212121] md:text-[24px]">{title}</h3>
  <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[#666] md:text-[16px]">{items.map(i=><li key={i}>{i}</li>)}</ul></div>);
const ImgPanel=({label,sub,h='h-[300px] md:h-[340px]',tone='from-[#c9c9c9] via-[#9a9a9a] to-[#3d3d3d]'})=>(
 <div aria-hidden className={`relative overflow-hidden bg-gradient-to-b ${tone} ${h}`}>
  <div className="absolute inset-0 opacity-30" style={{background:'radial-gradient(circle at 30% 20%,#fff 0,transparent 45%),radial-gradient(circle at 75% 30%,#ffd9b0 0,transparent 40%)'}}/>
  {label&&<div className="absolute bottom-0 left-0 right-0 p-5 text-white"><p className="text-[20px] font-semibold">{label}</p>{sub&&<p className="mt-1 text-sm text-white/85">{sub}</p>}</div>}
 </div>);

export default function Sections(){
 const [menu,setMenu]=useState(false),[caseTab,setCaseTab]=useState(0),[currTab,setCurrTab]=useState(0),[openMod,setOpenMod]=useState(-1),[faqCat,setFaqCat]=useState(0),[openFaq,setOpenFaq]=useState(-1),[investor,setInvestor]=useState(0);
 return <div className="pb-[52px]">
 {/* Header */}
 <header className="sticky top-0 z-50 bg-white">
  <div className="mx-auto flex h-[61px] max-w-[1440px] items-center justify-between px-4 md:px-10">
   <a href="/" className="flex shrink-0 items-center"><Image src="/Chaters_Union.avif" alt="Charters' Union" width={160} height={40} className="h-9 w-auto max-w-[140px] object-contain object-left md:h-10 md:max-w-[160px]"/></a>
   <nav className="hidden items-center gap-10 text-[14px] font-medium uppercase tracking-wide text-black lg:flex">
    <a href="#tracks">Program ▾</a><a href="#masterclass">Masterclass</a><a href="#alumni">Alumni</a><a href="#faq">Resources ▾</a></nav>
   <div className="flex items-center gap-3">
    <a href="tel:+918910204292" className="hidden text-[14px] font-semibold text-black hover:text-[#893f22] lg:inline">{'+91 8910204292'}</a>
    <a href="tel:+918910204292" aria-label="Call Charters' Union at +91 8910204292" className="text-[18px] leading-none text-black lg:hidden">☎</a>
    <a href="#faq" className="hidden h-9 items-center bg-[#893f22] px-4 text-[14px] font-medium text-white md:inline-flex">Request A Callback ↗</a>
    <button aria-label="Toggle menu" aria-expanded={menu} onClick={()=>setMenu(!menu)} className="text-2xl lg:hidden">☰</button></div>
  </div>
  {menu&&<nav className="flex flex-col gap-3 border-t px-4 py-4 text-sm font-medium uppercase lg:hidden">{['Program','Masterclass','Alumni','Resources'].map(x=><a key={x} href="#tracks" onClick={()=>setMenu(false)}>{x}</a>)}</nav>}
 </header>

 {/* Hero */}
 <section className="relative overflow-hidden" style={{background:'radial-gradient(ellipse 90% 70% at 75% 0%,#f79c3c 0%,#ef7d1a 38%,#c85a17 68%,#8a3b12 100%)'}}>
  <div aria-hidden className="absolute inset-0 opacity-20" style={{background:'repeating-linear-gradient(90deg,transparent 0 90px,rgba(255,255,255,.25) 90px 91px)'}}/>
  <div className={`relative ${wrap} pb-0 pt-8 md:pt-[42px]`}>
   <div className="grid gap-10 lg:grid-cols-[1.28fr_1fr] lg:gap-8">
    <div>
     <p className="text-[13px] font-medium uppercase tracking-[.2em] text-white md:text-[15px]">‹&nbsp; Designed for future &nbsp;|&nbsp; 12 month program &nbsp;›</p>
     <h1 className="mt-4 text-[40px] font-light leading-[1.06] tracking-[-0.035em] text-white md:text-[68px]">Move into Leadership<br className="hidden md:block"/> with <strong className="font-bold">Business</strong><br className="hidden md:block"/> <strong className="font-bold">+ AI</strong> skills that AI<br className="hidden md:block"/> era demands.</h1>
     <p className="mt-7 text-[16px] text-black/80 md:mt-9 md:text-[17px]">Upskill to stay relevant in the rapidly changing AI era</p>
     <div className="mt-7 border-t border-white/40 pt-5 md:mt-8">
      <ul className="flex flex-col gap-3 text-[15px] text-white md:flex-row md:flex-wrap md:gap-8">
       <li>▭&nbsp; Online Program</li><li>🎓&nbsp; For Tech &amp; Non-Tech Roles</li><li>⇄&nbsp; Role Specific Path</li></ul>
      <div className="mt-6 flex flex-col gap-3 pb-8 md:flex-row md:pb-10">
       <a href="tel:+919810204292" className="inline-flex h-10 items-center justify-center whitespace-nowrap border border-black/60 bg-white px-6 text-[13px] font-semibold uppercase tracking-[.14em] text-[#3b0b00] md:h-[54px] md:w-[240px]">Request a Callback</a>
       <a href="#curriculum" className="inline-flex h-10 items-center justify-center whitespace-nowrap bg-[#893f22] px-6 text-[13px] font-semibold uppercase tracking-[.14em] text-white md:h-[54px] md:w-[249px]">Download Brochure</a>
      </div>
     </div>
    </div>
    <div className="pb-10 lg:pt-[120px]">
     <div className="relative aspect-[504/260] w-full overflow-hidden bg-gradient-to-br from-[#e8ded2] via-[#b9a48c] to-[#4a3524] shadow-2xl">
      <div aria-hidden className="absolute bottom-0 left-[8%] h-[72%] w-[26%] rounded-t-full bg-[#2b2b2b]"/>
      <div aria-hidden className="absolute bottom-0 right-[8%] h-[72%] w-[26%] rounded-t-full bg-[#1f1f1f]"/>
      <div className="absolute inset-x-0 top-[12%] text-center text-white" style={{textShadow:'0 1px 8px rgba(0,0,0,.5)'}}>
       <p className="text-[20px] font-bold leading-tight md:text-[26px]">What Is<br/>Online PGP<br/>In Business &amp; AI</p></div>
      <div aria-hidden className="absolute left-1/2 top-[52%] flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-2 border-white text-white">▶</div>
      <span className="absolute bottom-4 left-4 bg-white px-3 py-1 text-[12px] font-semibold text-black">ex&nbsp; | &nbsp;Consulting</span>
      <span className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#e85d04] px-2 py-1 text-[12px] font-bold text-white">In 2 Minutes</span>
      <span className="absolute bottom-4 right-4 bg-white px-3 py-1 text-[12px] font-semibold text-black">ex&nbsp; | &nbsp;Finance</span>
     </div>
    </div>
   </div>
  </div>
  <div className="relative bg-[#e85d04]">
   <div className={`${wrap} flex items-center gap-8 overflow-x-auto no-scrollbar py-4 text-white`}>
    <span className="shrink-0 text-[16px]">Designed by leaders from:</span>
    {['Northwind','ConsultCo','BAIN-STYLE','MPL','Meta-like','Google-like','Swiggy-like','BCG-like','KPMG-like'].map(x=><span key={x} className="shrink-0 text-[17px] font-bold opacity-95">{x}</span>)}
   </div>
  </div>
 </section>

 {/* Placement */}
 <section className="relative overflow-hidden bg-gradient-to-b from-[#6b5a4a] via-[#3a2a1e] to-[#1c0d04]">
  <div aria-hidden className="absolute inset-0 opacity-40" style={{background:'radial-gradient(circle at 15% 30%,#d9c2a3 0,transparent 35%),radial-gradient(circle at 45% 20%,#b99b78 0,transparent 30%),radial-gradient(circle at 80% 35%,#cbb391 0,transparent 35%)'}}/>
  <div className={`relative ${wrap} flex min-h-[430px] flex-col justify-end pb-12 pt-24 md:min-h-[519px] md:flex-row md:items-end md:justify-between`}>
   <div className="max-w-[420px]"><h2 className="text-[30px] font-semibold leading-tight text-white md:text-[40px]">Outcomes Report 2026</h2>
    <p className="mt-4 text-[16px] leading-relaxed text-white/90">A focus on skills that make you more valuable, across every business function. <span className="text-white/60">(Illustrative)</span></p></div>
   <div className="mt-10 grid grid-cols-3 gap-6 md:mt-0">
    {[['2.5×','Average Salary Hike'],['11k+','Learners Placed'],['89%','Overall Placement Rate']].map(([a,b],i)=>(
     <div key={b} className={i?'border-l border-white/40 pl-6':''}><p className="text-[28px] font-bold text-white md:text-[34px]">{a}</p><p className="mt-1 text-[14px] text-white/85 md:text-[16px]">{b}</p></div>))}
   </div>
  </div>
 </section>
 <div className="py-10 md:py-12"><CtaBar text="Download the full outcomes report and get detailed insights" btn="Download Placement Report"/></div>

 {/* Why upskill */}
 <section className={`${wrap} pb-16 md:pb-20`}>
  <Head eyebrow="Why upskill now" title="Every role is being reshaped by AI in 2026." titleClass="max-w-[760px]"
   sub="Across product, marketing, operations, finance and strategy — how functions create value is changing. Professionals who upskill today will be skill-ready tomorrow."/>
  <div className="mt-10 grid gap-4 md:grid-cols-2">
   {[['Product Manager Shift','Roadmaps, specs, sprint delivery','Designing AI-first workflows and shipping with agents'],
     ['Marketing Lead Shift','Campaigns, brand, performance','AI-led personalisation and measurable funnels'],
     ['Operations Shift','Planning, vendors, execution','Forecasting and automation across the chain'],
     ['Finance Shift','Reporting, budgets, controls','AI-assisted analysis and faster decisions']].map(([t,a,b])=>(
    <div key={t} className="relative h-[300px] overflow-hidden bg-gradient-to-b from-[#e6e6e6] via-[#8f8f8f] to-[#222] md:h-[420px]">
     <span className="absolute left-5 top-5 bg-black px-3 py-2 text-[12px] font-semibold uppercase tracking-[.14em] text-white">{t} →</span>
     <div className="absolute bottom-0 grid w-full grid-cols-2 gap-4 p-5 text-white">
      <div><span className="bg-white px-2 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#893f22]">Core today</span><p className="mt-2 text-[14px]">{a}</p></div>
      <div><span className="bg-[#893f22] px-2 py-1 text-[11px] font-semibold uppercase tracking-widest text-white">Becoming essential</span><p className="mt-2 text-[14px]">{b}</p></div>
     </div></div>))}
  </div>
 </section>
 <div className="pb-16 md:pb-20"><CtaBar text="Get expert consultation to become AI first at your role"/></div>

 {/* 6 ways */}
 <section className="relative overflow-hidden" style={{background:'linear-gradient(160deg,#8a4526 0%,#6e3013 55%,#5c1d0a 100%)'}}>
  <div className={`${wrap} py-14 md:py-[72px]`}>
   <div className="md:pl-7"><Head light eyebrow="Upskill with us now" title="6 Ways through which this PGP helps you be AI-first in Business" titleClass="max-w-[760px]"
    sub="Transform your career with an online PGP in Business & AI — a future-looking program"/></div>
   <div className="mt-10 flex gap-px overflow-x-auto no-scrollbar border border-white/20 bg-[#ddd] md:grid md:grid-cols-3">
    {[['Business × AI, as one discipline',['Curriculum rebuilt for the AI era, not retrofitted from an old syllabus','Modules refreshed as new tools and workflows reshape the industry']],
      ['Taught by practitioners, not academics',['Faculty are operators, founders and senior leaders shipping AI','Immersive classroom experience with real case studies']],
      ['Choose your role specific path',['Grow in your current function with a role-specific track','Product, Marketing & Growth, or Supply Chain']],
      ['AI Hackathons & Immersions',['Live hackathons where you ship real AI projects','Walk out with portfolio-ready work']],
      ['Upskill without quitting your job',['Designed around actual work schedules','No sabbatical, no career gap']],
      ['Lifetime Access and Community',['Lifetime access to course content and future updates','A cohort that keeps learning as the industry changes']]].map(([t,items],i)=>(
     <NumCard key={t} n={'0'+(i+1)} title={t} items={items} tall/>))}
   </div>
  </div>
 </section>

 {/* Tracks */}
 <section id="tracks" className={`${wrap} py-14 md:py-[72px]`}>
  <Head eyebrow="Transform your role — be top 1%" title="Choose an AI-Powered Business Specialisation Track basis your current role"
   sub="Fast track your growth trajectory — redesign your current workflow."/>
  <div className="relative mt-12 space-y-14 md:space-y-16">
   <div aria-hidden className="absolute bottom-6 left-[19px] top-2 w-px bg-[#e5e5e5] md:left-[19px]"/>
   {[['Option 1 · AI-Powered','Product Management','Leverage AI to accelerate product discovery, prioritisation, and roadmap execution.',['AI-assisted product discovery','Conduct AI-assisted user research','Generate product roadmaps']],
     ['Option 2 · AI-Powered','Marketing & Growth','Use AI to optimise campaigns, personalise experiences, and drive growth.',['AI-driven campaign execution','Personalisation at scale','Growth experimentation with AI']],
     ['Option 3 · AI-Powered','Supply Chain Management','Apply AI to improve forecasting, inventory planning, and operational efficiency.',['Predict demand accurately','Optimise inventory intelligently','Streamline operations with AI']]].map(([opt,name,desc,items])=>(
    <div key={name} className="relative grid gap-8 md:grid-cols-2 md:gap-16">
     <div className="pl-14 md:pl-[68px]">
      <span aria-hidden className="absolute left-0 top-1 h-10 w-10 bg-[#893f22]"/>
      <h3 className="text-[20px] font-normal text-[#212121] md:text-[24px]">{opt}<br/><span className="text-[26px] font-semibold md:text-[32px]">{name}</span></h3>
      <p className="mt-3 max-w-[460px] text-[16px] leading-relaxed text-[#666]">{desc}</p>
      <ol className="mt-6 space-y-3">{items.map((x,i)=><li key={x} className="flex gap-4 text-[16px]"><span className="font-bold text-[#893f22]">0{i+1}</span>{x}</li>)}</ol>
     </div>
     <ImgPanel h="h-[240px] md:h-[340px]"/>
    </div>))}
  </div>
 </section>
 <div className="pb-16 md:pb-20"><CtaBar text="Get your role specific roadmap built with a career counsellor"/></div>

 {/* Trusted */}
 <section className={`${wrap} pb-16 md:pb-20`}>
  <Head eyebrow="Upskill with a strong peer group" title="Already trusted by professionals from India's top companies" 
   sub="From big tech to startups, AVPs to ops associates — people have trusted this journey for business upskilling."/>
  <div className="mt-10 grid gap-4 sm:grid-cols-3">
   {[['4–9','Avg. years of experience'],['60+','Companies represented'],['4.8/5','Rated by previous batch']].map(([a,b])=>(
    <div key={b} className="border border-[#e2e2e2] bg-[#fcfcfc] p-6"><p className="text-[28px] font-semibold text-[#893f22]">{a}</p><p className="mt-2 text-[13px] uppercase tracking-[.12em] text-[#666]">{b}</p></div>))}
  </div>
  <div className="mt-4 flex gap-4 overflow-x-auto no-scrollbar pb-2">
   {[['A. Learner','Product Manager','Tech'],['B. Learner','Growth Lead','Consumer'],['C. Learner','Ops Manager','Logistics'],['D. Learner','Strategy Associate','Consulting'],['E. Learner','Founder','Startup'],['F. Learner','Finance Lead','BFSI']].map(([n,r,c])=>(
    <div key={n} className="flex h-[240px] w-[300px] shrink-0 flex-col justify-end border border-[#e2e2e2] bg-gradient-to-b from-[#f3ece5] to-[#d8c6b2] p-5 md:w-[350px]">
     <div aria-hidden className="mb-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#893f22] text-[22px] font-bold text-white">{n[0]}</div>
     <p className="text-[18px] font-semibold">{n}</p><p className="text-[14px] text-[#555]">{r} · {c} <span className="text-[#999]">(placeholder)</span></p></div>))}
  </div>
 </section>
 <div className="pb-16 md:pb-20"><CtaBar text="Get expert consultation to become AI first at your role"/></div>

 {/* Cohort */}
 <section className={`${wrap} pb-16 md:pb-20`}>
  <h2 className="border-l-[3px] border-[#e85d04] pl-4 text-[26px] font-medium text-black md:text-[32px]">Take a Look at Cohort Distribution</h2>
  <div className="mt-8 grid gap-px border border-[#e2e2e2] bg-[#e2e2e2] md:grid-cols-2">
   {[['01',"Learner's Profile Distribution",[42,33,25]],['02',"Learner's YOE Distribution",[28,47,25]]].map(([n,t,vals])=>(
    <div key={t} className="bg-[#fcfcfc] p-6 md:p-8"><h3 className="text-[20px] font-semibold md:text-[24px]"><span className="mr-3 text-[26px] font-bold text-[#893f22]">{n}</span>{t}</h3>
     <div className="mt-6 space-y-3">{vals.map((v,i)=><div key={i} className="flex items-center gap-3"><div className="h-3 flex-1 bg-[#eee]"><div className="h-3 bg-[#e85d04]" style={{width:v+'%'}}/></div><span className="w-10 text-sm text-[#666]">{v}%</span></div>)}</div></div>))}
   <div className="bg-[#fcfcfc] p-6 md:col-span-2 md:p-8"><h3 className="text-[20px] font-semibold md:text-[24px]"><span className="mr-3 text-[26px] font-bold text-[#893f22]">03</span>Companies our learners come from</h3>
    <div className="mt-5 flex flex-wrap gap-x-10 gap-y-3 text-[17px] font-bold text-[#888]">{['Company A','Company B','Company C','Company D','Company E','Company F'].map(x=><span key={x}>{x}</span>)}</div></div>
  </div>
 </section>
 <div className="pb-16 md:pb-20"><CtaBar text="Get detailed insights about the Online PGP Program in Business and AI"/></div>

 {/* Snapshot */}
 <section className="bg-[#893f22]">
  <div className={`${wrap} py-14 md:py-[72px]`}>
   <div className="md:ml-[44%]">
    <div className="border-l border-white/40 pl-5"><Eyebrow light>Quick glance into the program</Eyebrow>
     <H2 light>Online PGP in a Snapshot</H2></div>
    <div className="mt-10 grid gap-px border border-white/30 bg-[#ddd] sm:grid-cols-2 lg:grid-cols-3">
     {[['Duration','12 months across 3 structured phases'],['Format','100% online — no career break needed'],['Time commitment','~9 hrs/week, weekends only'],
       ['Eligibility',"Any bachelor's · No coding needed"],['Specialisation track','Product · Supply Chain · Marketing'],['Certification','Program certificate']].map(([a,b])=>(
      <div key={a} className="bg-white p-6"><p className="text-[13px] font-medium uppercase tracking-[.14em] text-[#893f22]">{a}</p><p className="mt-3 text-[18px] font-medium leading-snug">{b}</p></div>))}
    </div>
   </div>
  </div>
 </section>

 {/* Case studies */}
 <section className={`${wrap} py-14 md:py-[72px]`}>
  <Head eyebrow="Learn through AI-led case studies" title="Solve live business problems, create real impact."
   sub="Work on actual company challenges. Pick the cases closest to your target role and ship outcomes you can present in interviews."/>
  <div className="mt-10 flex overflow-x-auto no-scrollbar bg-[#f4f4f4] p-1.5" role="tablist">
   {['Foundations','Strategy','Product Management','Supply Chain Management','Marketing & Growth'].map((t,i)=>(
    <button key={t} role="tab" aria-selected={caseTab===i} onClick={()=>setCaseTab(i)}
     className={`h-[55px] shrink-0 px-6 text-[16px] md:flex-1 md:text-[18px] ${caseTab===i?'bg-white font-medium shadow-sm':'text-[#333]'}`}>{t}</button>))}
  </div>
  <div className="mt-6 flex gap-4 overflow-x-auto no-scrollbar pb-2">
   {['Decode a pricing strategy for price-sensitive emerging markets.','Analyse the key factors driving customer retention.','Unpack the strategic moves behind a digital delivery playbook.','Redesign onboarding to lift week-one activation.','Forecast demand for a quick-commerce network.'].map((t,i)=>(
    <div key={t} className="relative h-[420px] w-[300px] shrink-0 overflow-hidden border border-[#ddd] bg-gradient-to-b from-white via-[#cfcfcf] to-[#555] md:h-[460px] md:w-[350px]">
     <span aria-hidden className="absolute left-6 top-[58%] text-[28px] text-white/80">&amp;</span>
     <div className="absolute bottom-0 left-0 right-0 border-t border-white/50 p-6 pt-4 text-[16px] leading-relaxed text-white">{t}</div></div>))}
  </div>
 </section>
 <div className="pb-16 md:pb-20"><CtaBar text="Get detailed insights about the Online PGP Program in Business and AI"/></div>

 {/* Mentors */}
 <section className={`${wrap} pb-16 md:pb-20`}>
  <Head eyebrow="Instructors & mentors" title="Learn from top 1% business & tech professionals." titleClass="max-w-[840px]"
   sub="Classes delivered by the builders themselves — get professional wisdom and tangible skills to excel in your career"/>
  <div className="mt-10 flex gap-4 overflow-x-auto no-scrollbar pb-2">
   {[['Mentor One','Marketing'],['Mentor Two','Strategy'],['Mentor Three','Product'],['Mentor Four','Product Consulting'],['Mentor Five','Business Leadership'],['Mentor Six','Operations'],['Mentor Seven','Data']].map(([n,r])=>(
    <div key={n} className="relative h-[460px] w-[290px] shrink-0 overflow-hidden border border-[#ddd] bg-gradient-to-b from-[#e9e2d8] via-[#a68d70] to-[#2e1c0e] md:h-[520px] md:w-[350px]">
     <div aria-hidden className="absolute left-1/2 top-[16%] flex h-28 w-28 -translate-x-1/2 items-center justify-center rounded-full bg-[#893f22]/85 text-[40px] font-bold text-white">{n.split(' ')[1][0]}</div>
     <div className="absolute bottom-0 left-0 right-0 p-6 text-white"><p className="text-[13px] uppercase tracking-widest text-white/70">Placeholder mentor</p>
      <h3 className="mt-1 text-[24px] font-medium">{r}</h3><p className="text-[15px] text-white/85">{n}</p></div></div>))}
  </div>
 </section>

 {/* Who is it for */}
 <section className="relative overflow-hidden" style={{background:'linear-gradient(160deg,#8a4526 0%,#6e3013 55%,#5c1d0a 100%)'}}>
  <div className={`${wrap} py-14 md:py-[72px]`}>
   <div className="md:pl-7"><Head light eyebrow="Built for the AI era" title="Who is this program for?"
    sub="Designed for working professionals who want to move faster, think sharper, and lead business in the age of AI."/></div>
   <div className="mt-10 flex gap-px overflow-x-auto no-scrollbar border border-white/20 bg-[#ddd] md:grid md:grid-cols-3">
    {[['3–5 years of experience — early to mid professionals',['Become a top performer at your org','Become the go-to person for anything AI relevant']],
      ['5–10 years of experience — mid to senior professionals',['Understand nuances of AI and deep business relevance','Lead teams as AI workflows become the new normal']],
      ['Senior leaders / founders / CXOs',['Change the strategic direction of your org with AI knowledge','Empower teams with AI-led business thinking']]].map(([t,items],i)=>(
     <NumCard key={t} n={'0'+(i+1)} title={t} items={items}/>))}
   </div>
  </div>
 </section>

 {/* Curriculum */}
 <section id="curriculum" className={`${wrap} py-14 md:py-[72px]`}>
  <Head eyebrow="Industry vetted curriculum" title="Start with strong foundations — transform with specialisations" 
   sub="Curriculum that equips you to think and build for the future of business"/>
  <div className="mt-10 flex overflow-x-auto no-scrollbar bg-[#f4f4f4] p-1.5" role="tablist">
   {[['AI Fundamentals','1 month'],['Management Foundations','4 months'],['AI Strategy for Leadership','1 month'],['AI-Powered Product Management','3 months · Option 1'],['AI-Powered Marketing','3 months · Option 2']].map(([t,d],i)=>(
    <button key={t} role="tab" aria-selected={currTab===i} onClick={()=>setCurrTab(i)}
     className={`shrink-0 px-6 py-2.5 text-left md:flex-1 ${currTab===i?'bg-white shadow-sm':''}`}>
     <span className="block whitespace-nowrap text-[16px] font-medium md:text-[18px]">{t}</span><span className="block text-center text-[13px] text-[#555]">{d}</span></button>))}
  </div>
  <div className="mt-6 bg-[#380d02] p-5 md:p-8">
   <div className="grid gap-8 lg:grid-cols-2">
    <div>
     <div className="relative flex h-[280px] items-center justify-center overflow-hidden md:h-[340px]" style={{background:'linear-gradient(135deg,#d97706,#893f22 60%,#5c1d0a)'}}>
      <span aria-hidden className="text-[110px] font-light text-[#ffe3c2]">✦</span></div>
     <div className="mt-4 bg-white/[.06] p-6 text-white">
      <p className="text-[13px] uppercase tracking-[.16em] text-white/70">How is this module future proof</p>
      <p className="mt-3 max-w-[420px] text-[16px] leading-relaxed">AI tools will keep changing. Knowing how AI reasons, where it fails, and what it can't do keeps you in control.</p>
      <p aria-hidden className="mt-8 text-white/70">▬ &nbsp;– &nbsp;–</p></div>
    </div>
    <div className="text-white">
     <p className="text-[13px] uppercase tracking-[.16em] text-white/70">Module 1</p>
     <h3 className="mt-2 text-[24px] font-semibold">AI Foundations</h3>
     <p className="mt-3 text-[15px] leading-relaxed text-white/80">Cut through the noise. Understand what AI actually is, how it thinks, and how to work with it as a business leader.</p>
     <p className="mt-8 text-[13px] uppercase tracking-[.16em] text-white/70">What you'll learn</p>
     <div className="mt-2 divide-y divide-white/15">
      {[['The AI Landscape','From rules-based systems to generative AI — where AI is useful and where it falls short'],
        ['How LLMs Actually Work','Why models hallucinate, how attention works, and what that means for decisions'],
        ['The Human-AI Operating Model','Structure your work as a human-AI team, splitting tasks by strength']].map(([t,d],i)=>(
       <div key={t} className="flex gap-5 py-5"><span className="text-white/60">0{i+1}</span>
        <div><p className="font-semibold">{t}</p><p className="mt-1 text-[14px] leading-relaxed text-white/70">{d}</p></div></div>))}
     </div>
     <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
      <p className="flex items-center gap-2 font-semibold"><span className="text-[#e85d04]">✳</span> Want to dive deeper into the details?</p>
      <a href="#faq" className="bg-white px-4 py-2 text-[14px] font-medium text-black">Download Brochure</a></div>
    </div>
   </div>
  </div>
  <div className="divide-y divide-[#e5e5e5]">
   {[['Module 2','Fundamentals of LLMs','Understand how large language models actually think, reason, and fail.'],
     ['Module 3','Multimodal Intelligence','Go beyond text. Learn how AI reads, sees, and reasons across data types.'],
     ['Module 4','Digital Transformation','Decode how legacy businesses reinvent themselves through AI-led playbooks.']].map(([m,t,d],i)=>(
    <div key={t}>
     <button aria-expanded={openMod===i} onClick={()=>setOpenMod(openMod===i?-1:i)} className="flex w-full items-start justify-between gap-6 px-2 py-6 text-left md:px-6">
      <span><span className="block text-[13px] uppercase tracking-widest text-[#555]">{m}</span>
       <span className="mt-1 block text-[20px] font-semibold">{t}</span>
       <span className="mt-1 block text-[15px] text-[#555]">{d}</span></span>
      <span className="text-[22px]">{openMod===i?'−':'+'}</span></button>
     {openMod===i&&<p className="px-2 pb-6 text-[15px] text-[#555] md:px-6">Placeholder module detail — topics, projects and outcomes for this phase.</p>}
    </div>))}
  </div>
 </section>
 <div className="pb-16 md:pb-20"><CtaBar text="Ready to take your first step towards success?"/></div>

 {/* Capstone */}
 <section className={`${wrap} pb-16 md:pb-20`}>
  <Head eyebrow="Build your proof of work" title="Exhibit your skill with a final capstone project"
   sub="Build a ready-to-ship working solution for a chosen track and deploy it in the real world to be used by real users."/>
  <div className="mt-10 grid gap-6 md:grid-cols-2">
   {[['Product & Tech','AI Personalisation Engine for Retention','Users are not engaging. Build an AI-first product that personalises content, learns from behaviour, and creates loops that keep users coming back.',['Recommendation ML','Behavioural Data','A/B Testing'],'STREAM','AI used to personalise content and optimise retention loops'],
     ['Operations & Supply Chain','AI Supply Chain Engine for Quick Commerce','Stock-outs here, dead inventory there. Build an AI-driven supply chain that forecasts demand and optimises logistics in real time.',['Demand Forecasting','Logistics ML','Python'],'quickcart','AI used to forecast demand and optimise inventory allocation']].map(([cat,t,d,tags,word,foot])=>(
    <div key={t} className="border border-[#e2e2e2]">
     <div className="p-6 md:p-7"><p className="text-[13px] uppercase tracking-[.14em]">{cat}</p>
      <h3 className="mt-3 text-[22px] font-bold leading-snug md:text-[24px]">{t}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-[#444]">{d}</p>
      <div className="mt-4 flex flex-wrap gap-2">{tags.map(x=><span key={x} className="border border-[#ddd] px-2.5 py-1 text-[12px] uppercase tracking-wider">{x}</span>)}</div></div>
     <div className="flex h-[300px] items-center justify-center md:h-[340px]" style={{background:'linear-gradient(160deg,#b45309,#893f22 55%,#5c1d0a)'}}>
      <div className="w-[68%] rounded-2xl bg-white px-6 py-10 text-center shadow-xl">
       <p aria-hidden className="mb-6 text-left text-[12px] tracking-[.5em]"><span className="text-[#22c55e]">●</span><span className="text-[#eab308]">●</span><span className="text-[#ef4444]">●</span></p>
       <p className="text-[38px] font-extrabold tracking-tight text-[#893f22] md:text-[48px]">{word}</p></div></div>
     <p className="bg-[#380d02] px-6 py-3.5 text-[14px] text-white/90"><span className="mr-2 text-[#e85d04]">✳</span>{foot}</p>
    </div>))}
  </div>
  <div className="mt-5 flex justify-end gap-2"><span className="flex h-10 w-10 items-center justify-center border border-[#ddd]">←</span><span className="flex h-10 w-10 items-center justify-center bg-[#893f22] text-white">→</span></div>
 </section>

 {/* Comparison */}
 <section className={`${wrap} pb-16 md:pb-20`}>
  <Head eyebrow="Why invest 12 months" title="Foundation building takes time. Hence, a 12-month learning journey that outperforms short courses"
   sub="Short courses are great for tools and tactics. A 12-month program is what builds the kind of depth that compounds across every role you take on next."/>
  <div className="mt-10 grid gap-4 lg:grid-cols-[5fr_7fr]">
   <div className="border border-[#ddd] bg-[#fcfcfc] p-7 md:p-9">
    <p className="text-[14px] text-[#888]">A Short Course</p><h3 className="mt-2 text-[24px] font-semibold">Tools and tactics</h3>
    <ol className="mt-8 space-y-6">{['Familiarity with popular AI tools','A working overview of common use cases','A certificate of completion'].map((x,i)=>(
     <li key={x} className="flex gap-4 text-[15px] text-[#666]"><span className="font-bold text-black">0{i+1}</span>{x}</li>))}</ol>
    <p className="mt-10 border-t border-[#ddd] pt-5 text-[13px] uppercase tracking-widest text-[#888]">~8 weeks &nbsp;•&nbsp; Expires fast</p></div>
   <div className="border border-[#893f22] bg-[#fffaf3] p-7 md:p-9">
    <p className="text-[14px] text-[#893f22]">A 12-month PGP gives you</p><h3 className="mt-2 text-[24px] font-semibold">Depth, judgment, and a career that compounds</h3>
    <ol className="mt-8 space-y-5">{['Business fundamentals contextualised with AI, end to end','A specialised track tailored to your role','Live case studies with leading companies','A curriculum that updates every quarter','Lifetime access, so you stay current','1:1 mentorship and a senior peer cohort','Optional certification in business & technology management'].map((x,i)=>(
     <li key={x} className="flex gap-4 text-[15px] text-[#666]"><span className="font-bold text-black">0{i+1}</span>{x}</li>))}</ol></div>
  </div>
 </section>
 <div className="pb-16 md:pb-20"><CtaBar text="Get detailed insights about the Online PGP Program in Business and AI"/></div>

 {/* Immersion */}
 <section className={`${wrap} pb-16 md:pb-20`}>
  <Head eyebrow="Campus immersion" title="In-person immersion where the cohort becomes a community" 
   sub="Connect, network and build with your stellar peers. Get noticed and build life-long relationships."/>
  <div className="relative mt-10 h-[420px] overflow-hidden md:h-[519px]" style={{background:'linear-gradient(180deg,#8a6a4f,#4a2c17 60%,#241105)'}}>
   <div aria-hidden className="absolute inset-0 opacity-40" style={{background:'radial-gradient(circle at 25% 35%,#e8cfa8 0,transparent 35%),radial-gradient(circle at 70% 25%,#d9b98c 0,transparent 30%)'}}/>
   <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-6 p-6 text-white md:flex-row md:items-end md:justify-between md:p-10">
    <div><h3 className="text-[30px] font-semibold md:text-[40px]">PGP Immersion 2026</h3>
     <p className="mt-2 max-w-[520px] text-[15px] text-white/90">Two days. Real problem statements. Sessions with founders and leaders — on campus, in person.</p></div>
    <div className="flex gap-10">{[['02','Days'],['5+','Sessions'],['3+','Projects Built']].map(([a,b])=>(
     <div key={b}><p className="text-[30px] font-bold text-[#ffb066]">{a}</p><p className="text-[14px] text-white/85">{b}</p></div>))}</div>
   </div>
  </div>
  <div className="mt-4 grid gap-4 md:grid-cols-2"><ImgPanel h="h-[260px] md:h-[340px]"/><ImgPanel h="h-[260px] md:h-[340px]"/></div>
  <h3 className="mt-12 text-[22px] font-semibold md:text-[24px]">Projects built during 24 Hour AI Hackathon</h3>
  <div className="mt-6 flex gap-4 overflow-x-auto no-scrollbar pb-2">
   {[['LeadFlow — Move Every Lead Forward, Fast','An AI system that scores, enriches, and responds to leads in under 60 seconds.'],
     ['The Operations & Decision Copilot','An AI copilot that auto-approves routine invoices and flags exceptions.'],
     ['The Document Copilot','An AI assistant that reads contracts and surfaces the clauses that matter.']].map(([t,d])=>(
    <div key={t} className="flex w-[430px] shrink-0 border border-[#e2e2e2] max-md:w-[340px]">
     <div aria-hidden className="flex w-[38%] shrink-0 items-center justify-center text-[30px] font-bold text-white" style={{background:'linear-gradient(160deg,#d97706,#7a3418)'}}>✦</div>
     <div className="p-5"><h4 className="text-[18px] font-bold leading-snug">{t}</h4><p className="mt-3 border-t border-[#eee] pt-3 text-[14px] leading-relaxed text-[#666]">{d}</p></div></div>))}
  </div>
 </section>
 <div className="pb-16 md:pb-20"><CtaBar text="Ready to take your first step towards success?"/></div>

 {/* Video strip */}
 <section className="overflow-hidden pb-16 md:pb-20">
  <div className="flex gap-4 overflow-x-auto no-scrollbar px-0">
   <div className="relative h-[440px] w-[340px] shrink-0 bg-black md:h-[560px] md:w-[400px]">
    <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 bg-white px-5 py-3 text-[16px] font-medium">▶ Play Video</span></div>
   {[0,1,2].map(i=><div key={i} aria-hidden className="h-[440px] w-[300px] shrink-0 bg-gradient-to-b from-[#555] to-[#222] md:h-[520px] md:w-[340px]"/>)}
  </div>
 </section>

 {/* School / alumni */}
 <section id="alumni" className={`${wrap} pb-16 md:pb-20`}>
  <Head eyebrow="School of Business" title="After the success of our offline B-school program — we brought the same learning experience online."
   sub="The Online PGP is built on the same learning philosophy as our in-person program."/>
  <div className="mt-12 grid grid-cols-2 gap-px border border-[#e2e2e2] bg-[#e2e2e2] lg:grid-cols-4">
   {[['2x','Avg. salary jump post-program'],['180+','Hiring companies in network'],['94%','Placement rate in cohort 1'],['4.8','Avg. class rating']].map(([a,b])=>(
    <div key={b} className="bg-white p-6 md:p-7"><p className="text-[34px] font-semibold text-[#1a8f5a] md:text-[40px]">{a}</p><p className="mt-1 text-[14px] text-[#444]">{b}</p></div>))}
  </div>
  <h3 className="mt-14 text-[22px] font-semibold md:text-[24px]">Alumni — where they are now</h3>
  <div className="mt-6 flex gap-4 overflow-x-auto no-scrollbar pb-2">
   {[['Alum One','Growth Marketing','Financial Analyst'],['Alum Two','Category Associate','Content Marketer'],['Alum Three','Generalist','Analyst'],['Alum Four','Product Manager','Business Analyst']].map(([n,now,pre])=>(
    <div key={n} className="w-[340px] shrink-0 border border-[#e2e2e2] p-6 md:w-[400px]">
     <div className="flex items-center gap-4"><span aria-hidden className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f0e2d4] font-bold text-[#893f22]">{n.split(' ')[1][0]}</span>
      <p className="text-[18px] font-semibold">{n} <span className="text-[13px] font-normal text-[#999]">(placeholder)</span></p></div>
     <p className="mt-6 text-[15px]">{now}</p><p className="mt-4 border-l border-[#ccc] pl-4 text-[13px] uppercase tracking-widest text-[#888]">Pre program<br/><span className="text-[14px] normal-case tracking-normal text-[#444]">{pre}</span></p></div>))}
  </div>
 </section>
 <div className="pb-16 md:pb-20"><CtaBar text="Get detailed insights about the Online PGP Program in Business and AI"/></div>

 {/* Legacy */}
 <section className={`${wrap} pb-16 md:pb-20`}>
  <Head eyebrow="Our legacy" title="A decade of what we've built" sub="Take a look at what has been achieved so far"/>
  <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
   <div aria-hidden className="absolute left-0 right-0 top-[13px] hidden h-[10px] bg-[#f2f2f2] md:block"/>
   {[['The Beginnings','2019','Launched to rebuild education for the modern professional.'],
     ['Major Impact','2023','Placed more learners than ever, across top companies.'],
     ['Launching Campus','2024','Launched an offline campus for the AI era.']].map(([label,year,d])=>(
    <div key={year} className="relative">
     <span aria-hidden className="relative z-10 flex h-[26px] w-[26px] items-center justify-center bg-[#e85d04]"><span className="h-2.5 w-2.5 bg-white"/></span>
     <p className="mt-4 text-[16px] text-[#893f22]">{label}</p>
     <div className="relative mt-5 h-[340px] overflow-hidden bg-gradient-to-b from-[#f0e9e0] via-[#b39a7d] to-[#3a3a3a] md:h-[400px]">
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white"><p className="text-[40px] font-bold">{year}</p><p className="mt-1 text-[15px] leading-relaxed">{d}</p></div></div>
    </div>))}
  </div>
 </section>

 {/* Why us */}
 <section className={`${wrap} pb-16 md:pb-20`}>
  <Head eyebrow="Why us" title="A decade of reading the job market — now applied to Business and AI." titleClass="max-w-[1140px]"
   sub="For ten years, the focus has been on how India's top companies hire, what they value, and how those expectations shift."/>
  <div className="mt-10 grid gap-5 md:grid-cols-3">
   {[['A legacy built on outcomes',['10+ years of building tech and business talent',"A growing alumni network across leading organisations",'An offline business program with strong career outcomes']],
     ['A curriculum that stays current',['Modules reviewed and updated regularly','Become go-to talent with the curriculum keeping you up to date','Designed with senior practitioners actively building in industry']],
     ['Exposure to the frontier of AI',['Work with frontier AI labs and tools','Become go-to talent as the curriculum stays current','Designed with senior practitioners in the industry']]].map(([t,items],i)=>(
    <div key={t} className="border border-[#e2e2e2]">
     <div aria-hidden className="h-[180px]" style={{background:'linear-gradient(160deg,#a34a24,#6e3013)'}}/>
     <div className="p-6 md:p-7"><p className="text-[18px] font-bold text-[#893f22]">0{i+1}</p>
      <h3 className="mt-2 text-[22px] font-semibold leading-snug md:text-[24px]">{t}</h3>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[#666]">{items.map(x=><li key={x}>{x}</li>)}</ul></div></div>))}
  </div>
 </section>
 <div className="pb-16 md:pb-20"><CtaBar text="Ready to take your first step towards success?"/></div>

 {/* Investors */}
 <section className={`${wrap} pb-16 md:pb-20`}>
  <Head eyebrow="Our investors" title="Backed by India's top business & tech leaders"
   sub="The entrepreneurs behind top companies believe this is the program India's next generation of business leaders needs."/>
  <div className="mt-10 flex gap-4 overflow-x-auto no-scrollbar pb-2">
   {[['Investor One','Founder — Fintech','Angel investor and entrepreneur, one of the most well-known product leaders in India.'],
     ['Investor Two','Founder — Consumer','Builder of large consumer platforms.'],
     ['Investor Three','Founder — Commerce','Operator across marketplaces and logistics.'],
     ['Investor Four','Partner — Ventures','Early backer of category-defining startups.'],
     ['Investor Five','Founder — SaaS','Scaled a global software business.']].map(([n,r,d],i)=>(
    <button key={n} onClick={()=>setInvestor(i)} aria-expanded={investor===i}
     className={`h-[320px] shrink-0 border border-[#e2e2e2] p-6 text-left transition-all ${investor===i?'w-[420px] max-md:w-[320px]':'w-[150px]'}`}>
     {investor===i?<span className="flex h-full flex-col justify-center pl-[38%] max-md:pl-0">
       <span className="text-[20px] font-bold">{n}</span><span className="mt-1 text-[14px]">{r}</span>
       <span className="mt-4 text-[14px] leading-relaxed text-[#666]">{d} <span className="text-[#999]">(placeholder)</span></span></span>
      :<span aria-hidden className="flex h-full items-end text-[28px] font-bold text-[#d8c6b2]">{n.split(' ')[1][0]}</span>}
    </button>))}
  </div>
 </section>

 {/* Community */}
 <section className={`${wrap} pb-16 md:pb-20`}>
  <Head eyebrow="Community" title="Build your next network here."
   sub="37,000+ professionals from all across India. Your cohort isn't just who you learn with — it's who you call when it matters."/>
  <div aria-hidden className="mt-10 grid h-[220px] grid-cols-4 gap-1 md:h-[260px] md:grid-cols-8">
   {['#c98a5a','#7a4a2a','#e0b98a','#5c3a22','#a8763e','#8a5a34','#d9a86c','#6e4526'].map((c,i)=>(
    <div key={i} style={{background:`linear-gradient(160deg,${c},#2e1c0e)`}} className={i%3===0?'row-span-1':''}/>))}
  </div>
 </section>

 {/* Pricing */}
 <section className={`${wrap} pb-16 md:pb-20`}>
  <div className="grid bg-[#893f22] lg:grid-cols-2">
   <div className="p-8 text-white md:p-14">
    <p className="text-[17px]">Starting at</p>
    <p className="mt-2 text-[44px] font-bold leading-none md:text-[56px]">₹10,669/month</p>
    <p className="mt-3 text-[16px] text-white/85">Total ₹4,33,000* <span className="text-white/60">(illustrative)</span></p>
    <p className="mt-14 max-w-[460px] text-[17px] font-medium leading-relaxed">Learn AI, stay ahead, and make the best investment for your future with EMI and an upfront commitment.</p>
    <div className="mt-14 flex flex-wrap gap-3">
     <a href="#faq" className="inline-flex h-11 items-center bg-white px-8 text-[13px] font-semibold uppercase tracking-[.14em] text-[#3b0b00]">Request a Callback</a>
     <a href="#faq" className="inline-flex h-11 items-center border border-white bg-white px-8 text-[13px] font-semibold uppercase tracking-[.14em] text-[#3b0b00]">View EMI</a></div>
   </div>
   <div className="m-5 bg-white p-7 md:m-10 md:p-9">
    <p className="text-[13px] font-semibold uppercase tracking-[.16em] text-[#893f22]">What's included</p>
    <div className="divide-y divide-[#eee]">
     {[['No-cost EMI available','Flexible monthly payments'],['Full access from Day 1','All tracks, all modules, all tools'],
       ['Lifelong access unlock','Curriculum, recordings, and future updates'],['Career support included','Resume review & mock interviews']].map(([t,d])=>(
      <div key={t} className="py-5"><p className="text-[18px] font-semibold"><span className="mr-2 text-[#893f22]">✦</span>{t}</p>
       <p className="mt-1 pl-7 text-[14px] text-[#999]">{d}</p></div>))}
    </div>
   </div>
  </div>
 </section>

 {/* Masterclass */}
 <section id="masterclass" className={`${wrap} pb-16 md:pb-20`}>
  <Head eyebrow="Sneak-peak into our course" title="Register for a free masterclass" sub="See how we teach. Before you decide."/>
  <form className="mt-8 flex max-w-[720px] flex-col gap-3 sm:flex-row" onSubmit={e=>e.preventDefault()}>
   <input required type="email" placeholder="Work email" aria-label="Work email" className="h-12 flex-1 border border-[#ccc] px-4 text-[15px] outline-none focus:border-[#893f22]"/>
   <button className="h-12 bg-[#893f22] px-8 text-[13px] font-semibold uppercase tracking-[.14em] text-white">Save my seat</button>
  </form>
 </section>

 {/* FAQ */}
 <section id="faq" className={`${wrap} pb-16 md:pb-20`}>
  <Head eyebrow="Frequently asked questions" title="Got questions? We've got answers" sub="The honest answers to the questions holding you back."/>
  <div className="mt-10 grid gap-8 lg:grid-cols-[280px_1fr]">
   <div className="flex gap-2 overflow-x-auto no-scrollbar lg:flex-col lg:overflow-visible">
    {['General',"I'm in Tech","I'm in Product","I'm in Marketing","I'm in Finance & Strategy","I'm in Business / Senior Leadership","I'm in Operations / Supply Chain","I'm in Sales"].map((c,i)=>(
     <button key={c} onClick={()=>setFaqCat(i)} aria-pressed={faqCat===i}
      className={`shrink-0 px-4 py-3.5 text-left text-[15px] ${faqCat===i?'border-l-[3px] border-[#893f22] bg-[#fdf3e3] font-semibold text-[#5c1d0a]':'text-[#333]'}`}>{c}</button>))}
   </div>
   <div className="space-y-3">
    {[['What are the real hours-per-week commitments?','Expect 8–10 hours per week: live sessions, assignments, and case work.'],
      ['How is the program structured across 12 months?','Foundations first, then management foundations, AI strategy, specialisation, and a capstone.'],
      ['What is the fee, and what financing is available?','Illustrative pricing is shown above; EMI options are available.'],
      ['What certification do I get, and how is it recognised?','You receive a program certificate on completion.'],
      ['Who is behind the program?','Practitioners and operators from leading companies.'],
      ['Who is in my cohort?','Working professionals across product, marketing, tech, operations, and strategy.'],
      ['How current is the AI content?','The curriculum refreshes regularly as tools and workflows evolve.'],
      ['Do I get lifetime access?','Yes — recordings, materials, and future updates stay available.'],
      ['What is the placement or career support model?','Mentorship, resume review, and mock interviews.'],
      ['What is the eligibility, and is coding required?','Working professionals; no coding required.'],
      ['What is the capstone, and is it real?','A scoped, deliverable project presented to a panel.']].map(([q,a],i)=>(
     <div key={q} className="border border-[#e2e2e2]">
      <button aria-expanded={openFaq===i} onClick={()=>setOpenFaq(openFaq===i?-1:i)}
       className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left text-[16px] font-medium md:px-6 md:text-[17px]">{q}<span className="text-[20px]">{openFaq===i?'−':'+'}</span></button>
      {openFaq===i&&<p className="px-5 pb-5 text-[15px] leading-relaxed text-[#555] md:px-6">{a}</p>}
     </div>))}
   </div>
  </div>
 </section>
 <div className="pb-0"><CtaBar text="Ready to take your first step towards success?"/></div>

 {/* Footer */}
 <footer className="mt-0 bg-[#fafafa]">
  <div className={`${wrap} grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]`}>
   <div><a href="/" className="inline-flex"><Image src="/Chaters_Union.avif" alt="Charters' Union" width={160} height={40} className="h-10 w-auto max-w-[160px] object-contain object-left"/></a>
    <p className="mt-5 max-w-[300px] text-[14px] leading-relaxed text-[#444]">3rd Floor, Shantiniketan Building, 8 Camac Street, Kolkata 700017</p>
    <p className="mt-3 text-[14px] leading-relaxed text-[#444]"><a href="mailto:info@chartersunion.com" className="hover:text-[#893f22]">info@chartersunion.com</a><br/><a href="tel:+918910204292" className="hover:text-[#893f22]">{'+91 8910204292'}</a></p></div>
   {[['Explore',['Software and AI Engineering','Data Science and ML','AI Programs','Online PGP in Business and AI','Executive Certification']],
     ['Resources',['Alumni Reviews','Blogs','Contact Us','Careers']],
     ['Others',['About Us','Become a Mentor','Hire From Us','Terms of Use','Privacy Policy']],
     ['Socials',['YouTube','LinkedIn','Facebook','Instagram','Twitter','Quora']]].map(([h,links])=>(
    <div key={h}><h3 className="text-[16px] font-bold text-[#893f22]">{h}</h3>
     <ul className="mt-4 space-y-3 text-[14px] text-[#333]">{links.map(l=><li key={l}><a href="#faq" className="hover:text-[#893f22]">{l}</a></li>)}</ul></div>))}
  </div>
  <div className={`${wrap} space-y-5 pb-10 text-[13px] leading-relaxed text-[#444]`}>
   {[['Top Programs','Software and AI Engineering | Data Science and ML | AI Programs | Online PGP in Business and AI | Executive Certification'],
     ['Trending Courses','Full Stack Development | Machine Learning | Data Structures and Algorithms | Web Development | System Design'],
     ['Free Certification Courses','Python | Generative AI | DBMS | Java | React JS | SQL | Computer Networking'],
     ['Tutorial','Data Structure | Generative AI | Python | Java | DBMS | C | JavaScript | CSS'],
     ['Career Advice Resources','Machine Learning Roadmap | SDE Roadmap | Web Development Roadmap | Python Developer Roadmap']].map(([h,t])=>(
    <p key={h}><span className="mb-1 block text-[14px] font-semibold text-[#893f22]">{h}</span>{t}</p>))}
  </div>
  <div className="border-t border-[#e5e5e5] py-6 text-center text-[13px] text-[#555]">© 2026 Charters' Union. All rights reserved.</div>
 </footer>

 {/* Sticky bottom bar */}
 <div className="fixed inset-x-0 bottom-0 z-50 bg-[#380d02] text-white">
  <div className="mx-auto flex h-[52px] max-w-[1216px] items-center justify-center gap-2 px-4 text-[14px] md:text-[17px]">
   <span className="max-md:hidden">Need help? Talk to us at</span><span className="md:hidden">Need help?</span>
   <a href="tel:+919810204292" className="font-bold">{'+91 9810204292'}</a><span>or</span>
   <a href="tel:+919810204292" className="font-semibold underline underline-offset-4">Request a Call ↗</a>
  </div>
 </div>
 </div>;
}
