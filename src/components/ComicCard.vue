<template>
  <article class="comic-card" @click="$emit('click', comic)">
    <div class="comic-card__cover">
      <img :src="comic.cover" :alt="comic.judul" loading="lazy" />
      <div class="comic-card__overlay">
        <button class="btn btn-primary overlay-btn">Baca Sekarang</button>
      </div>
      <span class="comic-card__genre badge badge-violet">{{ comic.genre }}</span>
      <span class="volume-badge">Vol. {{ comic.volume }}</span>
    </div>
    <div class="comic-card__body">
      <h3 class="comic-card__title">{{ comic.judul }}</h3>
      <p class="comic-card__author">{{ comic.penulis }}</p>
      <div class="comic-card__meta">
        <span class="rating">
          <span class="star">★</span> {{ comic.rating }}
        </span>
        <span class="volumes">{{ comic.volume }} Vol</span>
      </div>
      <p class="comic-card__desc">{{ comic.deskripsi }}</p>
    </div>
  </article>
</template>

<script setup>
defineProps({ comic: { type: Object, required: true } })
defineEmits(['click'])
</script>

<style scoped>
.comic-card {
  background: var(--white);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border);
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  display: flex; flex-direction: column;
}
.comic-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); }

.comic-card__cover {
  position: relative; overflow: hidden;
  aspect-ratio: 2/3; background: var(--violet-pale);
}
.comic-card__cover img {
  width: 100%; height: 100%; object-fit: cover;
  transition: transform 0.4s ease;
}
.comic-card:hover .comic-card__cover img { transform: scale(1.06); }

.comic-card__overlay {
  position: absolute; inset: 0;
  background: rgba(61,43,107,0.6);
  display: flex; align-items: center; justify-content: center;
  opacity: 0; transition: opacity 0.3s ease;
}
.comic-card:hover .comic-card__overlay { opacity: 1; }
.overlay-btn { font-size: 13px; padding: 9px 18px; }

.comic-card__genre {
  position: absolute; top: 10px; left: 10px; font-size: 10px;
}

.volume-badge {
  position: absolute; bottom: 10px; right: 10px;
  background: rgba(15,14,23,0.75);
  color: var(--white);
  font-family: var(--font-mono);
  font-size: 11px; font-weight: 700;
  padding: 3px 8px; border-radius: 4px;
}

.comic-card__body {
  padding: 16px; display: flex; flex-direction: column; gap: 6px; flex: 1;
}

.comic-card__title {
  font-family: var(--font-display);
  font-size: 16px; font-weight: 700; color: var(--ink); line-height: 1.3;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}

.comic-card__author { font-size: 13px; color: var(--muted); font-style: italic; }

.comic-card__meta {
  display: flex; align-items: center; justify-content: space-between; margin-top: 2px;
}
.rating {
  display: flex; align-items: center; gap: 4px;
  font-size: 13px; font-weight: 600; color: var(--ink); font-family: var(--font-mono);
}
.star { color: var(--amber-light); }
.volumes { font-size: 12px; color: var(--muted); font-family: var(--font-mono); }

.comic-card__desc {
  font-size: 12px; color: var(--muted); line-height: 1.5;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  margin-top: 4px;
}
</style>
