<template>
  <header class="navbar" :class="{ 'navbar--scrolled': scrolled }">
    <div class="container navbar__inner">
      <!-- Logo -->
      <router-link to="/" class="navbar__logo">
        <span class="logo-icon"></span>
        <span class="logo-text">Litera<em>Verse</em></span>
      </router-link>

      <!-- Nav links -->
      <nav class="navbar__links" :class="{ open: menuOpen }">
        <router-link to="/"      class="nav-link" @click="menuOpen=false">Beranda</router-link>
        <router-link to="/buku"  class="nav-link" @click="menuOpen=false">Buku</router-link>
        <router-link to="/komik" class="nav-link" @click="menuOpen=false">Komik</router-link>
      </nav>

      <!-- User area -->
      <div class="navbar__actions">
        <div class="user-chip" v-if="auth.isLoggedIn">
          <span class="user-avatar">{{ initials }}</span>
          <span class="user-name">{{ auth.user?.name }}</span>
          <button class="logout-btn" @click="handleLogout" title="Keluar">↩</button>
        </div>
        <!-- Hamburger -->
        <button class="hamburger" @click="menuOpen = !menuOpen" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/index.js'

const auth     = useAuthStore()
const router   = useRouter()
const scrolled = ref(false)
const menuOpen = ref(false)

const initials = computed(() =>
  auth.user?.name?.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'U'
)

function handleLogout() {
  auth.logout()
  router.push('/login')
}

function onScroll() { scrolled.value = window.scrollY > 40 }
onMounted(()  => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.navbar {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  transition: background 0.3s, box-shadow 0.3s;
  background: transparent;
}
.navbar--scrolled {
  background: rgba(255, 252, 245, 0.92);
  backdrop-filter: blur(12px);
  box-shadow: var(--shadow-sm);
}

.navbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
  gap: 24px;
}

.navbar__logo {
  display: flex; align-items: center; gap: 10px;
  font-family: var(--font-display);
  font-size: 22px; font-weight: 700;
  color: var(--ink);
}
.logo-icon { font-size: 26px; }
.logo-text em { color: var(--amber); font-style: normal; }

.navbar__links {
  display: flex; align-items: center; gap: 4px;
}

.nav-link {
  padding: 8px 16px;
  border-radius: var(--radius-sm);
  font-size: 15px; font-weight: 500;
  color: var(--muted);
  transition: color 0.2s, background 0.2s;
}
.nav-link:hover, .nav-link.router-link-active {
  color: var(--ink);
  background: var(--cream);
}
.nav-link.router-link-exact-active { color: var(--amber); font-weight: 600; }

.navbar__actions { display: flex; align-items: center; gap: 12px; }

.user-chip {
  display: flex; align-items: center; gap: 8px;
  background: var(--cream); border: 1.5px solid var(--border);
  border-radius: 40px; padding: 5px 14px 5px 5px;
}
.user-avatar {
  width: 30px; height: 30px;
  background: var(--violet); color: var(--white);
  border-radius: 50%; display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 700; font-family: var(--font-mono);
}
.user-name { font-size: 13px; font-weight: 600; color: var(--ink); }
.logout-btn {
  background: none; border: none; cursor: pointer;
  color: var(--muted); font-size: 16px;
  transition: color 0.2s;
}
.logout-btn:hover { color: var(--ink); }

.hamburger {
  display: none; flex-direction: column; gap: 5px;
  background: none; border: none; cursor: pointer; padding: 4px;
}
.hamburger span { width: 22px; height: 2px; background: var(--ink); border-radius: 2px; transition: all 0.3s; }

@media (max-width: 680px) {
  .hamburger { display: flex; }
  .navbar__links {
    display: none;
    position: fixed; top: 72px; left: 0; right: 0;
    flex-direction: column; align-items: stretch;
    background: var(--parchment); padding: 16px;
    border-bottom: 1px solid var(--border);
    box-shadow: var(--shadow-md);
  }
  .navbar__links.open { display: flex; }
  .nav-link { padding: 14px 16px; border-radius: var(--radius-sm); }
}
</style>
