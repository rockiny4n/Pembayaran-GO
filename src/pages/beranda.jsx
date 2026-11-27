import { Link } from 'react-router-dom'

function Beranda() {
  return (
    <main className="max-w-xl mx-auto px-5 pt-12 pb-10 text-center">
      <img
        src={`${import.meta.env.BASE_URL}beranda.jpg`}
        alt="Ilustrasi beranda Jajan Bareng Kiya"
        className="w-24 h-24 mx-auto mb-4 object-contain"
      />

      <h1 className="text-4xl font-extrabold leading-tight mb-3">Jajan Bareng Kiya</h1>
      <p className="text-neutral-600 mb-8">
        WTS photocard ATEEZ dari sellkor dan sellchin. Coret dulu di GO whatsapp, baru bayar di sini.
      </p>

      <div className="flex justify-center gap-3">
        <Link
          to="/katalog"
          className="bg-pink-500 text-white font-bold rounded-xl px-6 py-3 hover:bg-pink-600 active:scale-95 transition"
        >
          Lihat WTS
        </Link>
        <Link
          to="/payment"
          className="bg-black text-white font-bold rounded-xl px-6 py-3 hover:bg-neutral-700 active:scale-95 transition"
        >
          Bayar
        </Link>
      </div>
    </main>
  )
}

export default Beranda