import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-pink-200">
      <ul className="max-w-3xl mx-auto px-5 py-3 flex flex-wrap gap-4 text-sm font-semibold text-neutral-600">
        <li><Link to="/" className="hover:text-pink-500">Beranda</Link></li>
        <li><Link to="/katalog" className="hover:text-pink-500">Katalog</Link></li>
        <li><Link to="/counter" className="hover:text-pink-500">Counter</Link></li>
        <li><Link to="/belanja" className="hover:text-pink-500">Wishlist</Link></li>
        <li><Link to="/payment" className="hover:text-pink-500">Payment</Link></li>
        <li><Link to="/testimoni" className="hover:text-pink-500">Testimoni</Link></li>
        <li><Link to="/tentang" className="hover:text-pink-500">Tentang</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar