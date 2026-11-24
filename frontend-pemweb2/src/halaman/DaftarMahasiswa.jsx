import { useEffect, useState } from 'react'
import { ambilDaftarMahasiswa, hapusMahasiswa } from '../api/layananMahasiswa'

export default function DaftarMahasiswa() {
  const [daftar, setDaftar] = useState([])
  const [meta, setMeta] = useState(null)
  const [halaman, setHalaman] = useState(1)
  const [cari, setCari] = useState('')
  const [muatUlang, setMuatUlang] = useState(0)
  const [sedangMemuat, setSedangMemuat] = useState(false)
  const [pesanGalat, setPesanGalat] = useState('')
  const [pesanInfo, setPesanInfo] = useState('')
  const [idDihapus, setIdDihapus] = useState(null)

  useEffect(() => {
    let dibatalkan = false

    async function muatData() {
      setSedangMemuat(true)
      setPesanGalat('')

      try {
        const hasil = await ambilDaftarMahasiswa({
          halaman: halaman,
          cari: cari,
          per_halaman: 10,
        })

        if (dibatalkan === false) {
          setDaftar(hasil.data || [])
          setMeta(hasil.meta || null)
        }
      } catch (galat) {
        if (dibatalkan === false) {
          setPesanGalat(galat.response?.data?.pesan || 'Gagal memuat data mahasiswa')
        }
      } finally {
        if (dibatalkan === false) {
          setSedangMemuat(false)
        }
      }
    }

    const penunda = setTimeout(muatData, 400)

    return () => {
      dibatalkan = true
      clearTimeout(penunda)
    }
  }, [halaman, cari, muatUlang])

  async function tanganiHapus(mahasiswa) {
    const yakin = window.confirm(
      `Hapus mahasiswa ${mahasiswa.nama} (${mahasiswa.nim})? Tindakan ini tidak dapat dibatalkan.`
    )

    if (yakin === false) {
      return
    }

    setPesanInfo('')
    setPesanGalat('')
    setIdDihapus(mahasiswa.id)

    try {
      await hapusMahasiswa(mahasiswa.id)

      setDaftar(daftar.filter((item) => item.id !== mahasiswa.id))
      setPesanInfo(`Mahasiswa ${mahasiswa.nama} berhasil dihapus`)

      if (daftar.length === 1 && halaman > 1) {
        setHalaman(halaman - 1)
      } else {
        setMuatUlang(muatUlang + 1)
      }
    } catch (galat) {
      setPesanGalat(galat.response?.data?.pesan || 'Gagal menghapus data mahasiswa')
    } finally {
      setIdDihapus(null)
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: '40px auto' }}>
      <h1>Daftar Mahasiswa</h1>

      <input
        type="search"
        placeholder="Cari nama atau NIM"
        value={cari}
        onChange={(peristiwa) => {
          setHalaman(1)
          setCari(peristiwa.target.value)
        }}
      />

      {pesanInfo && <p style={{ color: 'green' }}>{pesanInfo}</p>}
      {sedangMemuat && <p>Memuat data...</p>}
      {pesanGalat && <p style={{ color: 'crimson' }}>{pesanGalat}</p>}
      {sedangMemuat === false && daftar.length === 0 && <p>Data tidak ditemukan</p>}

      <table border="1" cellPadding="8" style={{ width: '100%', marginTop: 16 }}>
        <thead>
          <tr>
            <th>NIM</th>
            <th>Nama</th>
            <th>Angkatan</th>
            <th>IPK</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {daftar.map((mahasiswa) => (
            <tr key={mahasiswa.id}>
              <td>{mahasiswa.nim}</td>
              <td>{mahasiswa.nama}</td>
              <td>{mahasiswa.angkatan}</td>
              <td>{mahasiswa.ipk}</td>
              <td>
                <button
                  onClick={() => tanganiHapus(mahasiswa)}
                  disabled={idDihapus === mahasiswa.id}
                >
                  {idDihapus === mahasiswa.id ? 'Menghapus...' : 'Hapus'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {meta && (
        <div style={{ marginTop: 16 }}>
          <button onClick={() => setHalaman(halaman - 1)} disabled={halaman <= 1}>
            Sebelumnya
          </button>
          <span style={{ margin: '0 12px' }}>
            Halaman {meta.halaman} dari {meta.total_halaman}
          </span>
          <button
            onClick={() => setHalaman(halaman + 1)}
            disabled={meta.halaman >= meta.total_halaman}
          >
            Berikutnya
          </button>
        </div>
      )}
    </div>
  )
}