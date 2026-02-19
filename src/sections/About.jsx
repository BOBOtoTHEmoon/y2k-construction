import { Home, Building2, Wrench, PenTool } from 'lucide-react'

const checks = [
  'Expert craftsmanship & cost accuracy',
  'On-time & on-budget delivery',
  'Client-centred approach',
  'Proven track record (UNILAG, LASIAMA)',
  'NIQS-standard documentation',
]

const services = [
  { 
    icon: <Home size={24} strokeWidth={1.5} color="var(--navy)" />, 
    title: 'Residential\nconstruction', 
    desc: 'We create accurate cost plans for residential developments that fit your budget and timeline.' 
  },
  { 
    icon: <Building2 size={24} strokeWidth={1.5} color="var(--navy)" />, 
    title: 'Commercial\nconstruction', 
    desc: 'Our team brings expertise to commercial projects, ensuring functional cost estimates.' 
  },
  { 
    icon: <Wrench size={24} strokeWidth={1.5} color="var(--navy)" />, 
    title: 'Renovation &\nRemodelling', 
    desc: 'Breathe new life into existing spaces with our expert renovation cost planning.' 
  },
  { 
    icon: <PenTool size={24} strokeWidth={1.5} color="var(--navy)" />, 
    title: 'Custom design\n& build', 
    desc: 'Work with us to design and cost custom structures tailored specifically to your needs.' 
  },
]

export default function About() {
  return (
    <section id="about" style={{background:'var(--white)'}}>
      {/* Top: image left + text right */}
      <div className="about-grid" style={{
        maxWidth:1200, margin:'0 auto', padding:'100px 40px',
        display:'grid', gridTemplateColumns:'1fr 1fr', gap:60, alignItems:'center'
      }}>
        {/* Left — photo with year overlay */}
        <div className="animate-fadeup" style={{position:'relative', animationDelay:'0s'}}>
          <div style={{
            height:420, borderRadius:0,
            background:'linear-gradient(160deg, var(--navy) 0%, var(--mid) 100%)',
            display:'flex', alignItems:'center', justifyContent:'center',
            overflow:'hidden', position:'relative'
          }}>
          <img 
            src="images/image copy.png" 
            alt="Y2K Team" 
            style={{width:'100%', height:'120%', objectFit:'cover', objectPosition:'center'}} 
          />
            {/* Year overlay — big like in reference */}
            <div style={{
              position:'absolute', bottom:0, left:0, right:0,
              fontFamily:'var(--font-h)', fontSize:80, fontWeight:800,
              color:'rgba(255, 255, 255, 0.43)', lineHeight:1, padding:'0 20px 1px',
              userSelect:'none'
            }}>2025</div>
          </div>

          {/* Gold accent line left */}
          <div style={{position:'absolute', top:0, left:-4, width:4, height:'60%', background:'var(--gold)'}}/>
        </div>

        {/* Right — content */}
        <div className="animate-fadeup" style={{animationDelay:'0.15s'}}>
          <h2 style={{
            fontFamily:'var(--font-h)', fontSize:'clamp(28px,3vw,42px)',
            fontWeight:800, lineHeight:1.1, color:'var(--navy)',
            letterSpacing:'-0.02em', marginBottom:16
          }}>
            Built on trust, driven<br />by excellence
          </h2>

          <p style={{fontSize:15, lineHeight:1.75, color:'#666', marginBottom:28, maxWidth:420}}>
            Our team comprises highly skilled professionals who deliver 
            top-tier cost planning on every project. We pride ourselves on 
            completing projects within the agreed timeline and budget.
          </p>

          <ul style={{listStyle:'none', display:'flex', flexDirection:'column', gap:10, marginBottom:32}}>
            {checks.map((c, i) => (
              <li key={c} className="animate-fadeup" style={{
                display:'flex', alignItems:'center', gap:10, fontSize:14, color:'#444',
                animationDelay:`${0.2 + i * 0.06}s`
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                {c}
              </li>
            ))}
          </ul>

          <a href="#contact" style={{
            display:'inline-flex', alignItems:'center', gap:8,
            background:'var(--navy)', color:'white',
            padding:'12px 24px', borderRadius:4,
            fontFamily:'var(--font-h)', fontSize:14, fontWeight:700,
            transition:'background var(--ease)'
          }}
          onMouseEnter={e=>e.currentTarget.style.background='var(--gold)'}
          onMouseLeave={e=>e.currentTarget.style.background='var(--navy)'}
          >
            Know more about us <span style={{fontSize:12}}></span>
          </a>
        </div>
      </div>

      {/* Bottom: 4 service cards in grid */}
      <div id="services" className="services-grid" style={{
        borderTop:'1px solid var(--border)',
        display:'grid', gridTemplateColumns:'repeat(4,1fr)'
      }}>
        {services.map((s, i) => (
          <div key={s.title} className="animate-fadeup" style={{
            padding:'40px 32px',
            borderRight: i < 3 ? '1px solid var(--border)' : 'none',
            transition:'background var(--ease)', cursor:'default',
            animationDelay:`${i * 0.1}s`
          }}
          onMouseEnter={e=>e.currentTarget.style.background='var(--offwhite)'}
          onMouseLeave={e=>e.currentTarget.style.background='transparent'}
          >
            {/* Line icon */}
            <div style={{
              width:48, height:48,
              border:'1.5px solid var(--gold)', borderRadius:8,
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:20, marginBottom:24
            }}>
              {s.icon}
            </div>
            <h3 style={{
              fontFamily:'var(--font-h)', fontSize:15, fontWeight:700,
              color:'var(--navy)', marginBottom:10, whiteSpace:'pre-line', lineHeight:1.3
            }}>{s.title}</h3>
            <p style={{fontSize:13, lineHeight:1.65, color:'#888'}}>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}