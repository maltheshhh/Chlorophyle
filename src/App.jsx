import {useEffect,useState} from 'react'
import {flushSync} from 'react-dom'
import {motion,AnimatePresence,MotionConfig} from 'framer-motion'
import D from './data.json'
import logo from './logo.png'
import {Reveal,Words,Tilt,Magnetic,Progress,Glow,Wind,ease} from './fx.jsx'

const IG='https://www.instagram.com/chlorophyle.in'
const mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
// Phones open the mail app. Desktops open a Gmail draft in a new tab.
const url=(s,b)=>mobile?`mailto:${D.MAIL}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(b.replace(/\n/g,'\r\n'))}`
  :`https://mail.google.com/mail/?view=cm&fs=1&to=${D.MAIL}&su=${encodeURIComponent(s)}&body=${encodeURIComponent(b)}`
const Mail=({s,b,children,...p})=><a href={url(s,b)} {...(mobile?{}:{target:'_blank',rel:'noopener'})} {...p}>{children}</a>
const START=['Project enquiry: Chlorophyle',"Hi Chlorophyle,\n\nI'd like to start a project.\n\nMy name:\nBusiness:\nWhat I need:\nBudget:\nTimeline:\n"]
const pack=p=>[`Package enquiry: ${p.name} (${p.price})`,`Hi Chlorophyle,\n\nI'd like to go ahead with this package.\n\nPackage: ${p.name}\nPrice: ${p.price}\nTimeline: ${p.time}\nIncludes:\n${p.items.map(i=>'- '+i).join('\n')}\n\nMy name:\nBusiness name:\nPhone:\nWhat I need:\nPreferred start date:\n\nThank you.`]
const Start=({ghost})=><Magnetic><Mail s={START[0]} b={START[1]} className="btn shine">Start a project</Mail></Magnetic>

const NAV=[['work','Work'],['services','Services & Pricing'],['about','About'],['contact','Contact']]
const go=(page,id)=>{location.hash='/'+page+(id?'/'+id:'')}
const read=()=>{const [, page='',id]=location.hash.split('/');return {page:NAV.some(n=>n[0]===page)?page:'home',id}}

const Section=({id,eye,title,lead,children})=><section id={id}>
  <Reveal><p className="eyebrow">{eye}</p><h2>{title}</h2>{lead&&<p className="lead">{lead}</p>}</Reveal>{children}</section>
const Cards=({data,cls=''})=><div className={'grid '+cls}>{data.map(([t,d],i)=><Tilt key={t} delay={i%3*.1}><span className="num">{String(i+1).padStart(2,'0')}</span><h3>{t}</h3><p>{d}</p></Tilt>)}</div>

const WORKS=[
  {name:'Prajna AI',kind:'Datathon prototype',desc:'Crime intelligence platform built for KSP Datathon 2026.',url:'https://prajna-ai-psi.vercel.app/',logo:'https://commons.wikimedia.org/wiki/Special:FilePath/Seal_of_Karnataka.svg'},
  {name:'QuickSanjeevani',kind:'Startup, coming soon',desc:'WhatsApp-first medicine discovery and delivery. Launching in Yelahanka New Town.',url:'https://quicksanjeevani.pages.dev/'}]
const Work=()=><Section id="work" eye="Selected work" title="Things we have built." lead="A crime intelligence prototype and a medicine delivery startup.">
  <div className="grid work">{WORKS.map((w,i)=><Tilt key={w.name} href={w.url} delay={i*.15}>
    <div className="logo"><span className="mono">{w.name[0]}</span>{w.logo&&<img src={w.logo} alt="Karnataka state emblem" onError={e=>e.target.remove()}/>}</div>
    <span className="tag">{w.kind}</span><h3>{w.name}</h3><p>{w.desc}</p><span className="go">Visit live <i>↗</i></span></Tilt>)}</div>
  <p className="note">Prajna AI is a datathon prototype, not an official Government of Karnataka or Karnataka State Police product.</p></Section>

