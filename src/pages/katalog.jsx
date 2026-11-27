import { useState, useEffect } from 'react'
import { DATA_PC } from '../data/photocards'


const TIPE = ['Semua', 'Album PC', 'POB', 'Lucky Draw']
const TUTUP_GO = '30 November 2026'

function Katalog() {
  const [kartu, setKartu] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('Semua')

  // useEffect jalan SETELAH halaman tampil.
  // Dependency array [] = hanya sekali, saat komponen pertama kali muncul.
  useEffect(() => {
    // setTimeout meniru delay ambil data dari server
    const timer = setTimeout(() => {
      setKartu(DATA_PC)
      setLoading(false)
    }, 1000)

    // Cleanup: dijalankan kalau komponen ditutup sebelum timer selesai
    return () => clearTimeout(timer)
  }, [])

  // Hasil turunan dari state `kartu` dan `filter`, nggak perlu state sendiri
  const tampil = filter === 'Semua' ? kartu : kartu.filter((k) => k.tipe === filter)

  return (
    <main className="max-w-3xl mx-auto px-5 pt-12 pb-10">
      <h1 className="text-3xl font-extrabold mb-2">WTS 💌</h1>
      <p className="text-neutral-500 mb-6">
        WTS dari sellkor dan sellchin. Coret dulu GO whatsapp, baru bayar di sini.{TUTUP_GO && ' Close coret: ' + TUTUP_GO + '.'}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {TIPE.map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={
              'px-4 py-1.5 rounded-full text-sm font-semibold border transition ' +
              (filter === t
                ? 'bg-pink-500 text-white border-pink-500'
                : 'bg-white text-neutral-600 border-pink-200 hover:bg-pink-100')
            }
          >
            {t}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-neutral-500">Memuat WTS... ⏳</p>
      ) : (
        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {tampil.map((k) => (
            <li key={k.id} className="bg-white rounded-xl border border-pink-200 overflow-hidden">
              <div className="aspect-[2/3] bg-pink-100">
                {k.foto ? (
                  <img src={k.foto} alt={k.member} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-6xl">
                    {k.emoji}
                  </div>
                )}
              </div>
              <div className="p-3">
                <p className="font-bold">{k.member}</p>
                <p className="text-xs text-neutral-500">{k.grup} • {k.album}</p>
                <p className="text-xs text-pink-500 mb-1">{k.tipe}</p>
                <p className="font-bold text-sm">Rp {k.harga.toLocaleString('id-ID')}</p>
                <p className={'text-xs ' + (k.stok === 0 ? 'text-red-500' : 'text-neutral-400')}>
                  {k.stok === 0 ? 'Sudah dicoret' : 'Sisa: ' + k.stok}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default Katalog