// Modal.jsx - shared across whole app
import { useEffect } from 'react'

export default function Modal({ open, onClose }) {
  // Close on Escape key
  useEffect(() => {
    const fn = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [onClose])

  // Prevent body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null

  return (
    <div
      onClick={onClose}
      style={{
        position:'fixed', inset:0, zIndex:9999,
        background:'rgba(0,0,0,0.6)', backdropFilter:'blur(4px)',
        display:'flex', alignItems:'center', justifyContent:'center',
        padding:24,
        animation:'fadeIn 0.2s ease'
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background:'white', borderRadius:12, padding:40,
          width:'100%', maxWidth:520, position:'relative',
          boxShadow:'0 40px 80px rgba(0,0,0,0.3)',
          animation:'slideUp 0.25s ease'
        }}
      >
        {/* Close button */}
        <button onClick={onClose} style={{
          position:'absolute', top:16, right:16,
          background:'none', border:'none', cursor:'pointer',
          fontSize:20, color:'#999', lineHeight:1,
          width:32, height:32, display:'flex', alignItems:'center', justifyContent:'center',
          borderRadius:'50%', transition:'background 0.2s'
        }}
        onMouseEnter={e=>e.currentTarget.style.background='#f0f0f0'}
        onMouseLeave={e=>e.currentTarget.style.background='none'}
        >✕</button>

        {/* Header */}
        <div style={{marginBottom:28}}>
          <div style={{
            fontSize:11, fontWeight:700, letterSpacing:'0.1em',
            color:'var(--gold)', textTransform:'uppercase', marginBottom:8
          }}>Free Consultation</div>
          <h3 style={{
            fontFamily:'var(--font-h)', fontSize:24, fontWeight:800,
            color:'var(--navy)', lineHeight:1.2
          }}>Tell us about your project</h3>
          <p style={{fontSize:14, color:'#888', marginTop:8, lineHeight:1.6}}>
            We'll get back to you within 24 hours with a preliminary assessment.
          </p>
        </div>

        {/* Form */}
        <div style={{display:'flex', flexDirection:'column', gap:16}}>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16}}>
            {[
              { label:'Full Name', type:'text', placeholder:'e.g. Chidi Okeke' },
              { label:'Phone Number', type:'tel', placeholder:'+234 800 000 0000' },
            ].map(f => (
              <div key={f.label}>
                <label style={{
                  fontSize:11, fontWeight:600, letterSpacing:'0.06em',
                  textTransform:'uppercase', color:'#666', display:'block', marginBottom:6
                }}>{f.label}</label>
                <input type={f.type} placeholder={f.placeholder} style={{
                  width:'100%', padding:'11px 14px', borderRadius:6,
                  border:'1px solid #e0e0e0', fontSize:14, outline:'none',
                  fontFamily:'var(--font-b)', color:'var(--navy)', boxSizing:'border-box'
                }}
                onFocus={e=>e.target.style.borderColor='var(--navy)'}
                onBlur={e=>e.target.style.borderColor='#e0e0e0'}
                />
              </div>
            ))}
          </div>

          <div>
            <label style={{
              fontSize:11, fontWeight:600, letterSpacing:'0.06em',
              textTransform:'uppercase', color:'#666', display:'block', marginBottom:6
            }}>Project Type</label>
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
            <label style={{
              fontSize:11, fontWeight:600, letterSpacing:'0.06em',
              textTransform:'uppercase', color:'#666', display:'block', marginBottom:6
            }}>Project Location</label>
            <input type="text" placeholder="e.g. Lekki Phase 1, Lagos" style={{
              width:'100%', padding:'11px 14px', borderRadius:6,
              border:'1px solid #e0e0e0', fontSize:14, outline:'none',
              fontFamily:'var(--font-b)', color:'var(--navy)', boxSizing:'border-box'
            }}
            onFocus={e=>e.target.style.borderColor='var(--navy)'}
            onBlur={e=>e.target.style.borderColor='#e0e0e0'}
            />
          </div>

          <div>
            <label style={{
              fontSize:11, fontWeight:600, letterSpacing:'0.06em',
              textTransform:'uppercase', color:'#666', display:'block', marginBottom:6
            }}>Brief Description</label>
            <textarea rows={3} placeholder="Approximate size, budget range, timeline..." style={{
              width:'100%', padding:'11px 14px', borderRadius:6,
              border:'1px solid #e0e0e0', fontSize:14, outline:'none',
              fontFamily:'var(--font-b)', color:'var(--navy)', resize:'none', boxSizing:'border-box'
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

      <style>{`
        @keyframes fadeIn { from { opacity:0 } to { opacity:1 } }
        @keyframes slideUp { from { opacity:0; transform:translateY(20px) } to { opacity:1; transform:translateY(0) } }
      `}</style>
    </div>
  )
}