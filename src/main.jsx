import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Menu, X } from 'lucide-react';
import './styles.css';

const lime = '#d6ff3f';

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, margin: '-12% 0px' });
  return <motion.div ref={ref} className={className} initial={{ opacity: 0, y: 22 }} animate={visible ? { opacity: 1, y: 0 } : {}} transition={{ duration: .55, delay, ease: [0.16, 1, 0.3, 1] }}>{children}</motion.div>;
}

function Count({ value, label }) {
  const ref = useRef(null); const active = useInView(ref, { once: true }); const [n, setN] = useState(0);
  useEffect(() => { if (!active) return; let start; const duration = 1100; const frame = t => { if (!start) start = t; const p = Math.min((t - start) / duration, 1); setN(Math.floor(value * (1 - Math.pow(1-p, 3)))); if (p < 1) requestAnimationFrame(frame); }; requestAnimationFrame(frame); }, [active, value]);
  return <div ref={ref} className="stat"><span>{n}<sup>+</sup></span><small>{label}</small></div>;
}

const events = [
  { day: '16', mon: 'AUG', title: 'Git, but make it social', time: '11:00 AM · Seminar Hall', desc: 'A hands-on workshop for first clean commits and confident collaboration.' },
  { day: '28', mon: 'AUG', title: 'Build Night // 01', time: '5:30 PM · Lab 204', desc: 'Bring a loose idea. Leave with a working prototype and new teammates.' },
  { day: '06', mon: 'SEP', title: 'Hack The Hills: prep', time: '10:00 AM · Main Block', desc: 'Teams, problem statements, and a high-signal rundown for your next hackathon.' }
];
const gallery = [
  ['HACK//24', '72 hours of shipping', 'g1'], ['OPEN SOURCE', 'Our first contributor sprint', 'g2'], ['BUILD NIGHT', 'Coffee, commits, chaos', 'g3'], ['DESIGN JAM', 'Interfaces in motion', 'g4'], ['DEMO DAY', 'Make it real', 'g5'], ['SYSTEMS', 'Low-level, high energy', 'g6']
];
const team = [
  ['Aarav Kulkarni', 'Tech Head', 'Full-stack / Product', 't1'], ['Ishita Shinde', 'Design Head', 'Visual systems / UI', 't2'], ['Vedant Patil', 'Events Lead', 'Community / Operations', 't3'], ['Riya Jadhav', 'AI/ML Lead', 'Models / Research', 't4'], ['Om Deshmukh', 'Web Lead', 'Frontend / DX', 't5'], ['Sakshi Pawar', 'Outreach Lead', 'Partnerships / People', 't6']
];

