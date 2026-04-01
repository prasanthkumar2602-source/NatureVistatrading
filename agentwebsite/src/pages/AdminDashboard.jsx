import { useState, useEffect } from 'react'

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('orders')
  const [orders, setOrders] = useState([])
  const [inquiries, setInquiries] = useState([])
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [authenticated, setAuthenticated] = useState(false)
  const [adminPass, setAdminPass] = useState('')

  const ADMIN_PASSWORD = 'admin123'

  const fetchData = async () => {
    setLoading(true)
    try {
      const [ordersRes, inquiriesRes, usersRes] = await Promise.all([
        fetch('/api/admin/orders'),
        fetch('/api/admin/inquiries'),
        fetch('/api/admin/users'),
      ])
      setOrders(await ordersRes.json())
      setInquiries(await inquiriesRes.json())
      setUsers(await usersRes.json())
    } catch (err) {
      console.error('Failed to fetch admin data:', err)
    }
    setLoading(false)
  }

  useEffect(() => {
    if (authenticated) fetchData()
  }, [authenticated])

  const handleLogin = e => {
    e.preventDefault()
    if (adminPass === ADMIN_PASSWORD) {
      setAuthenticated(true)
    } else {
      alert('Incorrect admin password')
    }
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream pt-20 px-4">
        <div className="w-full max-w-sm animate-scale-in">
          <div className="bg-white rounded-3xl shadow-2xl p-10 text-center">
            <div className="w-16 h-16 bg-brown rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-lg">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="font-heading text-2xl font-bold text-text mb-2">Admin Access</h2>
            <p className="text-text-light text-sm mb-6">Enter password to view dashboard</p>
            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="password"
                value={adminPass}
                onChange={e => setAdminPass(e.target.value)}
                placeholder="Admin password"
                className="w-full border-2 border-cream-dark rounded-xl px-4 py-3.5 text-text text-center focus:outline-none focus:border-brown focus:ring-4 focus:ring-brown/10 transition-all"
              />
              <button type="submit" className="w-full bg-brown hover:bg-brown-light text-white font-bold py-3.5 rounded-full transition-all cursor-pointer">
                Access Dashboard
              </button>
            </form>
            <p className="text-text-light/50 text-xs mt-4">Default password: admin123</p>
          </div>
        </div>
      </div>
    )
  }

  const tabs = [
    { id: 'orders', label: 'Orders', icon: '📦', count: orders.length },
    { id: 'inquiries', label: 'Inquiries', icon: '📩', count: inquiries.length },
    { id: 'users', label: 'Users', icon: '👥', count: users.length },
  ]

  return (
    <div className="min-h-screen bg-cream pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-text">Admin Dashboard</h1>
          <p className="text-text-light mt-1">View and manage all orders, inquiries, and user signups</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm whitespace-nowrap transition-all duration-300 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-primary text-white shadow-lg shadow-primary/20'
                  : 'bg-white text-text-light hover:bg-primary/5 border border-cream-dark'
              }`}
            >
              <span>{tab.icon}</span>
              {tab.label}
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-cream-dark text-text-light'
              }`}>{tab.count}</span>
            </button>
          ))}
          <button
            onClick={fetchData}
            className="ml-auto px-5 py-3 bg-white border border-cream-dark rounded-xl text-sm font-medium text-text-light hover:text-primary hover:border-primary/30 transition-all cursor-pointer"
          >
            🔄 Refresh
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <svg className="animate-spin w-10 h-10 text-primary" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
            </svg>
          </div>
        ) : (
          <div className="animate-fade-in">
            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                {orders.length === 0 ? (
                  <div className="text-center py-16">
                    <span className="text-5xl mb-3 block">📦</span>
                    <p className="text-text-light">No orders yet</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-cream">
                        <tr>
                          <th className="text-left p-4 font-semibold text-text-light">#</th>
                          <th className="text-left p-4 font-semibold text-text-light">Customer</th>
                          <th className="text-left p-4 font-semibold text-text-light">Product</th>
                          <th className="text-left p-4 font-semibold text-text-light">Qty</th>
                          <th className="text-left p-4 font-semibold text-text-light">Phone</th>
                          <th className="text-left p-4 font-semibold text-text-light">Address</th>
                          <th className="text-left p-4 font-semibold text-text-light">Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((order, i) => (
                          <tr key={i} className="border-t border-cream-dark hover:bg-cream/50 transition-colors">
                            <td className="p-4 text-text-light">{i + 1}</td>
                            <td className="p-4">
                              <div className="font-medium text-text">{order.name}</div>
                              <div className="text-text-light text-xs">{order.email}</div>
                            </td>
                            <td className="p-4 font-medium text-primary">{order.product}</td>
                            <td className="p-4 font-bold">{order.quantity} KG</td>
                            <td className="p-4 text-text-light">{order.phone}</td>
                            <td className="p-4 text-text-light max-w-[200px] truncate">{order.address}</td>
                            <td className="p-4 text-text-light text-xs">{order.orderedAt ? new Date(order.orderedAt).toLocaleDateString() : '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* Inquiries Tab */}
            {activeTab === 'inquiries' && (
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                {inquiries.length === 0 ? (
                  <div className="text-center py-16">
                    <span className="text-5xl mb-3 block">📩</span>
                    <p className="text-text-light">No inquiries yet</p>
                  </div>
                ) : (
                  <div className="divide-y divide-cream-dark">
                    {inquiries.map((inq, i) => (
                      <div key={i} className="p-6 hover:bg-cream/30 transition-colors">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                          <div>
                            <h4 className="font-semibold text-text">{inq.name}</h4>
                            <p className="text-text-light text-sm">{inq.email} · {inq.phone}</p>
                          </div>
                          <span className="text-xs text-text-light bg-cream px-3 py-1 rounded-full">
                            {inq.submittedAt ? new Date(inq.submittedAt).toLocaleDateString() : 'Recent'}
                          </span>
                        </div>
                        <p className="text-text text-sm bg-cream/50 rounded-xl p-4">{inq.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Users Tab */}
            {activeTab === 'users' && (
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                {users.length === 0 ? (
                  <div className="text-center py-16">
                    <span className="text-5xl mb-3 block">👥</span>
                    <p className="text-text-light">No users registered yet</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-cream">
                        <tr>
                          <th className="text-left p-4 font-semibold text-text-light">#</th>
                          <th className="text-left p-4 font-semibold text-text-light">Name</th>
                          <th className="text-left p-4 font-semibold text-text-light">Email</th>
                          <th className="text-left p-4 font-semibold text-text-light">Joined</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((u, i) => (
                          <tr key={i} className="border-t border-cream-dark hover:bg-cream/50 transition-colors">
                            <td className="p-4 text-text-light">{i + 1}</td>
                            <td className="p-4 font-medium text-text">{u.name}</td>
                            <td className="p-4 text-text-light">{u.email}</td>
                            <td className="p-4 text-text-light text-xs">{u.joinedAt ? new Date(u.joinedAt).toLocaleDateString() : '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
