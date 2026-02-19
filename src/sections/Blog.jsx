const posts = [
  {
    title: 'Top 5 trends shaping modern QS practice in Lagos',
    excerpt: 'From CBN inflation adjustment to BIM integration, here are the trends every Nigerian QS should know in 2026.',
    date: 'Feb 2026', readTime: '4 min read',
  },
  {
    title: 'How to choose the right quantity surveyor for your project',
    excerpt: 'Not all QS firms are equal. Here is what to look for when selecting a cost planning partner in Lagos.',
    date: 'Jan 2026', readTime: '3 min read',
  },
]

export default function Blog() {
  return (
    <section style={{background:'var(--white)', padding:'100px 40px'}}>
      <div style={{maxWidth:1200, margin:'0 auto'}}>
        <h2 style={{
          fontFamily:'var(--font-h)', fontSize:'clamp(24px,2.5vw,36px)',
          fontWeight:800, color:'var(--navy)', textAlign:'center', marginBottom:48
        }}>Our latest insights</h2>

        <div style={{display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:24}}>
          {posts.map(p => (
            <div key={p.title} style={{
              border:'1px solid var(--border)', borderRadius:8,
              overflow:'hidden', cursor:'pointer',
              transition:'box-shadow var(--ease)'
            }}
            onMouseEnter={e=>e.currentTarget.style.boxShadow='0 12px 40px rgba(0,0,0,0.08)'}
            onMouseLeave={e=>e.currentTarget.style.boxShadow='none'}
            >
              {/* Photo placeholder */}
              <div style={{
                height:180,
                background:'linear-gradient(135deg, var(--navy), var(--mid))',
                display:'flex', alignItems:'center', justifyContent:'center',
                color:'rgba(255,255,255,0.2)', fontSize:13
              }}>
                <span>Add blog image here</span>
              </div>

              <div style={{padding:24}}>
                <div style={{fontSize:11, color:'var(--gold)', fontWeight:600, letterSpacing:'0.06em', marginBottom:8}}>
                  {p.date} · {p.readTime}
                </div>
                <h3 style={{
                  fontFamily:'var(--font-h)', fontSize:18, fontWeight:700,
                  color:'var(--navy)', lineHeight:1.3, marginBottom:10
                }}>{p.title}</h3>
                <p style={{fontSize:13, color:'#888', lineHeight:1.65, marginBottom:16}}>{p.excerpt}</p>
                <a href="#" style={{
                  display:'inline-flex', alignItems:'center', gap:6,
                  fontSize:13, fontWeight:600, color:'var(--navy)',
                  borderBottom:'1px solid var(--navy)', paddingBottom:2
                }}>
                  Read more →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