const Services=()=><Section id="services" eye="What we do" title="Design, build, launch. One studio." lead="Strategy, design and code under one roof, with no hand-offs."><Cards data={D.SERV}/></Section>
const Process=()=><Section id="process" eye="Process" title="A short, visible process." lead="You know what is happening, what comes next and what it costs. Most projects finish within three weeks."><Cards data={D.PROC} cls="four"/></Section>
const Included=()=><Section id="included" eye="Included in every build" title="The basics are never an upsell." lead="Every package has these, at no extra charge."><Cards data={D.INC}/></Section>

function Pricing(){
  const [tab,setTab]=useState('WEB')
  return <Section id="pricing" eye="Pricing" title="Two tracks. No surprises." lead="Fixed packages with published ranges. Pick the track that fits; a logo can come later.">
    <div className="tabs">{[['WEB','Website & SEO'],['BRAND','Brand + Website']].map(([k,l])=><button key={k} className={tab===k?'on':''} onClick={()=>setTab(k)}>
      {tab===k&&<motion.i layoutId="pill" transition={{type:'spring',stiffness:350,damping:30}}/>}<span>{l}</span></button>)}</div>
    <AnimatePresence mode="wait"><motion.div key={tab} initial="a" animate="b" exit="c" variants={{b:{transition:{staggerChildren:.1}},c:{opacity:0,x:-60,transition:{duration:.2}}}}>
      {D[tab].map(p=><motion.article key={p.name} className={'plan'+(p.tag==='Most popular'?' hot':'')} variants={{a:{opacity:0,x:80},b:{opacity:1,x:0,transition:{duration:.6,ease}}}} whileHover={{scale:1.015}}>
        <div><span className="tag">{p.tag}</span><h3>{p.name}</h3><p>{p.desc}</p></div><ul>{p.items.map(i=><li key={i}>{i}</li>)}</ul>
        <div className="buy"><strong>{p.price}</strong><small>{p.time}</small><Magnetic><Mail s={pack(p)[0]} b={pack(p)[1]} className="btn shine">Choose this plan</Mail></Magnetic></div></motion.article>)}
    </motion.div></AnimatePresence>
    <Reveal className="offer"><p><b>Founding offer:</b> the first 3 Complete builds are ₹69,000 (from ₹85,000), in exchange for a testimonial and permission to publish a case study.</p>
      <Mail className="btn shine" s={pack({...D.BRAND[1],name:'Founding offer: Brand + Website Complete',price:'₹69,000'})[0]} b={pack({...D.BRAND[1],name:'Founding offer: Brand + Website Complete',price:'₹69,000'})[1]}>Claim the offer</Mail></Reveal></Section>
}

const Addons=()=><Section id="addons" eye="Add-ons" title="Add what you need."><div className="ledger">{D.ADD.map(([n,p],i)=><Reveal key={n} delay={i*.05}>
  <Mail s={'Add-on enquiry: '+n} b={`Hi Chlorophyle,\n\nI am interested in this add-on.\n\nAdd-on: ${n}\nPrice: ${p}\n\nMy name:\nDetails:\n`}><span>{n}</span><b>{p}</b></Mail></Reveal>)}</div></Section>
const Terms=()=><Section id="terms" eye="Terms" title="The fine print, in plain words."><ol>{D.TERMS.map((t,i)=><Reveal as="li" key={t} delay={i*.05}>{t}</Reveal>)}</ol></Section>

function Faq(){
  const [open,setOpen]=useState(null)
  return <Section id="faq" eye="FAQ" title="Fair questions.">
    <p className="lead">Not listed? Ask us directly. <Mail s="Question about a project" b={"Hi Chlorophyle,\n\nI have a question:\n\n"}>Email your question →</Mail></p>
    {D.FAQ.map(([q,a],i)=><Reveal key={q} delay={i*.04} className="faq"><button aria-expanded={open===i} onClick={()=>setOpen(open===i?null:i)}>{q}<motion.span animate={{rotate:open===i?45:0}}>+</motion.span></button>
      <AnimatePresence initial={false}>{open===i&&<motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.4,ease}}><p>{a}</p></motion.div>}</AnimatePresence></Reveal>)}</Section>
}

