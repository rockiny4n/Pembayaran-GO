import { useState } from 'react'
import { Link } from 'react-router-dom'
import { DATA_PC } from '../data/photocards'

// Ganti sesuai akun kamu
const INSTAGRAM = '@jajanbarengkiya'

const LANGKAH = [
  { emoji: '✏️', judul: 'Nyoret item', isi: 'Admin kirim WTS sellkor atau sellchin, lalu rebutan nyoret yang kamu mau.' },
  { emoji: '🧾', judul: 'Hitung total', isi: 'Pilih item yang kamu coret di halaman Hitung Total.' },
  { emoji: '💸', judul: 'Bayar dan kirim bukti', isi: 'Transfer lewat QRIS, ShopeePay, atau BCA, lalu isi form dan upload bukti.' },
  { emoji: '📝', judul: 'Pantau upnotes', isi: 'Admin setor ke seller, lalu upnotes rekap batch di grup WhatsApp dan halaman Upnotes.' },
]

const FAQ = [
  {
    tanya: 'Di mana lihat kabar barangku?',
    jawab: 'Rekap batch ada di halaman Upnotes, dan kabar lengkapnya diupdate admin di grup WhatsApp.',
  },
  {
    tanya: 'Bayarnya lewat apa?',
    jawab: 'Ada tiga pilihan: QRIS, ShopeePay, dan BCA. Detailnya ada di halaman Payment.',
  },
  {
    tanya: 'Kenapa harus isi nama + nomor belakang?',
    jawab: 'Supaya pembayaranmu gampang dicocokkan. Contohnya: Kiya 4684.',
  },
  {
    tanya: 'Bukti pembayaran dikirim ke mana?',
    jawab: 'Upload lewat form di halaman Payment. Jangan lupa jam dan tanggalnya jangan ditutup ya.',
  },
  {
    tanya: 'Kalau barangnya sudah dicoret orang?',
    jawab: 'Sistemnya siapa cepat dia dapat. Kalau sudah dicoret orang lain, berarti barangnya sudah tidak tersedia.',
  },
]

function Tentang() {
  // Index FAQ yang sedang terbuka. null = semuanya tertutup.
  const [terbuka, setTerbuka] = useState(null)

  const toggle = (i) => setTerbuka(terbuka === i ? null : i)

  return (
    <main className="max-w-3xl mx-auto px-5 pt-12 pb-16 space-y-14">
      {/* Hero */}
      <section className="text-center">
        <p className="text-6xl mb-4">🧸</p>
        <h1 className="text-4xl font-extrabold leading-tight mb-3">Jajan Bareng Kiya</h1>
        <p className="text-neutral-600 max-w-md mx-auto mb-6">
          GO photocard ATEEZ dari sellkor dan sellchin. Nyoret dulu, bayar di sini, lalu pantau kabarnya di Upnotes.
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
      </section>

      {/* Angka singkat, dihitung dari data photocard */}
      <section className="grid grid-cols-3 gap-3 text-center">
        <div className="bg-white rounded-xl border border-pink-200 p-4">
          <p className="text-2xl font-extrabold text-pink-500">{DATA_PC.length}</p>
          <p className="text-xs text-neutral-500">Item WTS</p>
        </div>
        <div className="bg-white rounded-xl border border-pink-200 p-4">
          <p className="text-2xl font-extrabold text-pink-500">3</p>
          <p className="text-xs text-neutral-500">Metode bayar</p>
        </div>
        <div className="bg-white rounded-xl border border-pink-200 p-4">
          <p className="text-2xl font-extrabold text-pink-500">
            {DATA_PC.reduce((total, k) => total + k.stok, 0)}
          </p>
          <p className="text-xs text-neutral-500">Total sisa</p>
        </div>
      </section>

      {/* Cara order */}
      <section>
        <h2 className="text-2xl font-extrabold mb-5 text-center">Cara Ikut GO</h2>
        <ol className="grid sm:grid-cols-2 gap-4">
          {LANGKAH.map((l, i) => (
            <li key={l.judul} className="bg-white rounded-xl border border-pink-200 p-5 flex gap-4">
              <span className="text-3xl">{l.emoji}</span>
              <div>
                <p className="text-xs font-bold text-pink-400">LANGKAH {i + 1}</p>
                <p className="font-bold">{l.judul}</p>
                <p className="text-sm text-neutral-600">{l.isi}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ accordion */}
      <section>
        <h2 className="text-2xl font-extrabold mb-5 text-center">Pertanyaan Umum</h2>
        <ul className="space-y-3">
          {FAQ.map((f, i) => (
            <li key={f.tanya} className="bg-white rounded-xl border border-pink-200 overflow-hidden">
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold hover:bg-pink-50 transition"
              >
                {f.tanya}
                <span className="text-pink-500 text-xl">{terbuka === i ? '−' : '+'}</span>
              </button>
              {terbuka === i && (
                <p className="px-5 pb-4 text-sm text-neutral-600">{f.jawab}</p>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Kontak */}
      <section className="text-center bg-white rounded-2xl border border-pink-200 p-8">
        <h2 className="text-xl font-extrabold mb-2">Ada pertanyaan? 💗</h2>
        <p className="text-neutral-600 mb-1">Hubungi kami lewat Instagram</p>
        <p className="font-bold text-pink-500 mb-4">{INSTAGRAM}</p>
        <p className="text-xs text-neutral-400">Dikelola oleh Azkiya Raihana</p>
      </section>
    </main>
  )
}

export default Tentang