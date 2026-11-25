import { useState } from 'react'

function DaftarBelanja() {
  // State 1: daftar wishlist (array of object). State 2: isi kotak input.
  const [items, setItems] = useState([
    { id: 1, nama: 'Hongjoong - Golden Hour: Part.1 (Album PC)', selesai: false },
    { id: 2, nama: 'San - The World EP.Fin: Will (POB)', selesai: true },
  ])
  const [teks, setTeks] = useState('')

  const tambah = (e) => {
    e.preventDefault()
    if (teks.trim() === '') return
    // Jangan ubah array lama langsung; bikin array baru pakai spread (...)
    setItems([...items, { id: Date.now(), nama: teks.trim(), selesai: false }])
    setTeks('')
  }

  const hapus = (id) => {
    setItems(items.filter((item) => item.id !== id))
  }

  const centang = (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, selesai: !item.selesai } : item
      )
    )
  }

  return (
    <main className="max-w-xl mx-auto px-5 pt-12 pb-10">
      <h1 className="text-3xl font-extrabold mb-2">Wishlist Photocard 💗</h1>
      <p className="text-neutral-500 mb-6">Centang kalau sudah dapat.</p>

      <form onSubmit={tambah} className="flex gap-2 mb-6">
        <input
          value={teks}
          onChange={(e) => setTeks(e.target.value)}
          placeholder="Contoh: Yunho - Spin Off (POB)"
          className="flex-1 border border-neutral-300 rounded-xl px-4 py-3 shadow focus:outline-none focus:border-black"
        />
        <button className="bg-black text-white font-bold rounded-xl px-5 hover:bg-neutral-700 active:scale-95 transition">
          Tambah
        </button>
      </form>

      {items.length === 0 && <p className="text-neutral-500">Wishlist masih kosong.</p>}

      <ul className="space-y-3">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex items-center gap-3 bg-white rounded-xl border border-pink-200 px-4 py-3"
          >
            <input
              type="checkbox"
              checked={item.selesai}
              onChange={() => centang(item.id)}
              className="w-5 h-5 accent-pink-500"
            />
            <span className={'flex-1 ' + (item.selesai ? 'line-through text-neutral-400' : '')}>
              {item.nama}
            </span>
            <button
              onClick={() => hapus(item.id)}
              className="text-sm text-pink-500 hover:text-pink-700"
            >
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default DaftarBelanja