const Studio=({more})=><Section id="studio" eye="The studio" title="One studio. Direct accountability." lead="Chlorophyle is for businesses that want careful work without agency layers. You talk to the people doing the work, from the first call to launch day.">
  <div className="stats">{[['Fixed','prices'],['2–3','week builds'],['1','partner, end to end']].map(([b,s],i)=><Reveal key={s} delay={i*.15}><b>{b}</b>{s}</Reveal>)}</div>
  {more&&<a className="more" href="#/about">More about Chlorophyle →</a>}</Section>

const Cta=()=><Reveal as="section" className="cta"><h2>Have a project in mind?</h2><p>Tell us what you are building. We reply with a next step, a timeline and a fixed price, usually within one business day.</p><Start/>
  <p className="small"><Mail s={START[0]} b={START[1]}>{D.MAIL}</Mail> · <a href={IG} target="_blank" rel="noopener">Instagram</a><br/>Mon–Sat, IST</p></Reveal>

const Marquee=()=><div className="marquee" aria-hidden="true"><div>{[0,1].flatMap(n=>['Website development','UI/UX design','Landing pages','Local SEO','Web apps','Branding','APIs & backend'].map(s=><span key={n+s}>{s} ≋</span>))}</div></div>

const Home=()=><>
  <div className="herowrap"><Wind/><section className="hero"><div>
    <motion.p className="eyebrow" initial={{opacity:0,letterSpacing:'.6em'}} animate={{opacity:1,letterSpacing:'.18em'}} transition={{duration:1.2}}>Chlorophyle · Design &amp; Development · Bengaluru</motion.p>
    <h1><Words text="Websites that" delay={.3}/><br/><Words text="bring business." delay={.55} className="grad"/></h1>
    <Reveal delay={.7}><p className="lead">A Bengaluru design and development studio with one accountable partner from first call to launch.</p><Start/> <button className="btn ghost" onClick={()=>document.getElementById('work').scrollIntoView({behavior:'smooth'})}>See selected work</button>
    <p className="facts"><span>Fixed prices</span><span>2–3 week builds</span><span>Working across India</span></p></Reveal></div>
    <motion.div initial={{opacity:0,scale:.4,rotate:-30}} animate={{opacity:1,scale:1,rotate:0}} transition={{type:'spring',duration:1.6,delay:.2}}><img src={logo} alt="" className="wind"/></motion.div></section></div>
  <Marquee/><Work/><Services/><Process/><Pricing/><Included/><Studio more/><Faq/><Cta/></>

function Contact(){
  const submit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target))
    const u=url('Project enquiry: '+d.package,`Hi Chlorophyle,\n\nName: ${d.name}\nBusiness: ${d.business}\nPhone: ${d.phone}\nPackage: ${d.package}\n\n${d.details}`)
    mobile?location.href=u:window.open(u,'_blank')}
  return <><Section id="contact" eye="Contact" title="Start a project." lead="Fill this in and your email opens with everything written.">
    <p className="lead">Or write to <Mail s={START[0]} b={START[1]}>{D.MAIL}</Mail>, or find us on <a href={IG} target="_blank" rel="noopener">Instagram</a>.</p>
    <Reveal as="form" onSubmit={submit}><label>Name<input name="name" required/></label><label>Business<input name="business"/></label><label>Phone<input name="phone" type="tel"/></label>
      <label>Package<select name="package"><option>Not sure yet</option>{[...D.WEB,...D.BRAND].map(p=><option key={p.name}>{p.name} ({p.price})</option>)}</select></label>
      <label className="wide">What are you building?<textarea name="details" rows="5" required/></label><button className="btn shine">Open email draft</button></Reveal></Section><Faq/></>
}

