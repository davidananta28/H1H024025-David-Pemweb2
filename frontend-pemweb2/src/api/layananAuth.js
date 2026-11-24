import klien from './klien'
import { backendAktif } from './konfigurasiBackend'

export async function login(email, kataSandi) {
  const badan = backendAktif.susunBadanLogin(email, kataSandi)
  const respons = await klien.post('/auth/login', badan)
  return respons.data
}

export async function ambilProfil() {
  const respons = await klien.get('/auth/profil')
  return respons.data
}

export async function logout() {
  const respons = await klien.post('/auth/logout')
  return respons.data
}

export async function ambilDaftarMahasiswa(parameter) {
  const respons = await klien.get('/mahasiswa', { params: parameter })
  return respons.data
}

export async function ambilDetailMahasiswa(id) {
  const respons = await klien.get(`/mahasiswa/${id}`)
  return respons.data
}

export async function simpanMahasiswa(data) {
  const respons = await klien.post('/mahasiswa', data)
  return respons.data
}

export async function hapusMahasiswa(id) {
  const respons = await klien.delete(`/mahasiswa/${id}`)
  return respons.data
}