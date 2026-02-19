import { Newspaper, BookOpen } from 'lucide-react'

const posts = [
  {
    title: 'Top 5 trends shaping modern QS practice in Lagos',
    excerpt: 'From CBN inflation adjustment to BIM integration, here are the trends every Nigerian QS should know in 2026.',
    date: 'Feb 2026', readTime: '4 min read',
    icon: <Newspaper size={40} strokeWidth={1} color="var(--gold)" />
  },
  {
    title: 'How to choose the right quantity surveyor for your project',
    excerpt: 'Not all QS firms are equal. Here is what to look for when selecting a cost planning partner in Lagos.',
    date: 'Jan 2026', readTime: '3 min read',
    icon: <BookOpen size={40} strokeWidth={1} color="var(--gold)" />
  },
]

export default function Blog() {
  return (
    <section style={{background:'var(--white)', padding:'100px 40px'}}>
      <div style={{maxWidth:1200, margin:'0 auto'}}>
        <h2 className="animate-fadeup" style={{
          fontFamily:'var(--font-h)', fontSize:'clamp(24px,2.5vw,36px)',
          fontWeight:800, color:'var(--navy)', textAlign:'center', marginBottom:48,
          animationDelay:'0s'
        }}>Our latest insights</h2>

        <div className="blog-grid" style={{display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:24}}>
          {posts.map((p, i) => (
            <div key={p.title} className="animate-fadeup" style={{
              border:'1px solid var(--border)', borderRadius:8,
              overflow:'hidden', cursor:'pointer',
              transition:'box-shadow var(--ease)',
              animationDelay:`${i * 0.15}s`
            }}
            onMouseEnter={e=>e.currentTarget.style.boxShadow='0 12px 40px rgba(0,0,0,0.08)'}
            onMouseLeave={e=>e.currentTarget.style.boxShadow='none'}
            >
              {/* Icon area */}
              <div style={{
                height:180,
                background:'var(--navy)',
                display:'flex', alignItems:'center', justifyContent:'center',
                borderBottom:'1px solid var(--border)'
              }}>
                {p.icon}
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