const PAGES={home:<Home/>,work:<><Work/><Cta/></>,services:<><Services/><Pricing/><Addons/><Included/><Terms/><Faq/><Cta/></>,about:<><Studio/><Process/><Included/><Cta/></>,contact:<Contact/>}

export default function App(){
  const [route,setRoute]=useState(read),[menu,setMenu]=useState(false),[intro,setIntro]=useState(true)
  useEffect(()=>{const f=()=>{setRoute(read());setMenu(false)};addEventListener('hashchange',f);const t=setTimeout(()=>setIntro(false),1300);return()=>{removeEventListener('hashchange',f);clearTimeout(t)}},[])
  const scroll=()=>{const el=route.id&&document.getElementById(route.id);el?el.scrollIntoView():window.scrollTo({top:0,behavior:'instant'})}
  useEffect(()=>{if(route.id)scroll()},[route.id])
  const theme=e=>{const r=document.documentElement,t=r.dataset.theme==='dark'?'light':'dark'
    const set=()=>{r.dataset.theme=t;try{localStorage.setItem('theme',t)}catch{}}
    if(!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches)return set()
    r.style.setProperty('--tx',e.clientX+'px');r.style.setProperty('--ty',e.clientY+'px');document.startViewTransition(()=>flushSync(set))}
  const Brand=()=><a className="brand" href="#/"><motion.img src={logo} alt="" whileHover={{rotate:360}} transition={{duration:.8}}/>Chlorophyle</a>
  return <MotionConfig reducedMotion="user">
    <AnimatePresence>{intro&&<motion.div className="intro" exit={{clipPath:'circle(0% at 50% 50%)'}} initial={{clipPath:'circle(150% at 50% 50%)'}} transition={{duration:.8,ease}}>
      <motion.img src={logo} alt="" initial={{clipPath:'inset(0 100% 0 0)'}} animate={{clipPath:'inset(0 0% 0 0)'}} transition={{duration:1,ease}}/></motion.div>}</AnimatePresence>
    <Progress/><Glow/>
    <header><Brand/><nav className={menu?'open':''}>{NAV.map(([k,v])=><a key={k} href={'#/'+k} className={route.page===k?'on':''}>{v}{route.page===k&&<motion.i layoutId="line"/>}</a>)}</nav>
      <button id="theme" onClick={theme} aria-label="Toggle dark and light theme">◐</button><span className="head"><Start/></span><button id="menu" aria-label="Menu" onClick={()=>setMenu(!menu)}>☰</button></header>
    <AnimatePresence mode="wait" onExitComplete={scroll}><motion.main key={route.page}>
      <motion.div className="wipe" initial={{scaleY:1,originY:0}} animate={{scaleY:0,originY:0}} exit={{scaleY:1,originY:1}} transition={{duration:.5,ease}}/>
      {PAGES[route.page]}</motion.main></AnimatePresence>
    <footer><div><Brand/><p>Design and development studio in Bengaluru. Websites, landing pages, local SEO and brand kits at fixed prices.</p><p><span className="pulse"/>Available for new projects</p></div>
      <div><h4>Explore</h4>{NAV.map(([k,v])=><a key={k} href={'#/'+k}>{v}</a>)}</div>
      <div><h4>Services</h4>{[['pricing','Website & SEO'],['pricing','Brand + Website'],['addons','Add-ons'],['terms','Terms']].map(([i,l])=><a key={l} href={'#/services/'+i} onClick={()=>go('services',i)}>{l}</a>)}</div>
      <div><h4>Contact</h4><Mail s={START[0]} b={START[1]}>{D.MAIL}</Mail><a href={IG} target="_blank" rel="noopener">Instagram</a><a href="#/contact">Start a project</a></div>
      <p className="copy">© 2026 Chlorophyle · Bengaluru, India <a href={location.hash||'#/'} onClick={e=>{e.preventDefault();scrollTo({top:0,behavior:'smooth'})}}>Back to top ↑</a></p></footer>
  </MotionConfig>
}
