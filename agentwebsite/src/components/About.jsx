import { useEffect, useRef, useState } from 'react'

export default function About() {
  const [visible, setVisible] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const features = [
    { icon: '🌿', title: 'Farm Fresh', desc: 'Sourced directly from trusted farmers across India, Sri Lanka, and Guatemala' },
    { icon: '✅', title: 'Quality Assured', desc: 'Every batch tested for purity, aroma, and freshness before dispatch' },
    { icon: '📦', title: 'Bulk Orders', desc: 'Flexible wholesale quantities from 1 KG to container loads' },
    { icon: '🚚', title: 'Fast Delivery', desc: 'Reliable logistics network ensuring timely delivery across India' },
    { icon: '💰', title: 'Best Prices', desc: 'Direct sourcing means no middlemen — you get the best wholesale rates' },
    { icon: '🤝', title: 'Trusted Partner', desc: 'Serving 500+ businesses with a decade of wholesale expertise' },
  ]

  return (
    <section id="about" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-[4px] mb-3">Why Choose Us</span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-text mb-4">
            The <span className="text-primary">Nature Vista</span> Difference
          </h2>
          <p className="text-text-light text-lg max-w-2xl mx-auto">
            We're not just suppliers — we're your growth partners. Our commitment to quality and service sets us apart.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`group p-8 rounded-2xl border border-cream-dark hover:border-primary/20 bg-cream/50 hover:bg-primary/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 100 + 200}ms` }}
            >
              <span className="text-4xl mb-4 block group-hover:scale-110 transition-transform duration-300">{f.icon}</span>
              <h3 className="font-heading text-xl font-semibold text-text mb-2 group-hover:text-primary transition-colors">{f.title}</h3>
              <p className="text-text-light text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
