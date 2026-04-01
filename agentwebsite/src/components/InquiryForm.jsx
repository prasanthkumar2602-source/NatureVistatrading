import { useState, useContext, useEffect, useRef } from 'react'
import { ToastContext } from '../App'

export default function InquiryForm() {
  const { showToast } = useContext(ToastContext)
  const [loading, setLoading] = useState(false)
  const [visible, setVisible] = useState(false)
  const ref = useRef()
  const [form, setForm] = useState({
    name: '', email: '', phone: '', message: ''
  })

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    if (!form.name || !form.email || !form.phone || !form.message) {
      showToast('Please fill all fields', 'error')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (res.ok) {
        showToast('Inquiry submitted successfully! We\'ll get back to you soon.', 'success')
        setForm({ name: '', email: '', phone: '', message: '' })
      } else throw new Error()
    } catch {
      showToast('Something went wrong. Please try again.', 'error')
    }
    setLoading(false)
  }

  return (
    <section id="inquiry" className="py-24 bg-primary-dark relative overflow-hidden" ref={ref}>
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-primary-light/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-[4px] mb-3">Get In Touch</span>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
              Reach Out<br />
              <span className="text-accent">To Us</span>
            </h2>
            <p className="text-white/70 text-lg mb-8 leading-relaxed">
              Have questions about our products, need a custom quote, or want to discuss bulk orders? Drop us a message and our team will get back to you within 24 hours.
            </p>

            <div className="space-y-4">
              {[
                { icon: '📧', label: 'Email', value: 'naturevista.business@gmail.com' },
                { icon: '📞', label: 'Phone', value: '+91 88382 57926' },
                { icon: '📍', label: 'Location', value: '48C, Green Nagar, Near Pandit JI Ka Chouraha, Macheda, Jaipur, Rajasthan' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-4 group">
                  <span className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-xl group-hover:bg-accent/20 transition-colors duration-300">
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-white/50 text-xs uppercase tracking-wider">{item.label}</p>
                    <p className="text-white font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Form */}
          <div className={`transition-all duration-700 delay-300 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-lg border border-white/15 rounded-3xl p-8 sm:p-10 space-y-5">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">Full Name *</label>
                <input
                  type="text" name="name" value={form.name} onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3.5 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition-all"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">Email *</label>
                  <input
                    type="email" name="email" value={form.email} onChange={handleChange}
                    placeholder="you@email.com"
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3.5 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">Phone *</label>
                  <input
                    type="tel" name="phone" value={form.phone} onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3.5 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">Your Message *</label>
                <textarea
                  name="message" value={form.message} onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your requirements, address, or any specific needs..."
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3.5 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition-all resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-accent hover:bg-yellow-500 text-primary-dark font-bold py-4 rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed btn-glow cursor-pointer flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                    </svg>
                    Sending...
                  </>
                ) : 'Send Inquiry'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
