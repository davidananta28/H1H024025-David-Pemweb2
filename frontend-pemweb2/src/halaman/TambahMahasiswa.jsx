import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { simpanMahasiswa } from '../api/layananMahasiswa'
import { ekstrakGalat } from '../api/galat'

const NILAI_AWAL = {
  program_studi_id: '',
  nim: '',
  nama: '',
  email: '',
  angkatan: '',
  ipk: '',
  aktif: true,
}

const KOLOM = [
  { nama: 'program_studi_id', label: 'ID Program Studi', tipe: 'number' },
  { nama: 'nim', label: 'NIM', tipe: 'text' },
  { nama: 'nama', label: 'Nama', tipe: 'text' },
  { nama: 'email', label: 'Email', tipe: 'email' },
  { nama: 'angkatan', label: 'Angkatan', tipe: 'number' },
  { nama: 'ipk', label: 'IPK', tipe: 'number', langkah: '0.01' },
]

export default function TambahMahasiswa() {
  const [isian, setIsian] = useState(NILAI_AWAL)
  const [galatField, setGalatField] = useState({})
  const [pesanGalat, setPesanGalat] = useState('')
  const [sedangMemuat, setSedangMemuat] = useState(false)
  const navigasi = useNavigate()

  function ubahIsian(peristiwa) {
    const { name, value, type, checked } = peristiwa.target
    setIsian({ ...isian, [name]: type === 'checkbox' ? checked : value })
  }

  async function tanganiKirim(peristiwa) {
    peristiwa.preventDefault()
    setPesanGalat('')
    setGalatField({})
    setSedangMemuat(true)

    const data = {
      program_studi_id: Number(isian.program_studi_id),
      nim: isian.nim,
      nama: isian.nama,
      email: isian.email,
      angkatan: Number(isian.angkatan),
      ipk: Number(isian.ipk),
      aktif: isian.aktif,
    }

    try {
      const hasil = await simpanMahasiswa(data)
      navigasi('/mahasiswa', {
        state: { pesan: hasil.pesan || 'Mahasiswa berhasil ditambahkan' },
      })
    } catch (galat) {
      const rincian = ekstrakGalat(galat)
      setPesanGalat(rincian.pesan)
      setGalatField(rincian.perField)
    } finally {
      setSedangMemuat(false)
    }
  }

  return (
    <div style={{ maxWidth: 480, margin: '40px auto' }}>
      <h1>Tambah Mahasiswa</h1>
      {pesanGalat && <p style={{ color: 'crimson' }}>{pesanGalat}</p>}

      <form onSubmit={tanganiKirim} noValidate>
        {KOLOM.map((kolom) => (
          <div key={kolom.nama} style={{ marginBottom: 12 }}>
            <label htmlFor={kolom.nama}>{kolom.label}</label>
            <br />
            <input
              id={kolom.nama}
              name={kolom.nama}
              type={kolom.tipe}
              step={kolom.langkah}
              value={isian[kolom.nama]}
              onChange={ubahIsian}
              style={{ width: '100%' }}
            />
            {galatField[kolom.nama] && (
              <div style={{ color: 'crimson', fontSize: 14 }}>
                {galatField[kolom.nama]}
              </div>
            )}
          </div>
        ))}

        <div style={{ marginBottom: 12 }}>
          <label>
            <input
              name="aktif"
              type="checkbox"
              checked={isian.aktif}
              onChange={ubahIsian}
            />{' '}
            Aktif
          </label>
        </div>

        <button type="submit" disabled={sedangMemuat}>
          {sedangMemuat ? 'Menyimpan' : 'Simpan'}
        </button>{' '}
        <Link to="/mahasiswa">Batal</Link>
      </form>
    </div>
  )
}