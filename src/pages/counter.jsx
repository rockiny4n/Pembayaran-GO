import { useState } from 'react'
import { Link } from 'react-router-dom'
import { DATA_PC } from '../data/photocards'

function Counter() {
  // keranjang = objek { idPhotocard: jumlah }, contoh: { 5: 1, 6: 2 }
  const [keranjang, setKeranjang] = useState({})
  const [tersalin, setTersalin] = useState(false)

  // Tambah/kurang jumlah satu photocard (delta = +1 atau -1), dibatasi 0 sampai stok
  const ubah = (id, stok, delta) => {
    setKeranjang((prev) => {
      const baru = Math.min(stok, Math.max(0, (prev[id] || 0) + delta))
      return { ...prev, [id]: baru }
    })
  }

  // Bukan state: semua ini dihitung ulang dari `keranjang` setiap render
  const dipesan = DATA_PC.filter((k) => (keranjang[k.id] || 0) > 0)
  const totalPcs = dipesan.reduce((t, k) => t + keranjang[k.id], 0)
  const totalHarga = dipesan.reduce((t, k) => t + keranjang[k.id] * k.harga, 0)
  const ringkasan = dipesan
    .map((k) => `${k.member} (${k.tipe}) x${keranjang[k.id]}`)
    .join(', ')

  const salin = async () => {
    try {
      await navigator.clipboard.writeText(ringkasan)
      setTersalin(true)
      setTimeout(() => setTersalin(false), 2000)
    } catch {
      alert('Gagal menyalin, salin manual ya.')
    }
  }

  return (
    <main className="max-w-2xl mx-auto px-5 pt-12 pb-16">
      <h1 className="text-3xl font-extrabold mb-2">Hitung Total Bayar 🧾</h1>
      <p className="text-neutral-500 mb-8">Pilih item yang kamu coret dan jumlahnya, boleh lebih dari satu.</p>

      <ul className="space-y-3 mb-10">
        {DATA_PC.map((k) => {
          const jumlah = keranjang[k.id] || 0
          const habis = k.stok === 0
          return (
            <li
              key={k.id}
              className="flex items-center gap-4 bg-white rounded-xl border border-pink-200 p-3"
            >
              <div className="w-14 h-20 shrink-0 rounded-lg overflow-hidden bg-pink-100 flex items-center justify-center text-2xl">
                {k.foto ? (
                  <img src={k.foto} alt={k.member} className="w-full h-full object-cover" />
                ) : (
                  k.emoji
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-bold">{k.member}</p>
                <p className="text-xs text-neutral-500 truncate">{k.tipe} • {k.album}</p>
                <p className="text-sm font-semibold">Rp {k.harga.toLocaleString('id-ID')}</p>
                <p className={'text-xs ' + (habis ? 'text-red-500' : 'text-neutral-400')}>
                  {habis ? 'Sudah dicoret' : 'Sisa: ' + k.stok}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => ubah(k.id, k.stok, -1)}
                  disabled={jumlah === 0}
                  className="w-9 h-9 rounded-full bg-white border border-pink-200 text-xl font-bold hover:bg-pink-100 active:scale-95 transition disabled:opacity-40"
                >
                  −
                </button>
                <span className="w-6 text-center font-bold">{jumlah}</span>
                <button
                  onClick={() => ubah(k.id, k.stok, 1)}
                  disabled={habis || jumlah >= k.stok}
                  className="w-9 h-9 rounded-full bg-pink-500 text-white text-xl font-bold hover:bg-pink-600 active:scale-95 transition disabled:opacity-40"
                >
                  +
                </button>
              </div>
            </li>
          )
        })}
      </ul>

      {/* Ringkasan */}
      <section className="bg-white rounded-2xl border border-pink-200 p-6">
        <h2 className="text-xl font-extrabold mb-4">Ringkasan</h2>

        {dipesan.length === 0 ? (
          <p className="text-neutral-500">Belum ada item yang dipilih.</p>
        ) : (
          <>
            <ul className="space-y-2 mb-4 text-sm">
              {dipesan.map((k) => (
                <li key={k.id} className="flex justify-between gap-4">
                  <span>
                    {k.member} ({k.tipe}) x{keranjang[k.id]}
                  </span>
                  <span className="font-semibold">
                    Rp {(keranjang[k.id] * k.harga).toLocaleString('id-ID')}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex justify-between border-t border-pink-100 pt-4 mb-6">
              <span className="font-bold">Total ({totalPcs} pcs)</span>
              <span className="text-xl font-extrabold text-pink-500">
                Rp {totalHarga.toLocaleString('id-ID')}
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={salin}
                className="border border-pink-300 text-pink-500 font-semibold rounded-xl px-4 py-2 hover:bg-pink-50 active:scale-95 transition"
              >
                {tersalin ? 'Tersalin ✓' : 'Salin pesanan'}
              </button>
              <Link
                to="/payment"
                state={{ barang: ringkasan, total: totalHarga }}
                className="bg-black text-white font-bold rounded-xl px-5 py-2 hover:bg-neutral-700 active:scale-95 transition"
              >
                Lanjut bayar →
              </Link>
              <button
                onClick={() => setKeranjang({})}
                className="text-sm text-neutral-500 underline hover:text-pink-500"
              >
                Kosongkan
              </button>
            </div>
          </>
        )}
      </section>
    </main>
  )
}

export default Counter