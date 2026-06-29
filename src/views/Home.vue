<template>
  <div class="home">
    <!-- Hero -->
    <section class="hero">
      <div class="hero__bg-pattern" aria-hidden="true"></div>
      <div class="container hero__inner">
        <div class="hero__text">
          <p class="section-eyebrow">Koleksi Digital Terlengkap</p>
          <h1 class="hero__title">
            Dunia penuh cerita<br />
            <span class="hero__accent">menunggumu.</span>
          </h1>
          <p class="hero__sub">
            Jelajahi ribuan judul buku dan komik pilihan. Temukan petualangan baru,
            pengetahuan tak terbatas, dan dunia-dunia yang menakjubkan.
          </p>
          <div class="hero__cta">
            <router-link to="/buku" class="btn btn-primary">Jelajahi Buku →</router-link>
            <router-link to="/komik" class="btn btn-outline">Lihat Komik</router-link>
          </div>
        </div>
        <div class="hero__visual" aria-hidden="true">
          <div class="book-stack">
            <div class="book-3d b3d-1"></div>
            <div class="book-3d b3d-2"></div>
            <div class="book-3d b3d-3"></div>
            <div class="glow-ring"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="stats">
      <div class="container stats__grid">
        <div class="stat-item" v-for="s in stats" :key="s.label">
          <span class="stat-num">{{ s.value }}</span>
          <span class="stat-label">{{ s.label }}</span>
        </div>
      </div>
    </section>

    <!-- Featured Books -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="section-eyebrow">Pilihan Terbaik</p>
            <h2 class="section-title">Buku Unggulan</h2>
          </div>
          <router-link to="/buku" class="see-all">Lihat semua →</router-link>
        </div>
        <div class="cards-grid">
          <BookCard v-for="b in featuredBooks" :key="b.id" :book="b" />
        </div>
      </div>
    </section>

    <!-- Banner CTA -->
    <section class="banner">
      <div class="container banner__inner">
        <div>
          <h2 class="banner__title">Pecinta komik? Ada ribuan judul untuk kamu.</h2>
          <p class="banner__sub">Dari manga populer hingga webtoon terbaru.</p>
        </div>
        <router-link to="/komik" class="btn btn-amber">Eksplorasi Komik →</router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import BookCard from '@/components/BookCard.vue'
import { useBukuStore } from '@/store'

const buku = useBukuStore()
onMounted(() => { if (!buku.books.length) buku.fetchBooks() })

const featuredBooks = computed(() => buku.books.slice(0, 4))

const stats = [
  { value: '2.400+', label: 'Judul Buku' },
  { value: '850+',   label: 'Seri Komik' },
  { value: '45K+',   label: 'Pembaca Aktif' },
  { value: '4.8★',   label: 'Rating Rata-rata' },
]
</script>

<style scoped>
/* Hero */
.hero {
  min-height: 90vh; display: flex; align-items: center;
  position: relative; overflow: hidden;
  background: linear-gradient(160deg, var(--parchment) 0%, var(--cream) 100%);
}
.hero__bg-pattern {
  position: absolute; inset: 0; opacity: 0.04;
  background-image: radial-gradient(var(--ink) 1px, transparent 1px);
  background-size: 28px 28px;
}
.hero__inner {
  display: grid; grid-template-columns: 1fr 1fr;
  gap: 60px; align-items: center;
  padding-top: 60px; padding-bottom: 60px;
}
.hero__text { display: flex; flex-direction: column; gap: 24px; }
.hero__title {
  font-family: var(--font-display);
  font-size: clamp(36px, 5.5vw, 64px);
  font-weight: 900; line-height: 1.08;
  color: var(--ink);
}
.hero__accent { color: var(--amber); }
.hero__sub { font-size: 17px; color: var(--muted); line-height: 1.7; max-width: 440px; }
.hero__cta { display: flex; gap: 12px; flex-wrap: wrap; }

/* 3D book visual */
.hero__visual { display: flex; align-items: center; justify-content: center; }
.book-stack { position: relative; width: 280px; height: 320px; }
.book-3d {
  position: absolute; border-radius: 4px;
  box-shadow: var(--shadow-lg);
  animation: float-book 5s ease-in-out infinite;
}
.b3d-1 {
  width: 160px; height: 220px;
  background: linear-gradient(135deg, var(--violet) 0%, #7c5ac2 100%);
  top: 40px; left: 60px; z-index: 3;
  animation-delay: 0s;
}
.b3d-2 {
  width: 140px; height: 200px;
  background: linear-gradient(135deg, var(--amber) 0%, #e6a040 100%);
  top: 70px; left: 20px; z-index: 2;
  animation-delay: 0.8s;
}
.b3d-3 {
  width: 130px; height: 185px;
  background: linear-gradient(135deg, #2d6a4f 0%, #52b788 100%);
  top: 90px; left: 110px; z-index: 1;
  animation-delay: 1.6s;
}
.glow-ring {
  position: absolute; bottom: 0; left: 50%; transform: translateX(-50%);
  width: 200px; height: 40px;
  background: radial-gradient(ellipse, rgba(212,130,42,0.3) 0%, transparent 70%);
  border-radius: 50%;
}
@keyframes float-book {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-12px); }
}

/* Stats */
.stats { background: var(--ink); padding: 40px 0; }
.stats__grid {
  display: grid; grid-template-columns: repeat(4, 1fr);
  gap: 0;
}
.stat-item {
  display: flex; flex-direction: column; align-items: center;
  padding: 20px; border-right: 1px solid rgba(255,255,255,0.1);
}
.stat-item:last-child { border-right: none; }
.stat-num {
  font-family: var(--font-display);
  font-size: 36px; font-weight: 700; color: var(--amber-light);
}
.stat-label { font-size: 13px; color: rgba(255,255,255,0.55); margin-top: 4px; }

/* Sections */
.section { padding: 80px 0; }
.section-head {
  display: flex; align-items: flex-end; justify-content: space-between;
  margin-bottom: 40px;
}
.see-all {
  font-size: 14px; font-weight: 600; color: var(--amber);
  font-family: var(--font-mono);
  transition: color 0.2s;
}
.see-all:hover { color: var(--amber-light); }

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 24px;
}

/* Banner */
.banner {
  background: linear-gradient(120deg, var(--violet) 0%, #2a1b50 100%);
  padding: 60px 0;
}
.banner__inner {
  display: flex; align-items: center; justify-content: space-between; gap: 32px; flex-wrap: wrap;
}
.banner__title {
  font-family: var(--font-display);
  font-size: clamp(22px, 3vw, 32px); font-weight: 700;
  color: var(--white); line-height: 1.3;
}
.banner__sub { color: rgba(255,255,255,0.65); margin-top: 8px; }

@media (max-width: 768px) {
  .hero__inner { grid-template-columns: 1fr; }
  .hero__visual { display: none; }
  .stats__grid { grid-template-columns: repeat(2, 1fr); }
  .stat-item:nth-child(2) { border-right: none; }
}
</style>