/* Retired gallery experiment retained temporarily for development reference.
function ArchiveItem({ item, view }) {
  const pose = item[view];
  return <motion.article className={`archive-card ${item.className || ''}`} drag dragMomentum={false} dragElastic={.14} whileHover={{scale:1.08,zIndex:8}} whileDrag={{scale:1.13,zIndex:12,cursor:'grabbing'}} initial={{opacity:0,scale:.76}} animate={{opacity:1,scale:1,x:pose.x,y:pose.y,rotate:pose.rotate}} transition={{type:'spring',stiffness:70,damping:14,mass:.75}} style={{left:pose.left,top:pose.top,cursor:'grab'}}>
    {item.video ? <video autoPlay muted loop playsInline preload="metadata"><source src="/media/coding-club-hero.mp4" type="video/mp4"/></video> : <span>{item.label}</span>}
  </motion.article>
}

function Archive({ tab, setTab, onClose }) {
  const [view, setView] = useState('cylinder');
  const details = {
    Collection: { title: 'CLUB\nARCHIVE.', text: 'Snapshots of late-night build sessions, workshops, hackathons, and the small wins that move us forward.' },
    History: { title: 'HOW WE\nGOT HERE.', text: 'Coding Club — GGSCOERC began as a student-run space to learn in public, build with friends, and make campus technology more useful.' },
    'Making Of': { title: 'MADE BY\nSTUDENTS.', text: 'A growing collective of designers, developers, and problem-solvers. Every event is planned, built, and documented by the community.' }
  };
  const current = details[tab];
  const items = [
    {className:'archive-video',video:true,cylinder:{left:'68%',top:'14%',x:0,y:0,rotate:4},sphere:{left:'68%',top:'14%',x:-260,y:130,rotate:-10}},
    {className:'archive-placeholder p1',label:<>EVENT<br/>PHOTOS</>,cylinder:{left:'10%',top:'58%',x:0,y:0,rotate:-5},sphere:{left:'10%',top:'58%',x:190,y:-150,rotate:12}},
    {className:'archive-placeholder p2',label:<>WORKSHOP<br/>MOMENTS</>,cylinder:{left:'28%',top:'40%',x:0,y:0,rotate:2},sphere:{left:'28%',top:'40%',x:145,y:-185,rotate:-11}},
    {className:'archive-placeholder p3',label:<>HACKATHON<br/>NIGHTS</>,cylinder:{left:'82%',top:'35%',x:0,y:0,rotate:-4},sphere:{left:'82%',top:'35%',x:-150,y:95,rotate:10}},
    {className:'archive-placeholder p4',label:<>BUILD<br/>SESSIONS</>,cylinder:{left:'58%',top:'66%',x:0,y:0,rotate:5},sphere:{left:'58%',top:'66%',x:-190,y:-105,rotate:-9}},
    {className:'archive-placeholder p5',label:<>OUR<br/>PEOPLE</>,cylinder:{left:'43%',top:'18%',x:0,y:0,rotate:-3},sphere:{left:'43%',top:'18%',x:70,y:155,rotate:11}}
  ];
  return <motion.section className={`archive archive-${view} archive-${tab.toLowerCase().replace(/\s+/g, '-')}`} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} aria-label="Club archive">
    <div className="archive-top"><span>A project by Coding Club — GGSCOERC</span><button onClick={onClose}>Back <X size={15}/></button></div>
    <div className="archive-nav">{Object.keys(details).map(item => <button key={item} onClick={()=>setTab(item)} className={tab===item?'active':''}>{item}</button>)}</div>
    <motion.div className="archive-copy" key={tab} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.35}}><h2>Coding Club</h2><p>The Floating Club Archive</p>{tab !== 'Collection' && <div>{current.text}</div>}</motion.div>
    <div className="archive-media">{items.map((item,index)=><ArchiveItem key={index} item={item} view={view}/>)}</div>
    <div className="archive-switch"><span>Change the<br/>View :</span><button className={view==='sphere'?'active':''} onClick={()=>setView('sphere')}>sphere</button><button className={view==='cylinder'?'active':''} onClick={()=>setView('cylinder')}>cylinder</button></div>
  </motion.section>
}

*/
function App() {
  const [menu, setMenu] = useState(false); const [lightbox, setLightbox] = useState(null); const [sent, setSent] = useState(false); const [showNav, setShowNav] = useState(false);
  const { scrollY } = useScroll(); const heroY = useTransform(scrollY, [0, 700], [0, 120]);
  useEffect(() => scrollY.on('change', y => setShowNav(y > 520)), [scrollY]);
  const nav = ['About', 'Events', 'Gallery', 'Team', 'Join'];
  return <main>
    <motion.nav className={`nav ${showNav ? 'nav-visible' : ''}`} aria-label="Main navigation">
      <a href="#top" className="nav-mark">CC<span>_</span></a><div className="nav-links">{nav.map(x => <a key={x} href={`#${x.toLowerCase()}`}>{x}</a>)}</div>
      <button className="menu-button" onClick={() => setMenu(!menu)} aria-label="Toggle menu">{menu ? <X/> : <Menu/>}</button>
    </motion.nav>
    <AnimatePresence>{menu && <motion.div className="mobile-menu" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>{nav.map((x,i)=><motion.a initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*.06}} onClick={()=>setMenu(false)} href={`#${x.toLowerCase()}`} key={x}>{x}</motion.a>)}</motion.div>}</AnimatePresence>

    <section className="hero" id="top">
      <video className="hero-video" autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
        <source src="/media/coding-club-hero.mp4" type="video/mp4" />
      </video>
      <div className="hero-video-overlay" />
      <motion.div className="hero-grid" style={{ y: heroY }}/><div className="hero-orb"/>
      <div className="hero-meta"><span>GGSCOERC / NASHIK</span><span>EST. 2020</span></div>
      <div className="hero-content"><div className="eyebrow"><i/> STUDENT-RUN. SHIP-FOCUSED.</div>
        <h1 aria-label="Coding Club GGSCOERC"><span><motion.b initial={{opacity:0,y:70}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.12}}>CODING</motion.b></span><span><motion.b initial={{opacity:0,y:70}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.22}}>CLUB<span className="accent">.</span></motion.b></span></h1>
        <motion.div className="hero-bottom" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.65}}><p>Code. Build. Break.<br/>Repeat.</p><a className="round-cta" href="#join">Join <ArrowDownRight size={21}/></a></motion.div>
      </div><div className="scroll-note">SCROLL TO EXPLORE <span>↓</span></div>
    </section>

    <section className="about section" id="about"><Reveal><p className="section-kicker">01 / OUR FREQUENCY</p><h2 className="manifesto">A student-run space where <em>curiosity</em> becomes code,<br className="desktop"/> and code becomes something <em>real.</em></h2></Reveal><div className="stats"> <Count value={180} label="members"/><Count value={24} label="events hosted"/><Count value={36} label="projects built"/><Count value={5} label="years running"/></div></section>

    <section className="events section" id="events"><Reveal><div className="section-heading"><p className="section-kicker">02 / ON THE CALENDAR</p><h2>MAKE TIME<br/>TO MAKE <i>THINGS.</i></h2></div></Reveal><div className="event-list">{events.map((e,i)=><Reveal key={e.title} delay={i*.08}><article className="event"><div className="date"><strong>{e.day}</strong><span>{e.mon}</span></div><div className="event-info"><h3>{e.title}</h3><p>{e.time}</p></div><p className="event-desc">{e.desc}</p><a href="#join" aria-label={`Register for ${e.title}`}><ArrowUpRight/></a></article></Reveal>)}</div></section>

    <section className="gallery section" id="gallery"><Reveal><div className="section-heading small"><p className="section-kicker">03 / THE EVIDENCE</p><h2>BUILT<br/>TOGETHER.</h2><p>Event photos and project moments<br/>will live here.</p></div></Reveal><div className="gallery-grid">{gallery.map(([title, caption, visual], i)=><Reveal key={title} delay={(i%3)*.08}><button className={`gallery-item ${visual}`} onClick={()=>setLightbox({title,caption,visual})}><span className="art-lines"/><div><b>{title}</b><small>{caption}</small></div><ArrowUpRight size={18}/></button></Reveal>)}</div></section>
    <AnimatePresence>{lightbox && <motion.div className="lightbox" onClick={()=>setLightbox(null)} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><button aria-label="Close image"><X/></button><div className={`lightbox-art ${lightbox.visual}`}><span className="art-lines"/><h3>{lightbox.title}</h3><p>{lightbox.caption}</p></div></motion.div>}</AnimatePresence>

    <section className="team section" id="team"><Reveal><div className="section-heading"><p className="section-kicker">04 / THE PEOPLE</p><h2>MEET THE<br/><i>OPERATORS.</i></h2></div></Reveal><div className="team-grid">{team.map(([name,role,focus,photo],i)=><Reveal key={name} delay={(i%3)*.06}><article className="person"><div className={`portrait ${photo}`}><span>{String(i+1).padStart(2,'0')}</span><div className="portrait-shape"/></div><h3>{name}</h3><p>{role}<br/><small>{focus}</small></p></article></Reveal>)}</div></section>

    <section className="achievements section"><Reveal><p className="section-kicker">05 / PROOF OF WORK</p><div className="achievement-grid"><div><span>01</span><h2>Top 10<br/>at Smart India<br/>Hackathon</h2></div><div><span>02</span><h2>12 open-source<br/>contributors<br/>and counting</h2></div><div><span>03</span><h2>Campus app<br/>used by<br/>1,000+ students</h2></div></div></Reveal></section>

    <section className="join section" id="join"><Reveal><div className="join-copy"><p className="section-kicker">06 / YOUR TURN</p><h2>COME BUILD<br/><i>WITH US.</i></h2><p>All years. All branches. Just bring an appetite for making things.</p></div></Reveal><Reveal delay={.13}><form onSubmit={e=>{e.preventDefault();setSent(true)}}>{sent ? <div className="sent">YOU'RE ON THE LIST.<br/><small>We’ll be in touch soon.</small></div> : <><label>Name<input required placeholder="Your full name"/></label><label>Email<input required type="email" placeholder="you@example.com"/></label><label>Year / Branch<input required placeholder="e.g. FY / Computer"/></label><label>Why do you want to join?<textarea required rows="2" placeholder="Keep it real. Keep it short."/></label><button type="submit" className="submit">Send my interest <ArrowUpRight/></button><small className="form-note">Demo form — connect to Google Forms, EmailJS, or your backend.</small></>}</form></Reveal></section>

    <footer><div className="footer-top"><p>GGSCOERC<br/>NASHIK, MH</p><div className="socials"><a href="#top">Instagram <ArrowUpRight size={15}/></a><a href="#top">LinkedIn <ArrowUpRight size={15}/></a><a href="#top">GitHub <ArrowUpRight size={15}/></a><a href="mailto:codingclub@ggscoerc.ac.in">Email <ArrowUpRight size={15}/></a></div></div><div className="footer-word">CODING<br/>CLUB<span>.</span></div><div className="footer-bottom"><span>© 2025 CODING CLUB — GGSCOERC</span><span>MADE WITH INTENT</span></div></footer>
  </main>
}
createRoot(document.getElementById('root')).render(<App/>);
