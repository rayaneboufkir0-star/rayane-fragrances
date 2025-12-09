// Rayane Fragrances — Production-ready Vite + React single repo scaffold
// Below are the files for a professional multi-page e-commerce storefront inspired by https://twinfragrance.shop/
// To use: copy each file into your project with the same path, run `npm install` and `npm run dev`.

/* package.json */
{
  "name": "rayane-fragrances",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "react-router-dom": "6.14.1",
    "clsx": "1.2.1"
  },
  "devDependencies": {
    "autoprefixer": "10.4.14",
    "postcss": "8.4.24",
    "tailwindcss": "3.4.8",
    "vite": "5.2.0"
  }
}

/* vite.config.js */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { port: 5173 }
})

/* tailwind.config.cjs */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: { extend: {} },
  plugins: []
}

/* postcss.config.cjs */
module.exports = { plugins: { tailwindcss: {}, autoprefixer: {} } }

/* index.html */
<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Rayane Fragrances</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

/* src/main.jsx */
import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)

/* src/styles.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

:root { --brand: #0f172a; --accent: #6d28d9; }

/* small helpers */
.container { @apply max-w-7xl mx-auto px-4; }

/* src/data/products.js */
export const PRODUCTS = [
  // sample seed — replace / expand with full Morocco catalog
  {
    id: 'dior-sauvage-100',
    title: 'Dior Sauvage — 100ml',
    brand: 'Dior',
    priceMAD: 1200,
    priceRange: '900 - 2000 MAD',
    category: 'men',
    images: ['/assets/sauvage-100.jpg'],
    notes: 'Bergamot, Pepper, Ambroxan, Lavender, Cedar',
    description: 'Fresh and modern aromatic-woody fragrance with strong projection and longevity. Best seller.'
  },
  {
    id: 'bleu-chanel-100',
    title: 'Bleu de Chanel — 100ml',
    brand: 'Chanel',
    priceMAD: 1500,
    priceRange: '1200 - 2400 MAD',
    category: 'men',
    images: ['/assets/bleu-100.jpg'],
    notes: 'Citrus, Ginger, Sandalwood, Cedar',
    description: 'Elegant, versatile and wearable for day-to-night occasions.'
  }
]

/* src/App.jsx */
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'
import Contact from './pages/Contact'
import Header from './components/Header'
import Footer from './components/Footer'
import { CartProvider } from './state/cart'

export default function App(){
  return (
    <CartProvider>
      <Header />
      <main className="min-h-[60vh]">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/catalog" element={<Catalog/>} />
          <Route path="/product/:id" element={<ProductPage/>} />
          <Route path="/cart" element={<CartPage/>} />
          <Route path="/contact" element={<Contact/>} />
        </Routes>
      </main>
      <Footer />
    </CartProvider>
  )
}

/* src/state/cart.jsx */
import React, { createContext, useContext, useReducer } from 'react'
const CartContext = createContext()

function reducer(state, action){
  switch(action.type){
    case 'add': {
      const found = state.find(i=>i.id===action.item.id)
      if(found) return state.map(i=> i.id===action.item.id ? { ...i, qty: i.qty+1 } : i)
      return [...state, {...action.item, qty: 1}]
    }
    case 'remove': return state.filter(i=>i.id!==action.id)
    case 'clear': return []
    default: return state
  }
}

export function CartProvider({children}){
  const [state, dispatch] = useReducer(reducer, [])
  return <CartContext.Provider value={{state, dispatch}}>{children}</CartContext.Provider>
}
export const useCart = () => useContext(CartContext)

/* src/components/Header.jsx */
import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../state/cart'

export default function Header(){
  const { state } = useCart()
  const count = state.reduce((s,i)=>s+i.qty,0)
  return (
    <header className="bg-white shadow-sm">
      <div className="container flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-white font-bold">RF</div>
          <div>
            <h1 className="text-lg font-bold">Rayane Fragrances</h1>
            <div className="text-xs text-gray-500">Free shipping over 500 MAD</div>
          </div>
        </Link>

        <nav className="flex items-center gap-4">
          <NavLink to="/catalog" className={({isActive})=>isActive? 'text-indigo-600 font-semibold':''}>Catalogue</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <Link to="/cart" className="relative">
            Cart
            <span className="ml-2 inline-block bg-indigo-600 text-white text-xs px-2 py-0.5 rounded-full">{count}</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}

/* src/components/Footer.jsx */
import React from 'react'
export default function Footer(){
  return (
    <footer className="bg-gray-50 border-t mt-12">
      <div className="container py-8 text-sm text-gray-600">
        <div className="flex justify-between">
          <div>© {new Date().getFullYear()} Rayane Fragrances</div>
          <div>Payments: Visa, Mastercard, PayPal</div>
        </div>
      </div>
    </footer>
  )
}

/* src/pages/Home.jsx */
import React from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTS } from '../data/products'

