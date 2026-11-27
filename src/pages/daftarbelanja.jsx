import { useState } from 'react'
import { UPNOTES } from '../data/upnotes'

// Password mode admin. GANTI sesuai maumu.
// Catatan: ini bukan pengaman sungguhan, karena password-nya ikut ada di kode website.
const ADMIN_PASSWORD = 'jajanbarengkiya'

const rupiah = (n) => n.toLocaleString('id-ID')
const jumlah = (entri) => entri.reduce((t, e) => t + e.harga, 0)

const input =
  'border border-neutral-300 rounded-xl px-4 py-3 shadow focus:outline-none focus:border-black'

/* ---------- Tampilan pengumuman (untuk pembeli, hanya lihat) ---------- */
function Pengumuman() {
  const [cari, setCari] = useState('')
  const kata = cari.trim().toLowerCase()

  // Setiap batch: simpan nomor asli, total, lalu saring sesuai kata pencarian
  const tampil = UPNOTES.map((b) => ({
    ...b,
    total: jumlah(b.entri),
    entri: b.entri
      .map((e, i) => ({ ...e, no: i + 1 }))
      .filter(
        (e) =>
          kata === '' ||
          e.nama.toLowerCase().includes(kata) ||
          e.barang.toLowerCase().includes(kata)
      ),
  })).filter((b) => b.entri.length > 0)

  return (
    <>
      <input
        value={cari}
        onChange={(e) => setCari(e.target.value)}
        placeholder="Cari namamu atau kode barang..."
        className={input + ' w-full mb-6'}
      />

      {tampil.length === 0 && (
        <p className="text-neutral-500">Nggak ketemu. Coba cek ejaan namamu ya.</p>
      )}

      <div className="space-y-6">
        {tampil.map((b) => (
          <section key={b.id} className="bg-white rounded-2xl border border-pink-200 p-6">
            <h2 className="text-xl font-extrabold">{b.batch}</h2>
            <p className="text-sm text-neutral-500 mb-4">{b.judul}</p>

            <ol className="space-y-2 mb-4">
              {b.entri.map((e) => (
                <li key={e.no} className="flex gap-3 text-sm">
                  <span className="text-pink-400 font-bold w-6">{e.no}.</span>
                  <span className="flex-1">
                    <span className="font-semibold">@{e.nama}</span> - {e.barang}
                  </span>
                  <span className="font-semibold">{rupiah(e.harga)}</span>
                </li>
              ))}
            </ol>

            {kata === '' && (
              <p className="text-right text-sm font-bold border-t border-pink-100 pt-3">
                Total batch: <span className="text-pink-500">Rp {rupiah(b.total)}</span>
              </p>
            )}
            {b.catatan && <p className="mt-3 text-sm text-neutral-600">📌 {b.catatan}</p>}
          </section>
        ))}
      </div>
    </>
  )
}

