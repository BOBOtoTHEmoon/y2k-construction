import { useState } from 'react'

const projects = [
  {
    name: 'Babaginda Residence',
    sub: 'Residential Development',
    location: 'Lekki-Epe Expressway, Lagos',
    value: '₦525,206,045',
    year: '2022',
  },
  {
    name: 'NAQSS Development',
    sub: 'Residential Development',
    location: 'Lekki Phase 1, Lagos',
    value: '₦1,499,496,858',
    year: '2026',
  },
]

const team = [
  { name: 'Idowu O. Idris', role: 'Lead QS / Founder', init: 'II' },
  { name: 'QS A. Soyebi', role: 'Senior Quantity Surveyor', init: 'RA' },
  { name: 'Project Manager', role: 'Project Manager', init: 'PM' },
  { name: 'Cost Analyst', role: 'Cost Analyst', init: 'CA' },
]

const logos = ['NIQS', 'UNILAG', 'LASIAMA', 'NIA', 'CORBON', 'COREN','NIOB', 'NIA', 'CORBON', 'COREN', ]

export default function Projects() {
  const [active, setActive] = useState(0)
  const proj = projects[active]

  return (
    <section id="projects">
      {/* FEATURED PROJECTS — dark split layout */}
      <div style={{
        display:'grid', gridTemplateColumns:'360px 1fr',
        minHeight:500, background:'var(--navy)'
      }}>
        {/* Left dark panel */}
        <div style={{
          padding:'60px 48px',
          display:'flex', flexDirection:'column', justifyContent:'space-between',
          background:'var(--navy)'
        }}>
          <div>
            <p style={{fontSize:11, fontWeight:600, letterSpacing:'0.12em', color:'var(--gold)', textTransform:'uppercase', marginBottom:16}}>
              Featured Projects
            </p>
            <h2 style={{
              fontFamily:'var(--font-h)', fontSize:28, fontWeight:800,
              color:'white', lineHeight:1.2, marginBottom:16
            }}>
              Precision estimates,<br />proven results.
            </h2>
            <p style={{fontSize:14, lineHeight:1.7, color:'rgba(255,255,255,0.5)', marginBottom:32}}>
              From residential to commercial, our projects showcase our ability 
              to deliver outstanding cost plans that meet and exceed client expectations.
            </p>

            <a href="#contact" style={{
              display:'inline-flex', alignItems:'center', gap:8,
              background:'var(--gold)', color:'var(--gdark)',
              padding:'10px 20px', borderRadius:4,
              fontFamily:'var(--font-h)', fontSize:13, fontWeight:700,
              marginBottom:48
            }}>
              View all projects <span></span>
            </a>
          </div>

          {/* Project count + nav */}
          <div>
            <div style={{marginBottom:16}}>
              <span style={{fontFamily:'var(--font-h)', fontSize:36, fontWeight:800, color:'white'}}>{projects.length * 3}+</span>
              <div style={{fontSize:12, color:'rgba(255,255,255,0.4)', marginTop:4}}>Projects completed</div>
            </div>
            <div style={{display:'flex', gap:12}}>
              <button onClick={() => setActive(a => (a-1+projects.length)%projects.length)}
                style={{background:'none', border:'1px solid rgba(255,255,255,0.2)', color:'white', width:36, height:36, borderRadius:'50%', cursor:'pointer', fontSize:16, display:'flex', alignItems:'center', justifyContent:'center'}}>←</button>
              <button onClick={() => setActive(a => (a+1)%projects.length)}
                style={{background:'none', border:'1px solid rgba(255,255,255,0.2)', color:'white', width:36, height:36, borderRadius:'50%', cursor:'pointer', fontSize:16, display:'flex', alignItems:'center', justifyContent:'center'}}>→</button>
            </div>
          </div>
        </div>

        {/* Right: photo area */}
        <div style={{position:'relative', overflow:'hidden'}}>
          {/* Aerial photo placeholder */}
          <div style={{
            width:'100%', height:'100%', minHeight:500,
            background:'linear-gradient(160deg,#2a4a6a,#0d2137)',
            display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column',
            gap:12, color:'rgba(255,255,255,0.2)', fontSize:13
          }}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1">
              <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
            <span>Add aerial project photo here</span>
          </div>

          {/* Floating info card */}
          <div style={{
            position:'absolute', bottom:32, right:32,
            background:'white', borderRadius:8, padding:'16px 20px',
            boxShadow:'0 20px 60px rgba(0,0,0,0.3)', minWidth:260
          }}>
            <div style={{fontFamily:'var(--font-h)', fontSize:15, fontWeight:700, color:'var(--navy)', marginBottom:8}}>
              {proj.name}
            </div>
            <div style={{fontSize:12, color:'#666', marginBottom:12}}>
              {proj.sub}
            </div>
            <div style={{display:'flex', flexDirection:'column', gap:4, fontSize:12}}>
              <div>• <span style={{color:'#999'}}>Location:</span> {proj.location}</div>
              <div>• <span style={{color:'#999'}}>Contract Value:</span> <strong>{proj.value}</strong></div>
            </div>
            <a href="#contact" style={{
              marginTop:12, display:'flex', alignItems:'center', justifyContent:'flex-end'
            }}>
              <div style={{
                width:28, height:28, background:'var(--navy)', borderRadius:4,
                display:'flex', alignItems:'center', justifyContent:'center',
                color:'white', fontSize:14
              }}>↗</div>
            </a>
          </div>
        </div>
      </div>

      {/* TEAM SECTION */}
      <div style={{background:'var(--white)', padding:'100px 40px'}}>
        <div style={{maxWidth:1200, margin:'0 auto'}}>
          <h2 style={{
            fontFamily:'var(--font-h)', fontSize:'clamp(28px,3vw,40px)',
            fontWeight:800, textAlign:'center', marginBottom:60, color:'var(--navy)'
          }}>Meet our expert team</h2>

          <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:32}}>
            {team.map(t => (
              <div key={t.name} style={{textAlign:'center'}}>
                {/* B&W photo placeholder */}
                <div style={{
                  width:'100%', aspectRatio:'3/4', borderRadius:4,
                  background:'#e0e0e0', marginBottom:14,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:32, fontFamily:'var(--font-h)', fontWeight:800,
                  color:'#bbb', position:'relative', overflow:'hidden'
                }}>
                  <div style={{
                    width:80, height:80, borderRadius:'50%',
                    background:'#ccc', display:'flex', alignItems:'center', justifyContent:'center',
                    fontSize:20, fontWeight:800, color:'white', fontFamily:'var(--font-h)'
                  }}>{t.init}</div>
                  <div style={{
                    position:'absolute', bottom:0, left:0, right:0, height:3,
                    background:'var(--gold)'
                  }}/>
                </div>
                <div style={{fontFamily:'var(--font-h)', fontWeight:700, fontSize:15, color:'var(--navy)'}}>{t.name}</div>
                <div style={{fontSize:12, color:'#999', marginTop:3}}>{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CLIENT / PARTNER LOGO STRIP */}
      <div style={{
        borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)',
        overflow:'hidden', padding:'20px 0', background:'var(--white)'
      }}>
        <div style={{
          display:'flex', gap:64, alignItems:'center',
          animation:'logoScroll 20s linear infinite',
          width:'max-content'
        }}>
          {[...logos, ...logos].map((l, i) => (
            <span key={i} style={{
              fontFamily:'var(--font-h)', fontSize:15, fontWeight:700,
              color:'#bbb', whiteSpace:'nowrap', letterSpacing:'0.05em'
            }}>{l}</span>
          ))}
        </div>
        <style>{`
          @keyframes logoScroll {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>
      </div>
    </section>
  )
}
