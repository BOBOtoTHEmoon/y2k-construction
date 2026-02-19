import { useState, useEffect } from 'react'

const links = ['Home','About','Services','Projects','Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav style={{
      position:'fixed', top:0, left:0, right:0, zIndex:100,
      background: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.97)',
      borderBottom: '1px solid #eee',
      backdropFilter:'blur(10px)',
      transition:'box-shadow 0.3s',
      boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.08)' : 'none'
    }}>
      <div style={{
        maxWidth:1200, margin:'0 auto', padding:'0 40px',
        height:68, display:'flex', alignItems:'center', gap:40
      }}>
      {/* Logo */}
<a href="#home" style={{display:'flex', alignItems:'center', gap:1, flexShrink:0}}>
  <img 
    src="images/logo.png" 
    alt="Y2K Logo" 
    style={{height:90, width:90, objectFit:'contain'}} 
  />
  <div>
    <div style={{fontFamily:'var(--font-h)', fontWeight:800, fontSize:16, lineHeight:1, color:'var(--navy)', letterSpacing:'0.02em'}}>Y2K</div>
    <div style={{fontSize:8, fontWeight:600, letterSpacing:'0.14em', color:'var(--gold)', textTransform:'uppercase'}}>CONSTRUCTIONS LTD.</div>
  </div>
</a>

        {/* Nav links */}
        <ul style={{display:'flex', gap:0, listStyle:'none', marginLeft:'auto'}}>
          {links.map(l => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} style={{
                padding:'8px 16px', fontSize:14, color:'#444', fontWeight:400,
                display:'block', transition:'color 0.2s'
              }}
              onMouseEnter={e => e.target.style.color='#000'}
              onMouseLeave={e => e.target.style.color='#444'}
              >{l}</a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a href="#contact" style={{
          display:'flex', alignItems:'center', gap:6,
          background:'var(--navy)', color:'white',
          padding:'10px 20px', borderRadius:4,
          fontFamily:'var(--font-h)', fontSize:13, fontWeight:700,
          letterSpacing:'0.02em', transition:'background var(--ease)', flexShrink:0
        }}
        onMouseEnter={e => e.currentTarget.style.background='var(--gold)'}
        onMouseLeave={e => e.currentTarget.style.background='var(--navy)'}
        >
          Contact us <span style={{fontSize:12}}></span>
        </a>
      </div>
    </nav>
  )
}
