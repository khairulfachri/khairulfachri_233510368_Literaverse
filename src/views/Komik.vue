<template>
  <div class="page komik-page">
    <!-- Page header -->
    <section class="page-hero page-hero--violet">
      <div class="container">
        <p class="section-eyebrow">Dunia Komik</p>
        <h1 class="section-title hero-title-light">Galeri Komik & Manga</h1>
        <p class="page-sub">Dari manga klasik hingga webtoon terbaru — semuanya ada di sini.</p>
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
          class="filter-chip filter-chip--violet"
          :class="{ active: activeGenre === g }"
          @click="activeGenre = activeGenre === g ? '' : g"
        >{{ g }}</button>
      </div>
    </div>

    <!-- Grid -->
    <div class="container comics-section">
      <div v-if="komik.loading" class="cards-grid">
        <div v-for="i in 6" :key="i" class="skeleton-card skeleton-violet"></div>
      </div>

      <template v-else>
        <p class="result-count">{{ filtered.length }} komik ditemukan</p>
        <div class="cards-grid">
          <ComicCard
            v-for="c in filtered" :key="c.id" :comic="c"
            @click="selected = c"
          />
        </div>
        <div v-if="!filtered.length" class="empty-state">
          <p class="empty-icon">🗂️</p>
          <p class="empty-text">Tidak ada komik yang cocok.</p>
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
            <span class="volume-tag">Vol. {{ selected.volume }}</span>
          </div>
          <div class="modal-body">
            <span class="badge badge-violet">{{ selected.genre }}</span>
            <h2 class="modal-title">{{ selected.judul }}</h2>
            <p class="modal-author">{{ selected.penulis }}</p>
            <div class="modal-rating"><span class="star">★</span> {{ selected.rating }} / 5.0</div>
            <p class="modal-desc">{{ selected.deskripsi }}</p>
            <button class="btn btn-primary" style="width:100%; justify-content: center;">Mulai Membaca</button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import ComicCard from '@/components/ComicCard.vue'
import { useKomikStore } from '@/store'

const komik = useKomikStore()
const search = ref('')
const activeGenre = ref('')
const selected = ref(null)

onMounted(() => { if (!komik.comics.length) komik.fetchComics() })

const genres = computed(() => [...new Set(komik.comics.map(c => c.genre))])

const filtered = computed(() =>
  komik.comics.filter(c => {
    const q = search.value.toLowerCase()
    const matchQ = !q || c.judul.toLowerCase().includes(q) || c.penulis.toLowerCase().includes(q)
    const matchG = !activeGenre.value || c.genre === activeGenre.value
    return matchQ && matchG
  })
)
</script>

<style scoped>
.page { min-height: 100vh; }

.page-hero {
  padding: 60px 0 40px;
  border-bottom: 1px solid var(--border);
  background: var(--cream);
}
.page-hero--violet {
  background: linear-gradient(135deg, var(--violet) 0%, #2a1b50 100%);
  border-bottom: none;
}
.page-hero--violet .section-eyebrow { color: var(--amber-light); }
.hero-title-light { color: var(--white) !important; }
.page-sub { margin-top: 10px; font-size: 16px; color: rgba(255,255,255,0.65); }

.toolbar {
  padding-top: 32px; padding-bottom: 16px;
  display: flex; flex-direction: column; gap: 16px;
}

.search-box {
  display: flex; align-items: center;
  background: var(--white); border: 1.5px solid var(--border);
  border-radius: var(--radius-sm); max-width: 480px;
  transition: border-color 0.2s;
}
.search-box:focus-within { border-color: var(--violet-mid); }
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
.filter-chip--violet:hover, .filter-chip--violet.active {
  border-color: var(--violet-mid); color: var(--violet-mid);
  background: var(--violet-pale); font-weight: 600;
}

.comics-section { padding-bottom: 80px; }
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
.skeleton-violet {
  background: linear-gradient(90deg, var(--violet-pale) 25%, #d8d0f0 50%, var(--violet-pale) 75%);
  background-size: 200% 100%;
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
  display: flex; align-items: center; justify-content: center; padding: 20px;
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
.modal-cover { position: relative; background: var(--violet-pale); }
.modal-cover img { width: 100%; height: 100%; object-fit: cover; }
.volume-tag {
  position: absolute; bottom: 10px; left: 10px;
  background: rgba(15,14,23,0.75); color: var(--white);
  font-family: var(--font-mono); font-size: 11px; font-weight: 700;
  padding: 3px 8px; border-radius: 4px;
}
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
