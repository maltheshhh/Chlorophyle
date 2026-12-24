import {useEffect,useRef} from 'react'
import {motion,useMotionValue,useSpring,useScroll,useReducedMotion} from 'framer-motion'

export const ease=[.22,1,.36,1]
export const Reveal=({children,delay=0,as='div',...p})=>{const M=motion[as];return <M initial={{opacity:0,y:48,filter:'blur(8px)'}} whileInView={{opacity:1,y:0,filter:'blur(0px)'}} viewport={{once:true,amount:.15}} transition={{duration:.8,delay,ease}} {...p}>{children}</M>}

export const Words=({text,delay=0,className})=><span className={className}>{text.split(' ').map((w,i)=>
  <span className="mask" key={i}><motion.span initial={{y:'110%',rotate:6}} animate={{y:0,rotate:0}} transition={{duration:.9,delay:delay+i*.09,ease}}>{w}&nbsp;</motion.span></span>)}</span>

// card that tilts in 3D and lights up under the pointer
export function Tilt({children,className='',delay=0,href}){
  const rx=useSpring(0,{stiffness:200,damping:18}),ry=useSpring(0,{stiffness:200,damping:18}),M=href?motion.a:motion.div
  const move=e=>{if(e.pointerType!=='mouse')return;const el=e.currentTarget,r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
    rx.set((.5-y)*10);ry.set((x-.5)*10);el.style.setProperty('--x',x*100+'%');el.style.setProperty('--y',y*100+'%')}
  return <Reveal delay={delay} className="cell"><M className={'card spot '+className} style={{rotateX:rx,rotateY:ry,transformPerspective:900}} onPointerMove={move} onPointerLeave={()=>{rx.set(0);ry.set(0)}} {...(href?{href,target:'_blank',rel:'noopener'}:{})}>{children}</M></Reveal>
}

export function Magnetic({children}){
  const x=useSpring(0,{stiffness:250,damping:15}),y=useSpring(0,{stiffness:250,damping:15})
  return <motion.span className="magnet" style={{x,y}} whileTap={{scale:.94}} onPointerMove={e=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();x.set((e.clientX-r.left-r.width/2)*.25);y.set((e.clientY-r.top-r.height/2)*.35)}} onPointerLeave={()=>{x.set(0);y.set(0)}}>{children}</motion.span>
}

export function Progress(){const {scrollYProgress}=useScroll();return <motion.div className="progress" style={{scaleX:scrollYProgress}}/>}

export function Glow(){
  const x=useMotionValue(-600),y=useMotionValue(-600),sx=useSpring(x,{damping:30}),sy=useSpring(y,{damping:30})
  useEffect(()=>{const f=e=>{x.set(e.clientX-250);y.set(e.clientY-250)};addEventListener('pointermove',f);return()=>removeEventListener('pointermove',f)},[])
  return <motion.div className="glow" style={{x:sx,y:sy}}/>
}

// flowing wind lines behind the hero
export function Wind(){
  const ref=useRef(),still=useReducedMotion()
  useEffect(()=>{const c=ref.current,g=c.getContext('2d');let id,t=0
    const draw=()=>{const w=c.width=c.offsetWidth,h=c.height=c.offsetHeight
      for(let i=0;i<14;i++){g.beginPath();for(let x=0;x<=w+20;x+=20){const y=h*(.1+i*.062)+Math.sin(x/190+t+i*.5)*38+Math.sin(x/70-t*1.4+i)*9;x?g.lineTo(x,y):g.moveTo(x,y)}
        g.strokeStyle=`rgba(0,200,225,${.06+(i%4)*.045})`;g.lineWidth=1.4;g.stroke()}
      t+=.012;if(!still)id=requestAnimationFrame(draw)}
    draw();return()=>cancelAnimationFrame(id)},[still])
  return <canvas ref={ref} className="windbg" aria-hidden="true"/>
}
