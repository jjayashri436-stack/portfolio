import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Award, BarChart3, Braces, Check, Code2, Compass, Cpu, FileBadge, GraduationCap, Mail, Menu, MessageSquare, Send, Sparkles, X, Wrench } from 'lucide-react';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import './style.css';
import './certificates.css';

const linkedin = 'https://www.linkedin.com/in/jayashri28/';
// Replace with Jayashri's real address to enable the email link and contact form.
const contactEmail = '';
function Linkedin(props){return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.44c.98 0 1.79-.77 1.79-1.73V1.73C24 .77 23.19 0 22.21 0h.01Z"/></svg>}
const skills = [
  { name: 'C Programming', icon: Braces, kind: 'LANGUAGE' }, { name: 'C++', icon: Code2, kind: 'LANGUAGE' },
  { name: 'Java', icon: Cpu, kind: 'LANGUAGE' }, { name: 'Python', icon: Code2, kind: 'LANGUAGE' },
  { name: 'Object-Oriented Programming', icon: BoxesIcon, kind: 'CORE CONCEPT' }, { name: 'Debugging', icon: Wrench, kind: 'DEVELOPMENT' },
  { name: 'Data Analytics', icon: BarChart3, kind: 'ANALYTICS' }, { name: 'Data Analysis & Interpretation', icon: Compass, kind: 'ANALYTICS' }
];
function BoxesIcon(p){return <span className="boxes-icon" aria-hidden="true"><Braces {...p}/></span>}
function OriginalCertificatePreview({src,title}){
  const containerRef=useRef(null),canvasRef=useRef(null);
  const [ready,setReady]=useState(false),[error,setError]=useState('');
  useEffect(()=>{
    let stopped=false,page=null,renderJob=null;
    let loadingTask=null;
    const draw=async()=>{
      const box=containerRef.current,canvas=canvasRef.current;
      if(stopped||!page||!box||!canvas||!box.clientWidth||!box.clientHeight)return;
      if(renderJob){try{renderJob.cancel()}catch{}renderJob=null}
      const base=page.getViewport({scale:1});
      const scale=Math.min(box.clientWidth/base.width,box.clientHeight/base.height);
      const viewport=page.getViewport({scale});
      const ratio=Math.min(window.devicePixelRatio||1,2);
      canvas.width=Math.ceil(viewport.width*ratio);canvas.height=Math.ceil(viewport.height*ratio);
      canvas.style.width=`${viewport.width}px`;canvas.style.height=`${viewport.height}px`;
      const context=canvas.getContext('2d',{alpha:false});
      context.setTransform(ratio,0,0,ratio,0,0);
      const nextJob=page.render({canvasContext:context,viewport});renderJob=nextJob;
      try{await nextJob.promise;if(!stopped)setReady(true)}catch(e){if(e?.name!=='RenderingCancelledException'&&!stopped)setError('Could not render this PDF. Use “Open original PDF” to view it.');}
    };
    const observer=new ResizeObserver(()=>{draw()});
    if(containerRef.current)observer.observe(containerRef.current);
    import('pdfjs-dist').then(({getDocument,GlobalWorkerOptions})=>{
      if(stopped)return null;
      GlobalWorkerOptions.workerSrc=pdfWorkerUrl;
      loadingTask=getDocument({url:src});
      return loadingTask.promise.then(pdf=>pdf.getPage(1));
    }).then(loaded=>{if(loaded&&!stopped){page=loaded;draw()}}).catch(()=>{if(!stopped)setError('Could not load this PDF. Use “Open original PDF” to view it.')});
    return()=>{stopped=true;observer.disconnect();try{renderJob?.cancel()}catch{}loadingTask?.destroy()};
  },[src]);
  return <div className="certificate-renderer" ref={containerRef} role="img" aria-label={`Original certificate preview: ${title}`}><canvas ref={canvasRef}/>{!ready&&<span className="certificate-render-status" role="status">{error||'Loading original certificate…'}</span>}</div>;
}
const certificates = [
  { partner:'VISTA', issuer:'Forage', title:'AI in Action Job Simulation', date:'December 1st, 2026', pdf:'/certificates/forage-vista-ai-in-action.pdf', hue:'sky' },
  { partner:'Deloitte', issuer:'Forage', title:'Data Analytics Job Simulation', date:'December 2nd, 2026', pdf:'/certificates/forage-deloitte-data-analytics.pdf', hue:'violet' },
  { partner:'British Airways', issuer:'Forage', title:'Engineering Job Simulation', date:'November 18th, 2026', pdf:'/certificates/forage-british-airways-engineering.pdf', hue:'amber' },
  { partner:'Datacom', issuer:'Forage', title:'Software Development Job Simulation', date:'November 15th, 2026', pdf:'/certificates/forage-datacom-software-development.pdf', hue:'mint' },
  { partner:'TATA', issuer:'Forage', title:'GenAI Powered Data Analytics Job Simulation', date:'November 12th, 2026', pdf:'/certificates/forage-tata-genai-data-analytics.pdf', hue:'blue' }
];
const nav = [['About','about'],['Skills','skills'],['Education','education'],['Certificates','certificates'],['Projects','projects']];

function App(){
  const [menuOpen,setMenuOpen]=useState(false),[selected,setSelected]=useState(null),[formStatus,setFormStatus]=useState('');
  useEffect(()=>{
    const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
    const esc=e=>{if(e.key==='Escape'){setSelected(null);setMenuOpen(false)}};window.addEventListener('keydown',esc);
    return()=>{observer.disconnect();window.removeEventListener('keydown',esc)};
  },[]);
  const submit=e=>{e.preventDefault();if(!contactEmail){setFormStatus('Add your email address to contactEmail in src/main.jsx to enable message delivery.');return;}const data=new FormData(e.currentTarget);const subject=encodeURIComponent(`Portfolio message from ${data.get('name')}`);const body=encodeURIComponent(`From: ${data.get('name')} (${data.get('email')})\n\n${data.get('message')}`);window.location.href=`mailto:${contactEmail}?subject=${subject}&body=${body}`;setFormStatus('Your email app is opening with the message ready to send.');};
  return <>
    <header className="header"><a className="wordmark" href="#home" aria-label="Jayashri J home"><span className="wordmark-glyph">J<span>.</span></span><span className="wordmark-name">JAYASHRI J<small>COMPUTER SCIENCE</small></span></a>
      <nav className={`nav ${menuOpen?'nav-open':''}`} aria-label="Main navigation">{nav.map(([label,id])=><a key={id} href={`#${id}`} onClick={()=>setMenuOpen(false)}>{label}</a>)}<a className="nav-contact" href="#contact" onClick={()=>setMenuOpen(false)}>Let’s talk <ArrowUpRight size={14}/></a></nav>
      <button className="menu-button" aria-label={menuOpen?'Close navigation':'Open navigation'} aria-expanded={menuOpen} onClick={()=>setMenuOpen(v=>!v)}>{menuOpen?<X/>:<Menu/>}</button>
    </header>
    <main>
      <section id="home" className="hero section-wrap"><div className="hero-grid" aria-hidden="true"></div><div className="hero-copy">
        <div className="eyebrow"><span className="status-dot"></span> AVAILABLE FOR INTERNSHIP OPPORTUNITIES</div>
        <h1>Curious mind.<br/><span className="outline-word">Creative</span> coder<span className="electric-dot">.</span></h1>
        <p className="hero-role">Computer Science Student <i/> Aspiring Software Developer</p>
        <p className="hero-intro">I’m Jayashri — learning, exploring, and turning thoughtful ideas into useful technology. I’m excited by the craft of building software and the possibilities ahead.</p>
        <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={17}/></a><a className="button button-quiet" href="#contact">Contact me <ArrowRight size={16}/></a></div>
        <a className="linkedin-link" href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={15}/> Connect on LinkedIn <ArrowUpRight size={14}/></a>
      </div><div className="hero-art" aria-label="Profile photo placeholder">
        <div className="art-ring ring-one"></div><div className="art-ring ring-two"></div><div className="art-arc"></div><div className="art-cross cross-a">+</div><div className="art-cross cross-b">+</div><div className="art-card"><div className="card-top"><span>PROFILE / 001</span><span className="card-live">● ONLINE</span></div><div className="portrait"><div className="portrait-glow"></div><div className="portrait-initials">JJ<span>.</span></div><div className="portrait-orbit orbit-a"></div><div className="portrait-orbit orbit-b"></div><span className="portrait-caption">YOUR PHOTO HERE</span></div><div className="card-bottom"><span>JAYASHRI J</span><span>CS STUDENT</span></div></div>
        <div className="float-chip chip-code"><Code2 size={15}/> <span>BUILDING<br/><b>what’s next</b></span></div><div className="float-chip chip-spark"><Sparkles size={16}/></div><span className="art-index">13° 04' N &nbsp; 80° 16' E</span>
      </div><a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a><span className="hero-side-label">PORTFOLIO · 2026</span></section>

      <section id="about" className="section section-wrap"><div className="section-heading reveal"><span className="section-number">01 / WHO I AM</span><h2>A little about <em>me.</em></h2></div><div className="about-grid"><div className="about-visual reveal"><div className="about-orbit"><div className="orbit-core"><span>J<span className="electric-dot">.</span></span><small>IN PROGRESS</small></div><span className="orbit-node node-one"><Code2/></span><span className="orbit-node node-two"><Sparkles/></span><span className="orbit-node node-three"><Cpu/></span></div><span className="visual-caption">ALWAYS LEARNING · ALWAYS BUILDING</span></div><div className="about-copy reveal"><span className="tiny-label">THE PERSON BEHIND THE CODE</span><p className="about-lead">I’m a Computer Science student with a curiosity for how technology can make a difference.</p><p>My interests span programming, software development, data analytics, and emerging technologies. I enjoy exploring new concepts, solving problems, and steadily growing my skills through hands-on learning.</p><p>Every new challenge is a chance to learn something useful — and build something better next time.</p><div className="about-quote"><span>“</span><strong>Code. Innovate. Build. Grow.</strong><small>A personal motto — and a work in progress.</small></div></div></div></section>

      <section id="skills" className="section skills-section"><div className="section-wrap"><div className="section-heading reveal"><span className="section-number">02 / MY TOOLKIT</span><h2>Skills I’m <em>growing.</em></h2><p>A foundation in programming and analysis, built one challenge at a time.</p></div><div className="skills-grid">{skills.map((s,i)=><article className="skill-card reveal" style={{'--delay':`${i*55}ms`}} key={s.name}><div className="skill-card-top"><s.icon size={19}/><span>0{i+1}</span></div><h3>{s.name}</h3><span className="skill-kind">{s.kind}</span><div className="skill-line"><span/></div></article>)}</div></div></section>

      <section id="education" className="section section-wrap"><div className="section-heading reveal"><span className="section-number">03 / THE JOURNEY</span><h2>Education & <em>learning.</em></h2></div><div className="education-card reveal"><div className="edu-icon"><GraduationCap size={25}/></div><div className="edu-main"><span className="tiny-label">COLLEGE</span><h3>VEL TECH RANGA SANKU<br className="mobile-break"/> ARTS COLLEGE</h3><p><Compass size={14}/> Chennai, Tamil Nadu, India</p></div><div className="edu-detail"><span className="tiny-label">COURSE / DEGREE</span><p className="editable-field">Add course or degree</p><span className="edit-note">Editable · details to be confirmed</span></div><ArrowUpRight className="edu-arrow" size={19}/></div></section>

      <section id="certificates" className="section certificate-section"><div className="section-wrap"><div className="section-heading reveal"><span className="section-number">04 / RECENT MILESTONES</span><h2>Learning in <em>action.</em></h2><p>Original certificates, preserved as uploaded.</p></div><div className="cert-grid">{certificates.map((c,i)=><article className={`cert-card cert-${c.hue} reveal`} style={{'--delay':`${i*75}ms`}} key={c.pdf}><button className="cert-preview" type="button" onClick={()=>setSelected(c)} aria-label={`Open original ${c.title} certificate`}><span className="pdf-preview-mark"><FileBadge size={31}/><span>ORIGINAL PDF</span></span><span className="preview-action">VIEW CERTIFICATE <ArrowUpRight size={13}/></span></button><div className="cert-info"><div className="cert-info-top"><span className="section-number">{c.partner}</span><span className="cert-code">PDF</span></div><h3>{c.title}</h3><p>Issued by {c.issuer}</p><p className="cert-date">{c.date}</p><button className="cert-more" type="button" onClick={()=>setSelected(c)}>Open original <ArrowRight size={14}/></button></div></article>)}</div><p className="cert-note"><FileBadge size={15}/> Each preview opens the original, unchanged certificate PDF.</p></div></section>

      <section id="projects" className="section section-wrap projects-section"><div className="section-heading reveal"><span className="section-number">05 / SELECTED WORK</span><h2>Projects, <em>in progress.</em></h2><p>A space for ideas worth building. Add a project when you’re ready to share it.</p></div><div className="project-empty reveal"><div className="project-mark"><Braces size={26}/><span>01—</span></div><div className="project-empty-copy"><span className="tiny-label">YOUR NEXT PROJECT STARTS HERE</span><h3>Something good is<br/>being built.</h3><p>Project titles, descriptions, technologies, and GitHub links can be added here as your work takes shape.</p></div><div className="project-empty-side"><span className="project-status"><span className="status-dot"></span> READY FOR YOUR WORK</span><a href={linkedin} target="_blank" rel="noreferrer">Let’s connect <ArrowUpRight size={15}/></a></div><div className="project-decoration" aria-hidden="true">{`{ }`}</div></div></section>

      <section className="section achievements-section"><div className="section-wrap"><div className="section-heading reveal"><span className="section-number">06 / PROGRESS MADE</span><h2>Small steps. <em>Real growth.</em></h2></div><div className="achievement-list">{certificates.filter(c=>['British Airways','Datacom','TATA'].includes(c.partner)).map((c,i)=><div className="achievement-row reveal" key={c.pdf}><span className="achievement-index">/0{i+1}</span><span className="achievement-icon"><Award size={17}/></span><div><h3>{c.title}</h3><p>{c.partner} · {c.date}</p></div><ArrowUpRight className="achievement-arrow" size={17}/></div>)}</div></div></section>

      <section id="contact" className="section contact-section"><div className="section-wrap"><div className="contact-top reveal"><div><span className="section-number">07 / SAY HELLO</span><h2>Let’s make<br/>something <em>matter.</em></h2></div><p>I’m excited to learn, contribute, and connect with people working on thoughtful technology. Have an opportunity or an idea? I’d love to hear about it.</p></div><div className="contact-grid"><div className="contact-details reveal"><span className="tiny-label">FIND ME HERE</span><a className="contact-link" href={linkedin} target="_blank" rel="noreferrer"><span className="contact-link-icon"><Linkedin size={17}/></span><span><small>LINKEDIN</small><b>linkedin.com/in/jayashri28</b></span><ArrowUpRight size={16}/></a><div className="contact-link email-placeholder"><span className="contact-link-icon"><Mail size={17}/></span><span><small>EMAIL</small><b>Add email address</b><small className="email-edit-note">Editable · update in src/main.jsx</small></span></div><div className="availability-note"><span className="status-dot"></span><span>Open to internship opportunities<small>Let’s connect and learn together.</small></span></div></div><form className="contact-form reveal" onSubmit={submit}><div className="form-heading"><span className="tiny-label">SEND A NOTE</span><MessageSquare size={17}/></div><label>Your name<input name="name" placeholder="What should I call you?" required autoComplete="name"/></label><label>Your email<input name="email" type="email" placeholder="you@example.com" required autoComplete="email"/></label><label>Your message<textarea name="message" rows="3" placeholder="Tell me what’s on your mind…" required/></label><button className="button button-primary send-button" type="submit">Prepare message <Send size={15}/></button>{formStatus&&<p className="form-status" role="status"><Check size={14}/>{formStatus}</p>}</form></div></div></section>
    </main>
    <footer className="footer"><a className="wordmark footer-mark" href="#home"><span className="wordmark-glyph">J<span>.</span></span><span className="wordmark-name">JAYASHRI J<small>CODE. INNOVATE. BUILD. GROW.</small></span></a><span className="footer-copy">Thoughtfully made · 2026</span><a className="footer-social" href={linkedin} target="_blank" rel="noreferrer" aria-label="Jayashri's LinkedIn"><Linkedin size={16}/></a><a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={13}/></a></footer>
    {selected&&<div className="modal-backdrop" role="presentation" onClick={()=>setSelected(null)}><section className={`certificate-modal cert-${selected.hue}`} role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)} aria-label="Close certificate preview"><X size={19}/></button><div className="modal-document"><OriginalCertificatePreview src={selected.pdf} title={selected.title}/></div><div className="modal-content"><span className="section-number">ORIGINAL CERTIFICATE</span><h2 id="modal-title">{selected.title}</h2><dl className="certificate-meta"><div><dt>Organization shown</dt><dd>{selected.partner}</dd></div><div><dt>Issued by</dt><dd>{selected.issuer}</dd></div><div><dt>Completion date</dt><dd>{selected.date}</dd></div></dl><a className="modal-open-pdf" href={selected.pdf} target="_blank" rel="noreferrer">Open original PDF <ArrowUpRight size={15}/></a><p className="modal-note"><FileBadge size={14}/> The certificate above is the original uploaded PDF.</p></div></section></div>}
  </>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
