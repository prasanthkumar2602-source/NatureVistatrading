import { useState, useEffect, useRef } from 'react'
import ProductCard from './ProductCard'

const products = [
  { id: 1, name: 'Green Cardamom', category: 'Spice', image: '/images/cardamom.png', description: 'Premium Guatemalan & Indian cardamom pods' },
  { id: 2, name: 'Whole Cloves', category: 'Spice', image: '/images/cloves.png', description: 'Hand-picked aromatic cloves for rich flavor' },
  { id: 3, name: 'Black Pepper', category: 'Spice', image: '/images/black-pepper.png', description: 'Bold Malabar peppercorns, sun-dried' },
  { id: 4, name: 'Ceylon Cinnamon', category: 'Spice', image: '/images/cinnamon.png', description: 'True cinnamon sticks from Sri Lanka' },
  { id: 5, name: 'Premium Almonds', category: 'Dry Fruit', image: '/images/almonds.png', description: 'California & Afghan almonds, sorted grade A' },
  { id: 6, name: 'Cashew Nuts', category: 'Dry Fruit', image: '/images/cashews.png', description: 'W240/W320 grade whole cashews' },
]

const categories = ['All', 'Spice', 'Dry Fruit']

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [visible, setVisible] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const filtered = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory)

  return (
    <section id="products" className="py-24 bg-cream" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-[4px] mb-3">Our Collection</span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-text mb-4">
            Premium <span className="text-primary">Products</span>
          </h2>
          <p className="text-text-light text-lg max-w-2xl mx-auto">
            Handpicked from the finest sources around the world, delivering exceptional quality for your business.
          </p>
        </div>

        {/* Category Filter */}
        <div className={`flex justify-center gap-3 mb-12 transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-primary text-white shadow-lg shadow-primary/20'
                  : 'bg-white text-text-light hover:text-primary hover:bg-primary/5 border border-cream-dark'
              }`}
            >
              {cat === 'All' ? 'All Products' : cat === 'Spice' ? '🌿 Spices' : '🥜 Dry Fruits'}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
