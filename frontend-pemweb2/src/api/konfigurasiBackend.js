const PROFIL_BACKEND = {
  laravel: {
    nama: 'Laravel 13 (PHP)',
    baseURL: import.meta.env.VITE_API_LARAVEL,
    susunBadanLogin(email, kataSandi) {
      return {
        email: email,
        password: kataSandi,
      }
    },
    susunParameterDaftar({ halaman = 1, cari = '', perHalaman = 10 } = {}) {
      return {
        page: halaman,
        cari: cari,
        per_halaman: perHalaman,
      }
    },
    normalisasiDaftar(responsData) {
      const meta = responsData?.meta || {}
      return {
        data: responsData?.data || [],
        halaman: meta.current_page ?? 1,
        totalHalaman: meta.last_page ?? 1,
      }
    },
  },
  fiber: {
    nama: 'Fiber v3 (Go)',
    baseURL: import.meta.env.VITE_API_FIBER,
    susunBadanLogin(email, kataSandi) {
      return {
        email: email,
        kata_sandi: kataSandi,
      }
    },
    susunParameterDaftar({ halaman = 1, cari = '', perHalaman = 10 } = {}) {
      return {
        halaman: halaman,
        cari: cari,
        per_halaman: perHalaman,
      }
    },
    normalisasiDaftar(responsData) {
      const meta = responsData?.meta || {}
      return {
        data: responsData?.data || [],
        halaman: meta.halaman ?? 1,
        totalHalaman: meta.total_halaman ?? 1,
      }
    },
  },
}

const pilihanBackend = (import.meta.env.VITE_BACKEND || 'fiber').toLowerCase()

export const backendAktif = PROFIL_BACKEND[pilihanBackend] || PROFIL_BACKEND.fiber