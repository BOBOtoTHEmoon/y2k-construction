import { useState, useEffect } from 'react'

const links = ['Home','About','Services','Projects']

export default function Navbar({ setModalOpen }) {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const handleNav = (e, section) => {
    e.preventDefault()
    const el = document.getElementById(section.toLowerCase())
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 68
      window.scrollTo({ top, behavior:'smooth' })
      setActive(section.toLowerCase())
      setMenuOpen(false)
    }
  }

  return (
    <nav style={{
      position:'fixed', top:0, left:0, right:0, zIndex:1000,
      background:'rgba(255,255,255,0.97)',
      borderBottom:'1px solid #eee',
      backdropFilter:'blur(10px)',
      boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.08)' : 'none',
      transition:'box-shadow 0.3s'
    }}>

      {/* 👇 THIS is the inner div — className added here */}
      <div className="nav-inner" style={{
        maxWidth:1200, margin:'0 auto', padding:'0 40px',
        height:68, display:'flex', alignItems:'center', gap:40
      }}>

 {/* Logo */}
<a href="#home" onClick={e=>handleNav(e,'home')}
  style={{display:'flex', alignItems:'center', gap:8, flexShrink:0, textDecoration:'none'}}
>
  <img src="images/logo.png" alt="Y2K Logo"
    style={{height:90, width:90, objectFit:'contain'}} />
  <div>
    <div style={{fontFamily:'var(--font-h)', fontWeight:800, fontSize:16,
      lineHeight:1, color:'var(--navy)', letterSpacing:'0.02em'}}>Y2K</div>
    <div style={{fontSize:8, fontWeight:600, letterSpacing:'0.14em',
      color:'var(--gold)', textTransform:'uppercase'}}>CONSTRUCTIONS LTD.</div>
  </div>
</a>

        {/* Desktop nav links */}
        <ul className="nav-links" style={{display:'flex', gap:0, listStyle:'none', marginLeft:'auto'}}>
          {links.map(l => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`}
                onClick={e=>handleNav(e,l)}
                style={{
                  padding:'8px 16px', fontSize:14, display:'block',
                  textDecoration:'none', transition:'color 0.2s',
                  fontWeight: active===l.toLowerCase() ? 600 : 400,
                  color: active===l.toLowerCase() ? 'var(--navy)' : '#444',
                  borderBottom: active===l.toLowerCase() ? '2px solid var(--gold)' : '2px solid transparent',
                }}
                onMouseEnter={e=>e.currentTarget.style.color='var(--navy)'}
                onMouseLeave={e=>e.currentTarget.style.color=active===l.toLowerCase()?'var(--navy)':'#444'}
              >{l}</a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={() => setModalOpen(true)}
          className="nav-cta"
          style={{
            display:'flex', alignItems:'center', gap:6,
            background:'var(--navy)', color:'white',
            padding:'10px 20px', borderRadius:4,
            fontFamily:'var(--font-h)', fontSize:13, fontWeight:700,
            letterSpacing:'0.02em', transition:'background var(--ease)',
            flexShrink:0, border:'none', cursor:'pointer'
          }}
          onMouseEnter={e=>e.currentTarget.style.background='var(--gold)'}
          onMouseLeave={e=>e.currentTarget.style.background='var(--navy)'}
        >
          Contact us
        </button>

        {/* Hamburger */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display:'none', flexDirection:'column', gap:5,
            background:'none', border:'none', cursor:'pointer', padding:4
          }}
        >
          <span style={{display:'block', width:24, height:2, background:'var(--navy)',
            borderRadius:2, transition:'all 0.3s',
            transform: menuOpen ? 'translateY(7px) rotate(45deg)' : 'none'}}/>
          <span style={{display:'block', width:24, height:2, background:'var(--navy)',
            borderRadius:2, transition:'all 0.3s',
            opacity: menuOpen ? 0 : 1}}/>
          <span style={{display:'block', width:24, height:2, background:'var(--navy)',
            borderRadius:2, transition:'all 0.3s',
            transform: menuOpen ? 'translateY(-7px) rotate(-45deg)' : 'none'}}/>
        </button>
      </div>

      {/* Mobile menu */}
      <div style={{
        maxHeight: menuOpen ? 400 : 0,
        overflow:'hidden', transition:'max-height 0.4s ease',
        background:'white', borderTop: menuOpen ? '1px solid #eee' : 'none'
      }}>
        {[...links].map(l => (
          <a key={l}
            href={`#${l.toLowerCase()}`}
            onClick={e=>handleNav(e,l)}
            style={{
              display:'block', padding:'14px 40px', fontSize:16,
              fontWeight:500, color:'var(--navy)', textDecoration:'none',
              borderBottom:'1px solid #f5f5f5', transition:'background 0.2s'
            }}
            onMouseEnter={e=>e.currentTarget.style.background='#f9f9f9'}
            onMouseLeave={e=>e.currentTarget.style.background='transparent'}
          >{l}</a>
        ))}
        <div style={{padding:'16px 40px 24px'}}>
          <button onClick={()=>{setModalOpen(true); setMenuOpen(false)}} style={{
            background:'var(--navy)', color:'white', border:'none',
            padding:'12px 24px', borderRadius:4, fontFamily:'var(--font-h)',
            fontSize:14, fontWeight:700, cursor:'pointer', width:'100%'
          }}>Contact us </button>
        </div>
      </div>
    </nav>
  )
}