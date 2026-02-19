export default function Hero() {
  return (
    <section id="home" style={{
      minHeight:'100vh', background:'var(--white)',
      display:'flex', flexDirection:'column',
      paddingTop:68, overflow:'hidden', position:'relative'
    }}>
      <div style={{
        display:'grid', gridTemplateColumns:'1fr 1fr',
        flex:1, maxHeight:'calc(100vh - 68px)'
      }}>

        {/* LEFT — content */}
        <div style={{
          padding:'80px 60px 60px 80px',
          display:'flex', flexDirection:'column', justifyContent:'space-between'
        }}>
          <div>
            <h1 style={{
              fontFamily:'var(--font-h)', fontSize:'clamp(40px,5vw,72px)',
              fontWeight:800, lineHeight:1.05, letterSpacing:'-0.02em',
              color:'var(--navy)', marginBottom:0
            }}>
              Precise<br />
              <span style={{color:'var(--gold)'}}>Cost Planning.</span>
            </h1>

           <p style={{
  marginTop:24, fontSize:15, lineHeight:1.7, color:'#666',
  maxWidth:380
}}>
  We combine rigorous quantity surveying methodology, CBN-indexed
  inflation data, and expert craftsmanship to deliver cost estimates
  that are accurate, transparent, and built for Lagos.
</p>

{/* Tagline */}
<div style={{
  marginTop:20, display:'inline-flex', alignItems:'center', flexWrap:'wrap', gap:0,
  fontFamily:'var(--font-h)', fontSize:17, fontWeight:800,
  letterSpacing:'0.04em', textTransform:'uppercase', maxWidth:380
}}>
  <span style={{color:'var(--navy)'}}>"Building Lagos,&nbsp;</span>
  <span style={{
    color:'var(--gold)',
    borderBottom:'2px solid var(--gold)', paddingBottom:1
  }}>One Estimate at a Time."</span>
</div>
            <div style={{marginTop:36, display:'flex', alignItems:'center', gap:16}}>
              <a href="#projects" style={{
                display:'inline-flex', alignItems:'center', gap:8,
                background:'var(--navy)', color:'white',
                padding:'12px 24px', borderRadius:4,
                fontFamily:'var(--font-h)', fontSize:14, fontWeight:700,
                transition:'background var(--ease)'
              }}
              onMouseEnter={e=>e.currentTarget.style.background='var(--gold)'}
              onMouseLeave={e=>e.currentTarget.style.background='var(--navy)'}
              >
                Explore our Projects <span style={{fontSize:12}}></span>
              </a>
              <a href="#contact" style={{
                display:'inline-flex', alignItems:'center', gap:8,
                background:'var(--navy)', color:'white',
                padding:'12px 24px', borderRadius:4,
                fontFamily:'var(--font-h)', fontSize:14, fontWeight:700,
                transition:'background var(--ease)'
              }}
              onMouseEnter={e=>e.currentTarget.style.background='var(--gold)'}
              onMouseLeave={e=>e.currentTarget.style.background='var(--gold)'}
              >
                Get a free quote
              </a>
            </div>
          </div>

          {/* Stats at bottom */}
          <div style={{display:'flex', gap:40, paddingTop:40, borderTop:'1px solid var(--border)'}}>
            {[
              ['₦1.5B+','Projects estimated'],
              ['98%','On-budget delivery'],
              ['NIQS','Standard compliant'],
            ].map(([n,l]) => (
              <div key={l}>
                <div style={{
                  fontFamily:'var(--font-h)', fontSize:28, fontWeight:800,
                  color:'var(--navy)', lineHeight:1
                }}>
                  {n.includes('%') ? (
                    <>{n.replace('%','')}<span style={{color:'var(--gold)'}}>%</span></>
                  ) : n}
                </div>
                <div style={{fontSize:12, color:'#999', marginTop:4}}>{l}</div>
              </div>
            ))}
          </div>
        </div>

{/* RIGHT — building photo clipped at diagonal */}
<div style={{position:'relative', overflow:'hidden'}}>
  <div style={{
    position:'absolute', inset:0,
    clipPath:'polygon(12% 0%, 100% 0%, 100% 100%, 0% 100%)',
  }}>
    {/* Hero image */}
    <img 
      src="images/image.png" 
      alt="Y2K Construction" 
      style={{
        width:'100%', height:'100%', 
        objectFit:'contain', objectPosition:'center'
      }} 
    />
  </div>

          {/* Floating project card — like the reference */}
          <div style={{
            position:'absolute', bottom:40, left:20,
            background:'white', borderRadius:8, padding:'16px 20px',
            boxShadow:'0 20px 60px rgba(0,0,0,0.15)',
            width:240, zIndex:2
          }}>
            <div style={{fontSize:10, fontWeight:700, letterSpacing:'0.1em', color:'var(--gold)', textTransform:'uppercase', marginBottom:8}}>Latest Estimate</div>
            <div style={{fontFamily:'var(--font-h)', fontSize:14, fontWeight:700, color:'var(--navy)', marginBottom:4}}>NAQSS Development</div>
            <div style={{fontSize:11, color:'#999', marginBottom:12}}>Lekki Phase 1 · Feb 2026</div>
            <div style={{display:'flex', justifyContent:'space-between', padding:'10px 0', borderTop:'1px solid #f0f0f0'}}>
              <span style={{fontSize:12, color:'#666'}}>Budget</span>
              <span style={{fontSize:12, fontWeight:700, color:'var(--navy)'}}>₦1.499B</span>
            </div>
            <a href="#projects" style={{
              display:'flex', alignItems:'center', justifyContent:'center',
              background:'var(--navy)', color:'white', marginTop:8,
              padding:'8px', borderRadius:4, fontSize:12, fontWeight:600,
              gap:4
            }}>View details</a>
          </div>
        </div>
      </div>
    </section>
  )
}
