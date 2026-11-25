import { Routes, Route, useNavigate } from 'react-router-dom'
import Navbar from './components/navbar'
import Beranda from './pages/beranda'
import Katalog from './pages/katalog'
import Counter from './pages/counter'
import DaftarBelanja from './pages/daftarbelanja'
import Payment from './pages/payment'
import Sukses from './pages/sukses'
import Testimoni from './pages/testimoni'
import Tentang from './pages/tentang'

function PaymentPage() {
  const navigate = useNavigate()
  return <Payment onSubmit={() => navigate('/sukses')} />
}

function SuksesPage() {
  const navigate = useNavigate()
  return <Sukses onBack={() => navigate('/payment')} />
}

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/katalog" element={<Katalog />} />
        <Route path="/counter" element={<Counter />} />
        <Route path="/belanja" element={<DaftarBelanja />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/sukses" element={<SuksesPage />} />
        <Route path="/testimoni" element={<Testimoni />} />
        <Route path="/tentang" element={<Tentang />} />
      </Routes>
    </>
  )
}

export default App