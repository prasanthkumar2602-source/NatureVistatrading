const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Data directory
const DATA_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

// Helper to read/write JSON files
const readJSON = (file) => {
  const filepath = path.join(DATA_DIR, file);
  if (!fs.existsSync(filepath)) return [];
  try {
    return JSON.parse(fs.readFileSync(filepath, 'utf8'));
  } catch {
    return [];
  }
};

const writeJSON = (file, data) => {
  fs.writeFileSync(path.join(DATA_DIR, file), JSON.stringify(data, null, 2));
};

// Middleware
app.use(cors());
app.use(express.json());

// Serve static frontend files
app.use(express.static(path.join(__dirname, 'public')));

// ───────────────────────────────────────────────
// AUTH ROUTES
// ───────────────────────────────────────────────

// Signup
app.post('/api/signup', (req, res) => {
  const { name, email, password } = req.body;
  
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const users = readJSON('users.json');
  
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ error: 'Email already registered' });
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    password,
    joinedAt: new Date().toISOString()
  };

  users.push(newUser);
  writeJSON('users.json', users);

  console.log(`✅ New user signed up: ${name} (${email})`);

  res.json({ 
    user: { id: newUser.id, name: newUser.name, email: newUser.email },
    message: 'Account created successfully' 
  });
});

// Login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }

  const users = readJSON('users.json');
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  console.log(`✅ User logged in: ${user.name} (${email})`);

  res.json({ 
    user: { id: user.id, name: user.name, email: user.email },
    message: 'Login successful' 
  });
});

// ───────────────────────────────────────────────
// ORDER ROUTES
// ───────────────────────────────────────────────

app.post('/api/orders', (req, res) => {
  const { name, phone, address, product, quantity, email, orderedAt } = req.body;

  if (!name || !phone || !address || !product || !quantity) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const orders = readJSON('orders.json');
  const newOrder = {
    id: Date.now(),
    name,
    email: email || '',
    phone,
    address,
    product,
    quantity,
    orderedAt: orderedAt || new Date().toISOString(),
    status: 'pending'
  };

  orders.push(newOrder);
  writeJSON('orders.json', orders);

  console.log(`\n📦 ═══════════════════════════════════════`);
  console.log(`   NEW ORDER RECEIVED!`);
  console.log(`═══════════════════════════════════════════`);
  console.log(`   Customer: ${name}`);
  console.log(`   Product:  ${product}`);
  console.log(`   Quantity: ${quantity} KG`);
  console.log(`   Phone:    ${phone}`);
  console.log(`   Address:  ${address}`);
  console.log(`═══════════════════════════════════════════\n`);

  res.json({ message: 'Order placed successfully', order: newOrder });
});

// ───────────────────────────────────────────────
// INQUIRY ROUTES
// ───────────────────────────────────────────────

app.post('/api/inquiries', (req, res) => {
  const { name, email, phone, message } = req.body;

  if (!name || !email || !phone || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const inquiries = readJSON('inquiries.json');
  const newInquiry = {
    id: Date.now(),
    name,
    email,
    phone,
    message,
    submittedAt: new Date().toISOString()
  };

  inquiries.push(newInquiry);
  writeJSON('inquiries.json', inquiries);

  console.log(`\n📩 ═══════════════════════════════════════`);
  console.log(`   NEW INQUIRY RECEIVED!`);
  console.log(`═══════════════════════════════════════════`);
  console.log(`   Name:    ${name}`);
  console.log(`   Email:   ${email}`);
  console.log(`   Phone:   ${phone}`);
  console.log(`   Message: ${message}`);
  console.log(`═══════════════════════════════════════════\n`);

  res.json({ message: 'Inquiry submitted successfully' });
});

// ───────────────────────────────────────────────
// ADMIN ROUTES
// ───────────────────────────────────────────────

app.get('/api/admin/orders', (req, res) => {
  const orders = readJSON('orders.json');
  res.json(orders.reverse());
});

app.get('/api/admin/inquiries', (req, res) => {
  const inquiries = readJSON('inquiries.json');
  res.json(inquiries.reverse());
});

app.get('/api/admin/users', (req, res) => {
  const users = readJSON('users.json').map(({ password, ...u }) => u);
  res.json(users.reverse());
});

// ───────────────────────────────────────────────
// SPA FALLBACK — serve index.html for all other routes
// ───────────────────────────────────────────────

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ───────────────────────────────────────────────
// START SERVER
// ───────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`\n🌿 ═══════════════════════════════════════════════`);
  console.log(`   Nature Vista Trading — Server`);
  console.log(`═══════════════════════════════════════════════════`);
  console.log(`   🚀 Running on http://localhost:${PORT}`);
  console.log(`   📂 Data stored in: ${DATA_DIR}`);
  console.log(`   🌐 Frontend: Serving from /public`);
  console.log(`   📦 Orders API:     POST /api/orders`);
  console.log(`   📩 Inquiries API:  POST /api/inquiries`);
  console.log(`   👥 Auth APIs:      POST /api/signup, /api/login`);
  console.log(`   🔧 Admin APIs:     GET /api/admin/orders|inquiries|users`);
  console.log(`═══════════════════════════════════════════════════\n`);
});
