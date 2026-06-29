import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user  = ref(JSON.parse(localStorage.getItem('user') || 'null'))
  const token = ref(localStorage.getItem('token') || null)
  const isLoggedIn = computed(() => !!token.value)

  async function login(credentials) {
    const mockData = { token: 'mock-jwt-token', user: { name: 'Pengguna', email: credentials.email } }
    token.value = mockData.token
    user.value  = mockData.user
    localStorage.setItem('token', mockData.token)
    localStorage.setItem('user', JSON.stringify(mockData.user))
  }

  function logout() {
    token.value = null
    user.value  = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  return { user, token, isLoggedIn, login, logout }
})

export const useBukuStore = defineStore('buku', () => {
  const books   = ref([])
  const loading = ref(false)

  const mockBooks = [
    { id: 1, judul: 'Laskar Pelangi', penulis: 'Andrea Hirata', genre: 'Novel', tahun: 2005, cover: 'https://picsum.photos/seed/buku1/300/420', rating: 4.8, deskripsi: 'Kisah persahabatan anak-anak Belitung yang penuh semangat.' },
    { id: 2, judul: 'Bumi Manusia', penulis: 'Pramoedya Ananta Toer', genre: 'Sejarah', tahun: 1980, cover: 'https://picsum.photos/seed/buku2/300/420', rating: 4.9, deskripsi: 'Epik perjuangan melawan kolonialisme di awal abad ke-20.' },
    { id: 3, judul: 'Ayat-Ayat Cinta', penulis: 'Habiburrahman El Shirazy', genre: 'Islami', tahun: 2004, cover: 'https://picsum.photos/seed/buku3/300/420', rating: 4.7, deskripsi: 'Roman suci tentang cinta, iman, dan pengorbanan.' },
    { id: 4, judul: 'Sang Pemimpi', penulis: 'Andrea Hirata', genre: 'Novel', tahun: 2006, cover: 'https://picsum.photos/seed/buku4/300/420', rating: 4.6, deskripsi: 'Lanjutan Laskar Pelangi, mengejar mimpi ke Eropa.' },
    { id: 5, judul: 'Negeri 5 Menara', penulis: 'Ahmad Fuadi', genre: 'Biografi', tahun: 2009, cover: 'https://picsum.photos/seed/buku5/300/420', rating: 4.5, deskripsi: 'Perjalanan spiritual & intelektual di pesantren.' },
    { id: 6, judul: 'Dilan 1990', penulis: 'Pidi Baiq', genre: 'Roman', tahun: 2014, cover: 'https://picsum.photos/seed/buku6/300/420', rating: 4.4, deskripsi: 'Romansa manis anak SMA di Bandung era 90-an.' },
  ]

  async function fetchBooks() {
    loading.value = true
    await new Promise(r => setTimeout(r, 600))
    books.value = mockBooks
    loading.value = false
  }

  return { books, loading, fetchBooks }
})

export const useKomikStore = defineStore('komik', () => {
  const comics  = ref([])
  const loading = ref(false)

  const mockComics = [
    { id: 1, judul: 'One Piece', penulis: 'Eiichiro Oda', genre: 'Shonen', volume: 108, cover: 'https://picsum.photos/seed/komik1/300/420', rating: 4.9, deskripsi: 'Petualangan bajak laut mencari harta karun terbesar.' },
    { id: 2, judul: 'Naruto', penulis: 'Masashi Kishimoto', genre: 'Shonen', volume: 72, cover: 'https://picsum.photos/seed/komik2/300/420', rating: 4.8, deskripsi: 'Ninja muda yang bermimpi jadi Hokage.' },
    { id: 3, judul: 'Attack on Titan', penulis: 'Hajime Isayama', genre: 'Dark Fantasy', volume: 34, cover: 'https://picsum.photos/seed/komik3/300/420', rating: 4.9, deskripsi: 'Manusia melawan raksasa pemakan manusia.' },
    { id: 4, judul: 'Demon Slayer', penulis: 'Koyoharu Gotouge', genre: 'Shonen', volume: 23, cover: 'https://picsum.photos/seed/komik4/300/420', rating: 4.7, deskripsi: 'Pemuda berjuang membalas dendam dan menyembuhkan adiknya.' },
    { id: 5, judul: 'Jujutsu Kaisen', penulis: 'Gege Akutami', genre: 'Supernatural', volume: 26, cover: 'https://picsum.photos/seed/komik5/300/420', rating: 4.8, deskripsi: 'Pertarungan melawan roh jahat di dunia modern.' },
    { id: 6, judul: 'Dragon Ball', penulis: 'Akira Toriyama', genre: 'Shonen', volume: 42, cover: 'https://picsum.photos/seed/komik6/300/420', rating: 4.8, deskripsi: 'Goku dan teman berpetualang mencari Dragon Ball.' },
  ]

  async function fetchComics() {
    loading.value = true
    await new Promise(r => setTimeout(r, 600))
    comics.value = mockComics
    loading.value = false
  }

  return { comics, loading, fetchComics }
})