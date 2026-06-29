<template>
  <article class="book-card" @click="$emit('click', book)">
    <div class="book-card__cover">
      <img :src="book.cover" :alt="book.judul" loading="lazy" />
      <div class="book-card__overlay">
        <button class="btn btn-amber overlay-btn">Lihat Detail</button>
      </div>
      <span class="book-card__genre badge badge-amber">{{ book.genre }}</span>
    </div>
    <div class="book-card__body">
      <h3 class="book-card__title">{{ book.judul }}</h3>
      <p class="book-card__author">{{ book.penulis }}</p>
      <div class="book-card__meta">
        <span class="rating">
          <span class="star">★</span> {{ book.rating }}
        </span>
        <span class="year">{{ book.tahun }}</span>
      </div>
      <p class="book-card__desc">{{ book.deskripsi }}</p>
    </div>
  </article>
</template>

<script setup>
defineProps({ book: { type: Object, required: true } })
defineEmits(['click'])
</script>

<style scoped>
.book-card {
  background: var(--white);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border);
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  display: flex; flex-direction: column;
}
.book-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); }

.book-card__cover {
  position: relative; overflow: hidden;
  aspect-ratio: 2/3; background: var(--cream);
}
.book-card__cover img {
  width: 100%; height: 100%; object-fit: cover;
  transition: transform 0.4s ease;
}
.book-card:hover .book-card__cover img { transform: scale(1.06); }

.book-card__overlay {
  position: absolute; inset: 0;
  background: rgba(15,14,23,0.55);
  display: flex; align-items: center; justify-content: center;
  opacity: 0; transition: opacity 0.3s ease;
}
.book-card:hover .book-card__overlay { opacity: 1; }
.overlay-btn { font-size: 13px; padding: 9px 18px; }

.book-card__genre {
  position: absolute; top: 10px; left: 10px;
  font-size: 10px;
}

.book-card__body {
  padding: 16px; display: flex; flex-direction: column; gap: 6px; flex: 1;
}

.book-card__title {
  font-family: var(--font-display);
  font-size: 16px; font-weight: 700; color: var(--ink);
  line-height: 1.3;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}

.book-card__author {
  font-size: 13px; color: var(--muted); font-style: italic;
}

.book-card__meta {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: 2px;
}

.rating {
  display: flex; align-items: center; gap: 4px;
  font-size: 13px; font-weight: 600; color: var(--ink);
  font-family: var(--font-mono);
}
.star { color: var(--amber-light); }

.year {
  font-size: 12px; color: var(--muted); font-family: var(--font-mono);
}

.book-card__desc {
  font-size: 12px; color: var(--muted); line-height: 1.5;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  margin-top: 4px;
}
</style>
