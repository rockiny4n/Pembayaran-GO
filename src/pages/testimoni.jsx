import { useState, useEffect } from 'react'

const modul = import.meta.glob('../assets/review/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
})
const FOTO_REVIEW = Object.values(modul)

function Testimoni() {
  // --- Bagian API dummy (useEffect) ---
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // [] = cuma sekali saat halaman pertama dibuka
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/comments?_limit=6')
      .then((res) => {
        if (!res.ok) throw new Error('Gagal mengambil data')
        return res.json()
      })
      .then((hasil) => setData(hasil))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  // --- Bagian foto review (useState) ---
  // Menyimpan foto mana yang sedang dibuka besar. null = tidak ada.
  const [dibuka, setDibuka] = useState(null)

  return (
    <main className="max-w-3xl mx-auto px-5 pt-12 pb-10">
      <h1 className="text-3xl font-extrabold mb-2">Testimoni 💬</h1>
      <p className="text-neutral-500 mb-8">Review dari pembeli di Shopee. Klik foto untuk memperbesar.</p>

      {FOTO_REVIEW.length === 0 ? (
        <p className="text-neutral-500 mb-10">
          Belum ada foto review. Taruh screenshot di folder <code>src/assets/review/</code>.
        </p>
      ) : (
        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-12">
          {FOTO_REVIEW.map((src, i) => (
            <li key={src}>
              <button onClick={() => setDibuka(src)} className="block w-full">
                <img
                  src={src}
                  alt={'Review pembeli ' + (i + 1)}
                  className="w-full rounded-xl border border-pink-200 hover:opacity-90 transition"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Tampilan foto besar: muncul hanya kalau `dibuka` ada isinya */}
      {dibuka && (
        <div
          onClick={() => setDibuka(null)}
          className="fixed inset-0 z-30 bg-black/70 flex items-center justify-center p-5 cursor-zoom-out"
        >
          <img src={dibuka} alt="Review diperbesar" className="max-h-full max-w-full rounded-xl" />
        </div>
      )}
    </main>
  )
}

export default Testimoni