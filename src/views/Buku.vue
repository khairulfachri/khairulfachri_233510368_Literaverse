<template>
  <div class="page buku-page">
    <!-- Page header -->
    <section class="page-hero">
      <div class="container">
        <p class="section-eyebrow">Koleksi Lengkap</p>
        <h1 class="section-title">Perpustakaan Buku</h1>
        <p class="page-sub">Temukan buku terbaik dari penulis-penulis berbakat Indonesia & dunia.</p>
      </div>
    </section>

    <!-- Filter & Search -->
    <div class="container toolbar">
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input v-model="search" type="search" placeholder="Cari judul atau penulis…" class="search-input" />
      </div>
      <div class="genre-filters">
        <button
          v-for="g in genres" :key="g"
          class="filter-chip"
          :class="{ active: activeGenre === g }"
          @click="activeGenre = activeGenre === g ? '' : g"
        >{{ g }}</button>
      </div>
    </div>

    <!-- Grid -->
    <div class="container books-section">
      <!-- Loading skeleton -->
      <div v-if="buku.loading" class="cards-grid">
        <div v-for="i in 6" :key="i" class="skeleton-card"></div>
      </div>

      <!-- Results -->
      <template v-else>
        <p class="result-count">{{ filtered.length }} buku ditemukan</p>
        <div class="cards-grid">
          <BookCard
            v-for="b in filtered" :key="b.id" :book="b"
            @click="selected = b"
          />
        </div>
        <div v-if="!filtered.length" class="empty-state">
          <p class="empty-icon">📭</p>
          <p class="empty-text">Tidak ada buku yang cocok.</p>
          <button class="btn btn-outline" @click="search=''; activeGenre=''">Reset Filter</button>
        </div>
      </template>
    </div>

    <!-- Modal detail -->
    <transition name="fade">
      <div v-if="selected" class="modal-overlay" @click.self="selected=null">
        <div class="modal">
          <button class="modal-close" @click="selected=null">✕</button>
          <div class="modal-cover">
            <img :src="selected.cover" :alt="selected.judul" />
          </div>
          <div class="modal-body">
            <span class="badge badge-amber">{{ selected.genre }}</span>
            <h2 class="modal-title">{{ selected.judul }}</h2>
            <p class="modal-author">{{ selected.penulis }} · {{ selected.tahun }}</p>
            <div class="modal-rating"><span class="star">★</span> {{ selected.rating }} / 5.0</div>
            <p class="modal-desc">{{ selected.deskripsi }}</p>
            <button class="btn btn-primary" style="width:100%; justify-content: center;">Tambah ke Koleksi</button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import BookCard from '@/components/BookCard.vue'
import { useBukuStore } from '@/store'

const buku = useBukuStore()
const search = ref('')
const activeGenre = ref('')
const selected = ref(null)

onMounted(() => { if (!buku.books.length) buku.fetchBooks() })

const genres = computed(() => [...new Set(buku.books.map(b => b.genre))])

const filtered = computed(() =>
  buku.books.filter(b => {
    const q = search.value.toLowerCase()
    const matchQ = !q || b.judul.toLowerCase().includes(q) || b.penulis.toLowerCase().includes(q)
    const matchG = !activeGenre.value || b.genre === activeGenre.value
    return matchQ && matchG
  })
)
</script>

<style scoped>
.page { min-height: 100vh; }

.page-hero {
  background: linear-gradient(135deg, var(--amber-dim) 0%, var(--cream) 100%);
  padding: 60px 0 40px;
  border-bottom: 1px solid var(--border);
}
.page-sub { color: var(--muted); margin-top: 10px; font-size: 16px; }

.toolbar {
  padding-top: 32px; padding-bottom: 16px;
  display: flex; flex-direction: column; gap: 16px;
}

.search-box {
  display: flex; align-items: center; gap: 0;
  background: var(--white); border: 1.5px solid var(--border);
  border-radius: var(--radius-sm); max-width: 480px;
  transition: border-color 0.2s;
}
.search-box:focus-within { border-color: var(--amber); }
.search-icon { padding: 0 14px; font-size: 16px; }
.search-input {
  flex: 1; padding: 12px 14px 12px 0;
  border: none; background: transparent;
  font-family: var(--font-body); font-size: 15px; color: var(--ink);
  outline: none;
}
.search-input::placeholder { color: var(--muted); }

.genre-filters { display: flex; gap: 8px; flex-wrap: wrap; }
.filter-chip {
  padding: 7px 16px; border-radius: 40px;
  border: 1.5px solid var(--border); background: var(--white);
  font-size: 13px; font-weight: 500; color: var(--muted);
  cursor: pointer; transition: all 0.2s;
}
.filter-chip:hover, .filter-chip.active {
  border-color: var(--amber); color: var(--amber);
  background: var(--amber-dim); font-weight: 600;
}

.books-section { padding-bottom: 80px; }
.result-count { font-size: 13px; color: var(--muted); margin-bottom: 20px; font-family: var(--font-mono); }

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 24px;
}

.skeleton-card {
  aspect-ratio: 2/3; border-radius: var(--radius-md);
  background: linear-gradient(90deg, var(--cream) 25%, var(--border) 50%, var(--cream) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
}
@keyframes shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }

.empty-state {
  text-align: center; padding: 80px 20px;
  display: flex; flex-direction: column; align-items: center; gap: 16px;
}
.empty-icon { font-size: 48px; }
.empty-text { font-size: 16px; color: var(--muted); }

/* Modal */
.modal-overlay {
  position: fixed; inset: 0; z-index: 200;
  background: rgba(15,14,23,0.6); backdrop-filter: blur(4px);
  display: flex; align-items: center; justify-content: center;
  padding: 20px;
}
.modal {
  background: var(--white); border-radius: var(--radius-lg);
  max-width: 560px; width: 100%;
  display: grid; grid-template-columns: 180px 1fr;
  overflow: hidden; box-shadow: var(--shadow-lg);
  position: relative;
}
.modal-close {
  position: absolute; top: 14px; right: 14px;
  background: var(--cream); border: none; border-radius: 50%;
  width: 32px; height: 32px; cursor: pointer;
  font-size: 14px; color: var(--ink); z-index: 1;
  transition: background 0.2s;
}
.modal-close:hover { background: var(--border); }
.modal-cover { background: var(--cream); }
.modal-cover img { width: 100%; height: 100%; object-fit: cover; }
.modal-body { padding: 28px; display: flex; flex-direction: column; gap: 12px; }
.modal-title { font-family: var(--font-display); font-size: 22px; font-weight: 700; color: var(--ink); }
.modal-author { font-size: 13px; color: var(--muted); }
.modal-rating { font-family: var(--font-mono); font-size: 14px; font-weight: 700; color: var(--ink); }
.star { color: var(--amber-light); }
.modal-desc { font-size: 14px; color: var(--muted); line-height: 1.6; flex: 1; }

@media (max-width: 500px) {
  .modal { grid-template-columns: 1fr; }
  .modal-cover { height: 200px; }
}
</style>
