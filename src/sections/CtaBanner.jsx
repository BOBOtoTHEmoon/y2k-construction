import { useState } from 'react'

export default function CtaBanner() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <section style={{
      position:'relative', minHeight:380, overflow:'hidden',
      display:'flex', alignItems:'center'
    }}>
      {/* Background */}
      <div style={{
        position:'absolute', inset:0,
        background:'linear-gradient(135deg, rgba(13,33,55,0.92) 0%, rgba(13,33,55,0.75) 100%)',
        zIndex:1,
        pointerEvents:'none'
      }}/>
      <div style={{
        position:'absolute', inset:0,
        background:'linear-gradient(135deg, #1a3a5c 0%, #0a1525 100%)',
        pointerEvents:'none' 
      }}>
        <svg width="100%" height="100%" viewBox="0 0 800 400" fill="none" opacity="0.15" preserveAspectRatio="xMidYMid slice">
          <line x1="100" y1="400" x2="100" y2="50" stroke="white" strokeWidth="4"/>
          <line x1="100" y1="50" x2="500" y2="50" stroke="white" strokeWidth="4"/>
          <line x1="500" y1="50" x2="500" y2="120" stroke="white" strokeWidth="4"/>
          <line x1="100" y1="50" x2="200" y2="400" stroke="white" strokeWidth="2"/>
          <line x1="100" y1="50" x2="80" y2="400" stroke="white" strokeWidth="1"/>
          {[200,240,280,320,360,400,440,480].map(x => (
            <line key={x} x1={x} y1="50" x2={x} y2="70" stroke="white" strokeWidth="1"/>
          ))}
          <rect x="600" y="200" width="80" height="200" stroke="white" strokeWidth="2"/>
          <rect x="650" y="150" width="60" height="250" stroke="white" strokeWidth="2"/>
          <rect x="700" y="100" width="80" height="300" stroke="white" strokeWidth="2"/>
        </svg>
      </div>

      {/* Content */}
      <div className="cta-inner" style={{
        position:'relative', zIndex:2,
        maxWidth:1200, margin:'0 auto', padding:'0 80px',
        display:'flex', justifyContent:'space-between', alignItems:'center', width:'100%', gap:40
      }}>
        <div className="animate-fadeup" style={{animationDelay:'0s'}}>
          <h2 style={{
            fontFamily:'var(--font-h)', fontSize:'clamp(28px,4vw,52px)',
            fontWeight:800, color:'white', lineHeight:1.1, marginBottom:16
          }}>
            Start building with<br />confidence
          </h2>
          <p style={{fontSize:15, color:'rgba(255,255,255,0.6)', maxWidth:440, lineHeight:1.7}}>
            Get a preliminary cost estimate for your next development.
            CBN-indexed, NIQS-compliant, and delivered fast.
          </p>
        </div>

        <div className="cta-btns animate-fadeup" style={{
          display:'flex', gap:16, flexShrink:0,
          animationDelay:'0.15s'
        }}>
          <a href="#services" style={{
            display:'inline-flex', alignItems:'center', gap:8,
            background:'var(--gold)', color:'var(--gdark)',
            padding:'14px 28px', borderRadius:4,
            fontFamily:'var(--font-h)', fontSize:14, fontWeight:700
          }}>
            View our services <span></span>
          </a>
          <button onClick={() => setModalOpen(true)} style={{
            display:'inline-flex', alignItems:'center', gap:8,
            background:'transparent', border:'2px solid var(--gold)',
            color:'var(--gold)', cursor:'pointer',
            padding:'14px 28px', borderRadius:4,
            fontFamily:'var(--font-h)', fontSize:14, fontWeight:600
          }}>
            Request a free consultation
          </button>
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div style={{
          position:'fixed', inset:0, zIndex:999,
          background:'rgba(0,0,0,0.6)', backdropFilter:'blur(4px)',
          display:'flex', alignItems:'center', justifyContent:'center',
          padding:24
        }}
        onClick={() => setModalOpen(false)}
        >
          <div style={{
            background:'white', borderRadius:12, padding:40,
            width:'100%', maxWidth:520, position:'relative',
            boxShadow:'0 40px 80px rgba(0,0,0,0.3)'
          }}
          onClick={e => e.stopPropagation()}
          >
            <button onClick={() => setModalOpen(false)} style={{
              position:'absolute', top:16, right:16,
              background:'none', border:'none', cursor:'pointer',
              fontSize:20, color:'#999', lineHeight:1
            }}>✕</button>

            <div style={{marginBottom:28}}>
              <div style={{fontSize:11, fontWeight:700, letterSpacing:'0.1em', color:'var(--gold)', textTransform:'uppercase', marginBottom:8}}>Free Consultation</div>
              <h3 style={{fontFamily:'var(--font-h)', fontSize:24, fontWeight:800, color:'var(--navy)', lineHeight:1.2}}>
                Tell us about your project
              </h3>
              <p style={{fontSize:14, color:'#888', marginTop:8, lineHeight:1.6}}>
                We'll get back to you within 24 hours with a preliminary assessment.
              </p>
            </div>

            <div style={{display:'flex', flexDirection:'column', gap:16}}>
              <div className="modal-form-row" style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16}}>
                <div>
                  <label style={{fontSize:11, fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase', color:'#666', display:'block', marginBottom:6}}>Full Name</label>
                  <input type="text" placeholder="e.g. Chidi Okeke" style={{
                    width:'100%', padding:'11px 14px', borderRadius:6,
                    border:'1px solid #e0e0e0', fontSize:14, outline:'none',
                    fontFamily:'var(--font-b)', color:'var(--navy)'
                  }}
                  onFocus={e=>e.target.style.borderColor='var(--navy)'}
                  onBlur={e=>e.target.style.borderColor='#e0e0e0'}
                  />
                </div>
                <div>
                  <label style={{fontSize:11, fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase', color:'#666', display:'block', marginBottom:6}}>Phone Number</label>
                  <input type="tel" placeholder="+234 800 000 0000" style={{
                    width:'100%', padding:'11px 14px', borderRadius:6,
                    border:'1px solid #e0e0e0', fontSize:14, outline:'none',
                    fontFamily:'var(--font-b)', color:'var(--navy)'
                  }}
                  onFocus={e=>e.target.style.borderColor='var(--navy)'}
                  onBlur={e=>e.target.style.borderColor='#e0e0e0'}
                  />
                </div>
              </div>

              <div>
                <label style={{fontSize:11, fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase', color:'#666', display:'block', marginBottom:6}}>Project Type</label>
                <select style={{
                  width:'100%', padding:'11px 14px', borderRadius:6,
                  border:'1px solid #e0e0e0', fontSize:14, outline:'none',
                  fontFamily:'var(--font-b)', color:'var(--navy)', background:'white'
                }}
                onFocus={e=>e.target.style.borderColor='var(--navy)'}
                onBlur={e=>e.target.style.borderColor='#e0e0e0'}
                >
                  <option>Residential Development</option>
                  <option>Commercial Development</option>
                  <option>Renovation / Remodelling</option>
                  <option>Mixed-Use Development</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label style={{fontSize:11, fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase', color:'#666', display:'block', marginBottom:6}}>Project Location</label>
                <input type="text" placeholder="e.g. Lekki Phase 1, Lagos" style={{
                  width:'100%', padding:'11px 14px', borderRadius:6,
                  border:'1px solid #e0e0e0', fontSize:14, outline:'none',
                  fontFamily:'var(--font-b)', color:'var(--navy)'
                }}
                onFocus={e=>e.target.style.borderColor='var(--navy)'}
                onBlur={e=>e.target.style.borderColor='#e0e0e0'}
                />
              </div>

              <div>
                <label style={{fontSize:11, fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase', color:'#666', display:'block', marginBottom:6}}>Brief Description</label>
                <textarea rows={3} placeholder="Approximate size, budget range, timeline..." style={{
                  width:'100%', padding:'11px 14px', borderRadius:6,
                  border:'1px solid #e0e0e0', fontSize:14, outline:'none',
                  fontFamily:'var(--font-b)', color:'var(--navy)', resize:'none'
                }}
                onFocus={e=>e.target.style.borderColor='var(--navy)'}
                onBlur={e=>e.target.style.borderColor='#e0e0e0'}
                />
              </div>

              <button type="submit" style={{
                background:'var(--navy)', color:'white', border:'none',
                padding:'14px', borderRadius:6, cursor:'pointer',
                fontFamily:'var(--font-h)', fontSize:15, fontWeight:700,
                transition:'background var(--ease)'
              }}
              onMouseEnter={e=>e.currentTarget.style.background='var(--gold)'}
              onMouseLeave={e=>e.currentTarget.style.background='var(--navy)'}
              >
                Submit Request  
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  )
}