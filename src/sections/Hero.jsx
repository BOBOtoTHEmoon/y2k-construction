export default function Hero({ setModalOpen }) {
  return (
    <section id="home" style={{
      minHeight:'100vh', background:'var(--white)',
      display:'flex', flexDirection:'column',
      paddingTop:68, overflow:'hidden', position:'relative'
    }}>
      <div className="hero-grid" style={{
        display:'grid', gridTemplateColumns:'1fr 1fr',
        flex:1, minHeight:'calc(100vh - 68px)'
      }}>

        {/* LEFT — content */}
        <div className="hero-left" style={{
          padding:'80px 60px 60px 80px',
          display:'flex', flexDirection:'column', justifyContent:'space-between'
        }}>
          <div>
            <h1 className="animate-fadeup" style={{
              fontFamily:'var(--font-h)', fontSize:'clamp(40px,5vw,72px)',
              fontWeight:800, lineHeight:1.05, letterSpacing:'-0.02em',
              color:'var(--navy)', marginBottom:0,
              animationDelay:'0s'
            }}>
              Precise<br />
              <span style={{color:'var(--gold)'}}>Cost Planning.</span>
            </h1>

            <p className="animate-fadeup" style={{
              marginTop:24, fontSize:15, lineHeight:1.7, color:'#666', maxWidth:380,
              animationDelay:'0.1s'
            }}>
              We combine rigorous quantity surveying methodology, CBN-indexed
              inflation data, and expert craftsmanship to deliver cost estimates
              that are accurate, transparent, and built for Lagos.
            </p>

            {/* Tagline */}
            <div className="animate-fadeup" style={{
              marginTop:20, display:'inline-flex', alignItems:'center', flexWrap:'wrap',
              fontFamily:'var(--font-h)', fontSize:17, fontWeight:800,
              letterSpacing:'0.04em', textTransform:'uppercase', maxWidth:380,
              animationDelay:'0.15s'
            }}>
              <span style={{color:'var(--navy)'}}>Building Lagos,&nbsp;</span>
              <span style={{color:'var(--gold)', borderBottom:'2px solid var(--gold)', paddingBottom:1}}>
                One Estimate at a Time.
              </span>
            </div>

            {/* Buttons */}
            <div className="animate-fadeup hero-btns" style={{
              marginTop:36, display:'flex', alignItems:'center', gap:16, flexWrap:'wrap',
              animationDelay:'0.2s'
            }}>
              <a href="#projects"
                onClick={e=>{
                  e.preventDefault()
                  const el = document.getElementById('projects')
                  if(el) window.scrollTo({top: el.getBoundingClientRect().top + window.scrollY - 68, behavior:'smooth'})
                }}
                style={{
                  display:'inline-flex', alignItems:'center', gap:8,
                  background:'var(--navy)', color:'var(--gold)',
                  padding:'12px 24px', borderRadius:4,
                  fontFamily:'var(--font-h)', fontSize:14, fontWeight:700,
                  transition:'background var(--ease)', textDecoration:'none'
                }}
                onMouseEnter={e=>e.currentTarget.style.background='var(--gold)'}
                onMouseLeave={e=>e.currentTarget.style.background='var(--navy)'}
              >
                Explore our Projects
              </a>

              <button
                onClick={() => setModalOpen(true)}
                style={{
                  display:'inline-flex', alignItems:'center', gap:8,
                  background:'var(--gold)', color:'var(--navy)',
                  padding:'12px 24px', borderRadius:4,
                  fontFamily:'var(--font-h)', fontSize:14, fontWeight:700,
                  
                  transition:'all var(--ease)', cursor:'pointer'
                }}
                onMouseEnter={e=>{e.currentTarget.style.background='var(--navy)'; e.currentTarget.style.color='white'}}
                onMouseLeave={e=>{e.currentTarget.style.background='transparent'; e.currentTarget.style.color='var(--navy)'}}
              >
                Get a free quote
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="animate-fadeup hero-stats" style={{
            display:'flex', gap:40, paddingTop:40,
            borderTop:'1px solid var(--border)',
            animationDelay:'0.3s'
          }}>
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

        {/* RIGHT — building photo */}
        <div className="hero-right-img" style={{position:'relative', overflow:'hidden', background:'var(--white)'}}>
          <div style={{
            position:'absolute', inset:0,
            clipPath:'polygon(12% 0%, 100% 0%, 100% 100%, 0% 100%)',
            pointerEvents:'none'
          }}>
            <img
              src="images/image.png"
              alt="Y2K Construction"
              style={{
                width:'100%', height:'100%',
                objectFit:'contain', objectPosition:'center',
              }}
            />
          </div>

          {/* Overlay */}
          <div style={{
            position:'absolute', inset:0,
            clipPath:'polygon(12% 0%, 100% 0%, 100% 100%, 0% 100%)',
            background:'linear-gradient(to right, rgba(13,33,55,0.2) 0%, transparent 60%)',
            pointerEvents:'none'
          }}/>

          {/* Floating project card */}
          <div className="animate-fadein hero-card" style={{
            position:'absolute', bottom:40, left:40,
            background:'white', borderRadius:8, padding:'16px 20px',
            boxShadow:'0 20px 60px rgba(0,0,0,0.15)',
            width:240, zIndex:10,
            animationDelay:'0.5s'
          }}>
            <div style={{fontSize:10, fontWeight:700, letterSpacing:'0.1em',
              color:'var(--gold)', textTransform:'uppercase', marginBottom:8}}>
              Latest Estimate
            </div>
            <div style={{fontFamily:'var(--font-h)', fontSize:14, fontWeight:700,
              color:'var(--navy)', marginBottom:4}}>
              NAQSS Development
            </div>
            <div style={{fontSize:11, color:'#999', marginBottom:12}}>
              Lekki Phase 1 · Feb 2026
            </div>
            <div style={{display:'flex', justifyContent:'space-between',
              padding:'10px 0', borderTop:'1px solid #f0f0f0'}}>
              <span style={{fontSize:12, color:'#666'}}>Budget</span>
              <span style={{fontSize:12, fontWeight:700, color:'var(--navy)'}}>₦1.499B</span>
            </div>
            <a href="#projects"
              onClick={e=>{
                e.preventDefault()
                const el = document.getElementById('projects')
                if(el) window.scrollTo({top: el.getBoundingClientRect().top + window.scrollY - 68, behavior:'smooth'})
              }}
              style={{
                display:'flex', alignItems:'center', justifyContent:'center',
                background:'var(--navy)', color:'white', marginTop:8,
                padding:'8px', borderRadius:4, fontSize:12, fontWeight:600,
                gap:4, textDecoration:'none', transition:'background var(--ease)'
              }}
              onMouseEnter={e=>e.currentTarget.style.background='var(--gold)'}
              onMouseLeave={e=>e.currentTarget.style.background='var(--navy)'}
            >
              View details
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}