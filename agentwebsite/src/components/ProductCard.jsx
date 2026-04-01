import { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext, ToastContext } from '../App'

export default function ProductCard({ product, index }) {
  const [qty, setQty] = useState(0)
  const { user } = useContext(AuthContext)
  const { showToast } = useContext(ToastContext)
  const navigate = useNavigate()

  const increment = () => setQty(prev => prev + 1)
  const decrement = () => setQty(prev => Math.max(0, prev - 1))

  const handleBuy = () => {
    if (!user) {
      showToast('Please login to place an order', 'error')
      navigate('/login')
      return
    }
    navigate('/order', { state: { product: product.name, quantity: qty, image: product.image } })
  }

  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fade-in-up opacity-0"
      style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-square bg-cream-dark">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute top-3 left-3">
          <span className="bg-primary text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">
            {product.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-heading text-xl font-semibold text-text mb-1">{product.name}</h3>
        <p className="text-text-light text-sm mb-4">{product.description}</p>

        {/* Quantity Selector */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-text-light">Quantity (KG)</span>
          <div className="flex items-center gap-0 bg-cream rounded-full overflow-hidden border border-cream-dark">
            <button
              onClick={decrement}
              className="w-9 h-9 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-200 font-bold text-lg cursor-pointer"
            >
              −
            </button>
            <span className="w-10 text-center font-semibold text-text tabular-nums">{qty}</span>
            <button
              onClick={increment}
              className="w-9 h-9 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-200 font-bold text-lg cursor-pointer"
            >
              +
            </button>
          </div>
        </div>

        {/* Buy Button */}
        <button
          onClick={handleBuy}
          disabled={qty === 0}
          className={`w-full py-3 rounded-full font-semibold text-sm transition-all duration-300 cursor-pointer ${
            qty > 0
              ? 'bg-primary hover:bg-primary-dark text-white shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 btn-glow'
              : 'bg-cream-dark text-text-light cursor-not-allowed'
          }`}
        >
          {qty > 0 ? `Buy Now — ${qty} KG` : 'Select Quantity to Buy'}
        </button>
      </div>
    </div>
  )
}