export default function Home(){
  const hero = PRODUCTS[0]
  return (
    <div className="container py-8">
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-4xl font-bold">Discover the best perfumes in Morocco</h2>
          <p className="mt-4 text-gray-600">Curated selection — Originals & Niche. Fast delivery across Morocco.</p>
          <div className="mt-6 flex gap-3">
            <Link to="/catalog" className="px-5 py-3 bg-indigo-600 text-white rounded-lg">Shop catalogue</Link>
            <Link to="/contact" className="px-5 py-3 border rounded-lg">Contact us</Link>
          </div>
        </div>
        <div>
          <img src={hero.images?.[0] || '/assets/placeholder-hero.jpg'} className="rounded-2xl shadow-lg w-full h-96 object-cover" />
        </div>
      </section>

      <section className="mt-12">
        <h3 className="text-2xl font-semibold mb-4">Featured</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map(p=> (
            <article key={p.id} className="bg-white rounded-xl p-4 shadow hover:shadow-lg">
              <img src={p.images?.[0] || '/assets/placeholder.jpg'} className="w-full h-48 object-cover rounded-md" />
              <h4 className="mt-3 font-semibold">{p.title}</h4>
              <p className="text-sm text-gray-500">{p.brand}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-semibold">{p.priceMAD} MAD</span>
                <Link to={`/product/${p.id}`} className="text-indigo-600">View</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

/* src/pages/Catalog.jsx */
import React from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTS } from '../data/products'

export default function Catalog(){
  const [q, setQ] = React.useState('')
  const filtered = PRODUCTS.filter(p=> p.title.toLowerCase().includes(q.toLowerCase()) || p.brand.toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="container py-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Catalogue</h2>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search by name or brand" className="px-4 py-2 border rounded-lg" />
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {filtered.map(p=> (
          <div key={p.id} className="bg-white rounded-xl p-4 shadow">
            <img src={p.images?.[0] || '/assets/placeholder.jpg'} className="w-full h-48 object-cover rounded-md" />
            <h3 className="mt-3 font-semibold">{p.title}</h3>
            <p className="text-sm text-gray-500">{p.brand}</p>
            <div className="mt-3 flex items-center justify-between">
              <span className="font-semibold">{p.priceMAD} MAD</span>
              <Link to={`/product/${p.id}`} className="text-indigo-600 font-medium">Details</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* src/pages/ProductPage.jsx */
import React from 'react'
import { useParams } from 'react-router-dom'
import { PRODUCTS } from '../data/products'
import { useCart } from '../state/cart'

export default function ProductPage(){
  const { id } = useParams()
  const product = PRODUCTS.find(p=>p.id===id)
  const { dispatch } = useCart()
  if(!product) return <div className="container py-10">Product not found</div>
  return (
    <div className="container py-10 grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <img src={product.images?.[0] || '/assets/placeholder.jpg'} className="w-full h-96 object-cover rounded-2xl" />
        <div className="mt-4 text-gray-600">Notes: {product.notes}</div>
        <div className="mt-4">{product.description}</div>
      </div>
      <aside className="bg-white rounded-xl p-6 shadow">
        <h2 className="text-2xl font-bold">{product.title}</h2>
        <div className="text-gray-500">{product.brand}</div>
        <div className="mt-4 font-semibold text-xl">{product.priceMAD} MAD</div>
        <button onClick={()=> dispatch({type:'add', item: product})} className="mt-6 w-full px-4 py-3 rounded-lg bg-indigo-600 text-white">Add to cart</button>
      </aside>
    </div>
  )
}

/* src/pages/CartPage.jsx */
import React from 'react'
import { useCart } from '../state/cart'

export default function CartPage(){
  const { state, dispatch } = useCart()
  const total = state.reduce((s,i)=> s + (i.priceMAD * i.qty), 0)
  return (
    <div className="container py-10">
      <h2 className="text-2xl font-bold">Your cart</h2>
      {state.length===0 ? (
        <p className="mt-4 text-gray-500">Your cart is empty</p>
      ) : (
        <div className="mt-6 grid gap-4">
          {state.map(item=> (
            <div key={item.id} className="flex items-center justify-between bg-white p-4 rounded-lg shadow">
              <div>
                <div className="font-semibold">{item.title}</div>
                <div className="text-sm text-gray-500">{item.brand}</div>
              </div>
              <div className="text-right">
                <div>{item.priceMAD} MAD × {item.qty}</div>
                <div className="mt-2 flex gap-2">
                  <button onClick={()=> dispatch({type:'remove', id: item.id})} className="px-3 py-1 border rounded">Remove</button>
                </div>
              </div>
            </div>
          ))}
          <div className="text-right font-semibold">Total: {total} MAD</div>
        </div>
      )}
    </div>
  )
}

/* src/pages/Contact.jsx */
import React from 'react'
export default function Contact(){
  return (
    <div className="container py-10">
      <h2 className="text-2xl font-bold">Contact</h2>
      <p className="mt-4 text-gray-600">Questions? Write to us: <a href="mailto:hello@rayanefragrances.ma" className="text-indigo-600">hello@rayanefragrances.ma</a></p>
    </div>
  )
}

/* README.md */
# Rayane Fragrances

Professional e-commerce React frontend. Inspired by https://twinfragrance.shop/ — responsive catalog, product pages, cart, and contact page. 

## Quick start
1. `npm install`
2. `npm run dev`

## Deployment
- Push to GitHub and connect to Vercel (auto-deploy), or build and upload `dist` to Netlify.

/* Notes */
- Images live in `/public/assets/` — replace placeholders with real product photos from your sources.
- To import a full Moroccan catalog, provide a CSV (columns: id,title,brand,priceMAD,images,category,description,notes) and I will create an import script.

// End of scaffold
