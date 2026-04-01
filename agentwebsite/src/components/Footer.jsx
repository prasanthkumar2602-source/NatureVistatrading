import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-text pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-lg">N</div>
              <div>
                <h3 className="font-heading text-lg font-bold text-white">Nature Vista</h3>
                <p className="text-[10px] uppercase tracking-[3px] text-white/40">Trading</p>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              Your trusted wholesale partner for premium spices and dry fruits. Direct from source to your business.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Products', 'About', 'Inquiry'].map(item => (
                <li key={item}>
                  <a href={`/#${item.toLowerCase()}`} className="text-white/50 hover:text-accent text-sm transition-colors duration-300">
                    {item}
                  </a>
                </li>
              ))}
              <li>
                <Link to="/admin" className="text-white/50 hover:text-accent text-sm transition-colors duration-300">
                  Admin Panel
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Products</h4>
            <ul className="space-y-2">
              {['Cardamom', 'Cloves', 'Black Pepper', 'Cinnamon', 'Almonds', 'Cashews'].map(item => (
                <li key={item}>
                  <a href="/#products" className="text-white/50 hover:text-accent text-sm transition-colors duration-300">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li className="flex items-start gap-2">
                <span>📍</span>
                <span>48C, Green Nagar, Near Pandit JI Ka Chouraha,<br />Macheda, Jaipur, Rajasthan - 302013</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span>
                <span>+91 88382 57926</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📧</span>
                <span>naturevista.business@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-sm">&copy; {new Date().getFullYear()} Nature Vista Trading. All rights reserved.</p>
          <div className="flex gap-4">
            {['Facebook', 'Instagram', 'WhatsApp'].map(social => (
              <a key={social} href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-accent/20 flex items-center justify-center text-white/50 hover:text-accent text-xs transition-all duration-300">
                {social[0]}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
