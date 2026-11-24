const PETA_FIELD_FIBER = {
  ProgramStudiID: 'program_studi_id',
  Nim: 'nim',
  Nama: 'nama',
  Email: 'email',
  Angkatan: 'angkatan',
  Ipk: 'ipk',
}

export function ekstrakGalat(galat) {
  const hasil = { pesan: 'Terjadi kesalahan pada permintaan', perField: {} }

  if (!galat.response) {
    hasil.pesan = 'Tidak dapat menghubungi server'
    return hasil
  }

  const data = galat.response.data || {}
  hasil.pesan = data.pesan || data.message || hasil.pesan

  // Format Fiber: galat = [{ field, pesan }]
  if (Array.isArray(data.galat)) {
    data.galat.forEach((item) => {
      const nama = PETA_FIELD_FIBER[item.field] || item.field.toLowerCase()
      hasil.perField[nama] = item.pesan
    })
  }

  // Format Laravel: errors = { field: [pesan, ...] }
  if (data.errors && !Array.isArray(data.errors)) {
    Object.keys(data.errors).forEach((nama) => {
      const nilai = data.errors[nama]
      hasil.perField[nama] = Array.isArray(nilai) ? nilai[0] : String(nilai)
    })
  }

  return hasil
}