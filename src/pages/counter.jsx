import { useState } from 'react'
import { DATA_PC } from '../data/photocards'


function Counter() {
  // State 1: id photocard yang dipilih. State 2: jumlah yang dipesan.
  const [pilihId, setPilihId] = useState(DATA_PC[0].id)
  const [jumlah, setJumlah] = useState(1)

  // Bukan state: dihitung ulang dari `pilihId` setiap render
  const item = DATA_PC.find((d) => d.id === pilihId)
  const habis = item.stok === 0

  const ganti = (e) => {
    setPilihId(Number(e.target.value))
    setJumlah(1) // pindah photocard -> jumlah balik ke 1
  }

  return (
    <main className="max-w-xl mx-auto px-5 pt-12 pb-10 text-center">
      <h1 className="text-3xl font-extrabold mb-6">Hitung Pesanan 🧾</h1>

      <select
        value={pilihId}
        onChange={ganti}
        className="w-full border border-neutral-300 rounded-xl px-4 py-3 shadow bg-white mb-2 focus:outline-none focus:border-black"
      >
        {DATA_PC.map((d) => (
          <option key={d.id} value={d.id}>
            {d.member} - {d.tipe} • {d.album}
          </option>
        ))}
      </select>

      <p className="text-neutral-500 mb-1">
        Rp {item.harga.toLocaleString('id-ID')} / pcs
      </p>
      <p className={'text-sm mb-8 ' + (habis ? 'text-red-500' : 'text-neutral-400')}>
        {habis ? 'Sold out' : 'Stok: ' + item.stok}
      </p>

      <div className="flex items-center justify-center gap-6 mb-6">
        <button
          onClick={() => setJumlah((prev) => Math.max(1, prev - 1))}
          disabled={habis}
          className="w-12 h-12 rounded-full bg-white border border-pink-200 text-2xl font-bold hover:bg-pink-100 active:scale-95 transition disabled:opacity-40"
        >
          −
        </button>

        <span className="text-5xl font-extrabold w-20">{habis ? 0 : jumlah}</span>

        <button
          onClick={() => setJumlah((prev) => Math.min(item.stok, prev + 1))}
          disabled={habis || jumlah >= item.stok}
          className="w-12 h-12 rounded-full bg-pink-500 text-white text-2xl font-bold hover:bg-pink-600 active:scale-95 transition disabled:opacity-40"
        >
          +
        </button>
      </div>

      <p className="text-xl font-bold mb-6">
        Total: Rp {(habis ? 0 : jumlah * item.harga).toLocaleString('id-ID')}
      </p>

      <button
        onClick={() => setJumlah(1)}
        className="text-sm text-neutral-500 underline hover:text-pink-500"
      >
        Reset jumlah
      </button>
    </main>
  )
}

export default Counter