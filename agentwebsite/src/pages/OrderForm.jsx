import { useState, useContext } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { AuthContext, ToastContext } from '../App'

export default function OrderForm() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)
  const { showToast } = useContext(ToastContext)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const { product, quantity, image } = location.state || {}

  const [form, setForm] = useState({
    name: user?.name || '',
    phone: '',
    address: '',
    product: product || '',
    quantity: quantity || 0,
  })

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream pt-20">
        <div className="text-center animate-fade-in">
          <span className="text-6xl mb-4 block">🛒</span>
          <h2 className="font-heading text-2xl font-bold text-text mb-2">No Product Selected</h2>
          <p className="text-text-light mb-6">Please select a product from our catalog first.</p>
          <Link to="/#products" className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 hover:shadow-lg">
            Browse Products
          </Link>
        </div>
      </div>
    )
  }

  const handleSubmit = async e => {
    e.preventDefault()
    if (!form.name || !form.phone || !form.address) {
      showToast('Please fill all fields', 'error')
      return
    }
    if (!/^\d{10}$/.test(form.phone.replace(/\s/g, '').replace('+91', ''))) {
      showToast('Please enter a valid 10-digit phone number', 'error')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          email: user?.email,
          orderedAt: new Date().toISOString()
        })
      })
      if (res.ok) {
        setSubmitted(true)
        showToast('Order placed successfully!', 'success')
      } else throw new Error()
    } catch {
      showToast('Failed to place order. Please try again.', 'error')
    }
    setLoading(false)
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream pt-20 px-4">
        <div className="text-center animate-scale-in max-w-md">
          <div className="w-24 h-24 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="font-heading text-3xl font-bold text-text mb-3">Order Confirmed!</h2>
          <p className="text-text-light mb-2">Your order for <strong className="text-primary">{form.quantity} KG of {form.product}</strong> has been received.</p>
          <p className="text-text-light mb-8 text-sm">Our team will contact you shortly to confirm the details and arrange delivery.</p>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg mb-8 text-left">
            <h4 className="font-heading font-semibold text-text mb-3">Order Summary</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-text-light">Product</span><span className="font-medium">{form.product}</span></div>
              <div className="flex justify-between"><span className="text-text-light">Quantity</span><span className="font-medium">{form.quantity} KG</span></div>
              <div className="flex justify-between"><span className="text-text-light">Name</span><span className="font-medium">{form.name}</span></div>
              <div className="flex justify-between"><span className="text-text-light">Phone</span><span className="font-medium">{form.phone}</span></div>
              <hr className="border-cream-dark" />
              <div className="flex justify-between"><span className="text-text-light">Address</span><span className="font-medium text-right max-w-[200px]">{form.address}</span></div>
            </div>
          </div>

          <Link to="/" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 hover:shadow-lg">
            ← Back to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream pt-28 pb-16 px-4">
      <div className="max-w-2xl mx-auto animate-fade-in-up">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-[4px] mb-2">Place Order</span>
          <h1 className="font-heading text-4xl font-bold text-text">Complete Your Order</h1>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl shadow-primary/10 overflow-hidden">
          {/* Product Summary Bar */}
          <div className="bg-primary/5 border-b border-primary/10 p-6 flex items-center gap-5">
            {image && (
              <img src={image} alt={product} className="w-20 h-20 rounded-xl object-cover shadow-md" />
            )}
            <div>
              <h3 className="font-heading text-xl font-semibold text-text">{product}</h3>
              <p className="text-primary font-bold text-lg">{quantity} KG</p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8 sm:p-10 space-y-6">
            <div>
              <label className="block text-sm font-medium text-text mb-2">Full Name *</label>
              <input
                type="text" name="name" value={form.name} onChange={handleChange}
                placeholder="Your full name"
                className="w-full border-2 border-cream-dark rounded-xl px-4 py-3.5 text-text placeholder-text-light/50 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text mb-2">Phone Number *</label>
              <input
                type="tel" name="phone" value={form.phone} onChange={handleChange}
                placeholder="+91 98765 43210"
                className="w-full border-2 border-cream-dark rounded-xl px-4 py-3.5 text-text placeholder-text-light/50 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-primary mb-2">Enter Your Full Address *</label>
              <textarea
                name="address" value={form.address} onChange={handleChange}
                rows={3}
                placeholder="Enter your full address..."
                className="w-full border-2 border-cream-dark rounded-xl px-4 py-3.5 text-text placeholder-text-light/50 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all resize-none"
              ></textarea>
            </div>

            {/* Auto-filled (disabled) */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-light mb-2">Product</label>
                <input
                  type="text" value={form.product} disabled
                  className="w-full bg-cream border-2 border-cream-dark rounded-xl px-4 py-3.5 text-text font-medium cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-light mb-2">Quantity (KG)</label>
                <input
                  type="text" value={`${form.quantity} KG`} disabled
                  className="w-full bg-cream border-2 border-cream-dark rounded-xl px-4 py-3.5 text-text font-medium cursor-not-allowed"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 disabled:opacity-60 btn-glow cursor-pointer flex items-center justify-center gap-2 text-lg"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                  </svg>
                  Placing Order...
                </>
              ) : 'Place Order'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
