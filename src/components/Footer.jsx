import { Phone, Mail, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{background:'#111', color:'white'}}>
      {/* Main footer */}
      <div style={{
        maxWidth:1200, margin:'0 auto', padding:'60px 40px 40px',
        display:'grid', gridTemplateColumns:'1fr 1fr 1.5fr',
        gap:48
      }}>
       {/* Pages */}
<div>
  <div style={{fontSize:13, fontWeight:900, color:'rgba(255,255,255,0.4)', letterSpacing:'0.08em', marginBottom:20}}>Pages</div>
  {['Home','About','Services','Projects','Contact'].map(l => (
    <a key={l} href={`#${l.toLowerCase()}`} style={{
      display:'block', fontSize:14, color:'rgba(255,255,255,0.7)',
      marginBottom:10, transition:'color 0.2s'
    }}
    onMouseEnter={e=>e.target.style.color='var(--gold)'}
    onMouseLeave={e=>e.target.style.color='rgba(255,255,255,0.7)'}
    >{l}</a>
  ))}
</div>

{/* Logo + tagline */}
<div style={{
  display:'flex', flexDirection:'column', alignItems:'center', 
  justifyContent:'flex-start', gap:1, width:160
}}>
  <img 
    src="images/logo.png" 
    alt="Y2K Logo" 
    style={{width:90, height:90, objectFit:'contain'}} 
  />
  <div style={{textAlign:'center'}}>
    <div style={{fontFamily:'var(--font-h)', fontWeight:800, fontSize:16, letterSpacing:'0.04em'}}>Y2K</div>
    <div style={{fontSize:9, fontWeight:600, letterSpacing:'0.16em', color:'var(--gold)', textTransform:'uppercase'}}>CONSTRUCTIONS LTD.</div>
  </div>
  <div style={{fontSize:12, color:'rgba(255,255,255,0.3)', textAlign:'center', lineHeight:1.6}}>
    Dept. of Quantity Surveying<br />University of Lagos
  </div>
</div>

        {/* Newsletter */}
        <div>
          <div style={{fontSize:13, fontWeight:700, color:'rgba(255,255,255,0.4)', letterSpacing:'0.08em', marginBottom:20}}>Subscribe to updates</div>
          <div style={{display:'flex', marginBottom:24}}>
            <input type="email" placeholder="Enter your email address"
              style={{
                flex:1, background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)',
                borderRight:'none', padding:'10px 14px', color:'white', fontSize:13,
                borderRadius:'4px 0 0 4px', outline:'none', fontFamily:'var(--font-b)'
              }}
            />
            <button style={{
              background:'var(--gold)', border:'none', padding:'10px 14px',
              cursor:'pointer', borderRadius:'0 4px 4px 0'
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gdark)" strokeWidth="2.5">
                <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
            </button>
          </div>

          {/* Contact info */}
          {[
            { icon: <Phone size={14} color="var(--gold)" />, label: 'Call us on:', vals: ['+234 (0) 911 651 1460'] },
            { icon: <Mail size={14} color="var(--gold)" />, label: 'Email us at:', vals: ['info@y2kconstruction.com'] },
          ].map(c => (
            <div key={c.label} style={{display:'flex', gap:12, marginBottom:16}}>
              <div style={{marginTop:2}}>{c.icon}</div>
              <div>
                <div style={{fontSize:11, color:'rgba(255,255,255,0.35)', marginBottom:3}}>{c.label}</div>
                {c.vals.map(v => <div key={v} style={{fontSize:13, color:'rgba(255,255,255,0.7)'}}>{v}</div>)}
              </div>
            </div>
          ))}
        </div>

      </div>{/* end grid */}

      {/* Bottom bar */}
      <div style={{
        borderTop:'1px solid rgba(255,255,255,0.08)',
        maxWidth:1200, margin:'0 auto', padding:'20px 40px',
        display:'flex', justifyContent:'space-between', alignItems:'center',
        fontSize:12, color:'rgba(255,255,255,0.25)'
      }}>
        <span>2026 © All rights reserved, Y2K Constructions Ltd.</span>
        <div style={{display:'flex', gap:20, alignItems:'center'}}>
          {[
            { icon: <Facebook size={16} />, href: '#' },
            { icon: <Instagram size={16} />, href: '#' },
            { icon: <Twitter size={16} />, href: '#' },
            { icon: <Linkedin size={16} />, href: '#' },
          ].map((s, i) => (
            <a key={i} href={s.href} style={{
              color:'rgba(255,255,255,0.3)', transition:'color 0.2s',
              display:'flex', alignItems:'center'
            }}
            onMouseEnter={e=>e.currentTarget.style.color='var(--gold)'}
            onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.3)'}
            >{s.icon}</a>
          ))}
        </div>
      </div>

    </footer>
  )
}