/* ---------- Editor (untuk admin, susun upnotes lalu salin ke WhatsApp / website) ---------- */
function Editor() {
  const awal = UPNOTES[0]
  const [batch, setBatch] = useState(awal ? awal.batch : '')
  const [judul, setJudul] = useState(awal ? awal.judul : '')
  const [entri, setEntri] = useState(
    awal ? awal.entri.map((e, i) => ({ ...e, id: i + 1 })) : []
  )
  const [nama, setNama] = useState('')
  const [barang, setBarang] = useState('')
  const [harga, setHarga] = useState('')
  const [tersalin, setTersalin] = useState('') // '' | 'wa' | 'kode'
  // id batch yang sedang diedit (null = batch baru)
  const [idMuat, setIdMuat] = useState(awal ? awal.id : null)
  const [catatan, setCatatan] = useState(awal ? awal.catatan || '' : '')

  const tambah = (e) => {
    e.preventDefault()
    const angka = Number(harga)
    if (nama.trim() === '' || barang.trim() === '' || !angka) return
    // Bikin array baru pakai spread, jangan ubah array lama langsung
    setEntri([...entri, { id: Date.now(), nama: nama.trim(), barang: barang.trim(), harga: angka }])
    setNama('')
    setBarang('')
    setHarga('')
  }

  const hapus = (id) => setEntri(entri.filter((e) => e.id !== id))

  // Kosongkan semuanya untuk mulai batch baru
  const batchBaru = () => {
    setIdMuat(null)
    setBatch('')
    setJudul('')
    setCatatan('')
    setEntri([])
  }

  // Muat batch lama dari upnotes.js supaya bisa diedit
  const muat = (e) => {
    const b = UPNOTES.find((x) => String(x.id) === e.target.value)
    if (!b) return
    setIdMuat(b.id)
    setBatch(b.batch)
    setJudul(b.judul)
    setCatatan(b.catatan || '')
    setEntri(b.entri.map((x, i) => ({ ...x, id: i + 1 })))
  }

  // Teks untuk grup WhatsApp
  const teksWA = () =>
    `${batch}\n\n${judul}\n` +
    entri.map((e, i) => `${i + 1}. @${e.nama} - ${e.barang} ${rupiah(e.harga)}`).join('\n') +
    (catatan ? `\n\n📌 ${catatan}` : '')

  // Kode untuk ditempel di src/data/upnotes.js supaya batch ini tampil di website
  const teksKode = () =>
    `  {\n` +
    `    id: ${idMuat ?? Date.now()},\n` +
    `    batch: ${JSON.stringify(batch)},\n` +
    `    judul: ${JSON.stringify(judul)},\n` +
    `    catatan: ${JSON.stringify(catatan)},\n` +
    `    entri: [\n` +
    entri
      .map(
        (e) =>
          `      { nama: ${JSON.stringify(e.nama)}, barang: ${JSON.stringify(e.barang)}, harga: ${e.harga} },`
      )
      .join('\n') +
    `\n    ],\n  },`

  const salinKe = async (isi, jenis) => {
    try {
      await navigator.clipboard.writeText(isi)
      setTersalin(jenis)
      setTimeout(() => setTersalin(''), 2000)
    } catch {
      alert('Gagal menyalin, salin manual ya.')
    }
  }

  return (
    <>
      <div className="space-y-2 mb-6">
        <select
          value={idMuat ?? ''}
          onChange={muat}
          className={input + ' w-full bg-white'}
        >
          <option value="" disabled>Muat batch yang sudah ada untuk diedit...</option>
          {UPNOTES.map((b) => (
            <option key={b.id} value={b.id}>
              {b.batch} - {b.judul}
            </option>
          ))}
        </select>
        <input
          value={batch}
          onChange={(e) => setBatch(e.target.value)}
          placeholder="Nama batch (contoh: BATCH 2 KR)"
          className={input + ' w-full font-bold'}
        />
        <input
          value={judul}
          onChange={(e) => setJudul(e.target.value)}
          placeholder="Judul / jenis barang"
          className={input + ' w-full'}
        />
        <input
          value={catatan}
          onChange={(e) => setCatatan(e.target.value)}
          placeholder="Catatan admin (opsional)"
          className={input + ' w-full'}
        />
      </div>

      {entri.length === 0 && <p className="text-neutral-500 mb-4">Belum ada rekap.</p>}

      <ol className="space-y-3 mb-4">
        {entri.map((e, i) => (
          <li
            key={e.id}
            className="flex items-center gap-3 bg-white rounded-xl border border-pink-200 px-4 py-3"
          >
            <span className="text-pink-400 font-bold w-6">{i + 1}.</span>
            <span className="flex-1">
              <span className="font-semibold">@{e.nama}</span> - {e.barang}
            </span>
            <span className="font-semibold">{rupiah(e.harga)}</span>
            <button onClick={() => hapus(e.id)} className="text-sm text-pink-500 hover:text-pink-700">
              Hapus
            </button>
          </li>
        ))}
      </ol>

      <p className="text-right font-bold mb-8">
        Total: <span className="text-pink-500">Rp {rupiah(jumlah(entri))}</span>
      </p>

      <form onSubmit={tambah} className="grid grid-cols-2 gap-2 mb-6">
        <input value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama pembeli" className={input} />
        <input value={barang} onChange={(e) => setBarang(e.target.value)} placeholder="Barang (HJ, SH, ...)" className={input} />
        <input
          value={harga}
          onChange={(e) => setHarga(e.target.value)}
          placeholder="Harga (22500)"
          inputMode="numeric"
          className={input}
        />
        <button className="bg-black text-white font-bold rounded-xl px-5 hover:bg-neutral-700 active:scale-95 transition">
          Tambah
        </button>
      </form>

      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={() => salinKe(teksWA(), 'wa')}
          className="border border-pink-300 text-pink-500 font-semibold rounded-xl px-5 py-2 hover:bg-pink-50 active:scale-95 transition"
        >
          {tersalin === 'wa' ? 'Tersalin ✓' : 'Salin untuk WhatsApp'}
        </button>
        <button
          onClick={() => salinKe(teksKode(), 'kode')}
          className="border border-pink-300 text-pink-500 font-semibold rounded-xl px-5 py-2 hover:bg-pink-50 active:scale-95 transition"
        >
          {tersalin === 'kode' ? 'Tersalin ✓' : 'Salin kode website'}
        </button>
        <button
          onClick={batchBaru}
          className="text-sm text-neutral-500 underline hover:text-pink-500"
        >
          Batch baru (kosongkan)
        </button>
      </div>

      <div className="bg-white rounded-xl border border-pink-200 p-4 text-sm text-neutral-600">
        <p className="font-bold mb-1">Cara tampilkan di website:</p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Klik <b>Salin kode website</b>.</li>
          <li>
            Buka <code>src/data/upnotes.js</code>.{' '}
            <b>Batch baru:</b> tempel tepat di bawah <code>export const UPNOTES = [</code>.{' '}
            <b>Edit batch lama:</b> hapus blok batch itu, lalu tempel kode ini di tempatnya.
          </li>
          <li>Simpan, lalu <code>git push</code>.</li>
        </ol>
      </div>
    </>
  )
}

/* ---------- Halaman ---------- */
function DaftarBelanja() {
  // false = tampilan pengumuman biasa, true = tampilan admin
  const [admin, setAdmin] = useState(false)
  const [tanya, setTanya] = useState(false) // kotak password sedang tampil?
  const [pass, setPass] = useState('')
  const [salah, setSalah] = useState(false)

  const klikToggle = () => {
    if (admin) {
      setAdmin(false) // keluar dari mode admin
      return
    }
    setTanya(!tanya)
    setPass('')
    setSalah(false)
  }

  const masuk = (e) => {
    e.preventDefault()
    if (pass === ADMIN_PASSWORD) {
      setAdmin(true)
      setTanya(false)
      setPass('')
      setSalah(false)
    } else {
      setSalah(true)
    }
  }

  return (
    <main className="max-w-xl mx-auto px-5 pt-12 pb-16">
      <div className="flex items-start justify-between gap-4 mb-2">
        <h1 className="text-3xl font-extrabold">Upnotes 📝</h1>
        <button
          onClick={klikToggle}
          className="text-xs text-neutral-400 hover:text-pink-500 underline shrink-0 mt-3"
        >
          {admin ? 'Keluar' : 'Mode admin'}
        </button>
      </div>

      <p className="text-neutral-500 mb-6">
        {admin
          ? 'Mode admin: susun upnotes, lalu salin untuk ditempel di grup WhatsApp.'
          : 'Pengumuman rekap batch dari admin. Cari namamu di bawah.'}
      </p>

      {tanya && !admin && (
        <form onSubmit={masuk} className="flex gap-2 mb-2">
          <input
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            placeholder="Password admin"
            autoFocus
            className={input + ' flex-1'}
          />
          <button className="bg-black text-white font-bold rounded-xl px-5 hover:bg-neutral-700 active:scale-95 transition">
            Masuk
          </button>
        </form>
      )}
      {salah && <p className="text-sm text-red-500 mb-4">Password salah.</p>}
      {tanya && !admin && <div className="mb-4" />}

      {admin ? <Editor /> : <Pengumuman />}
    </main>
  )
}

export default DaftarBelanja