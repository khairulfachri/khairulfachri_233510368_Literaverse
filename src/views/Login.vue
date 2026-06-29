<template>
  <div class="login-page">
    <!-- Left panel: decorative -->
    <div class="login-left" aria-hidden="true">
      <div class="login-left__bg"></div>
      <div class="login-left__content">
        <div class="brand">
          <span class="brand-icon">📚</span>
          <span class="brand-name">Litera<em>Verse</em></span>
        </div>
        <blockquote class="quote">
          "Membaca adalah jendela dunia. Setiap halaman, sebuah petualangan baru."
        </blockquote>
        <div class="floating-books" aria-hidden="true">
          <div class="book-float b1">📖</div>
          <div class="book-float b2">🗺️</div>
          <div class="book-float b3">✨</div>
          <div class="book-float b4">🖊️</div>
        </div>
      </div>
    </div>

    <!-- Right panel: form -->
    <div class="login-right">
      <div class="login-box">
        <div class="login-header">
          <p class="section-eyebrow">Selamat Datang</p>
          <h1 class="login-title">Masuk ke Akun Anda</h1>
          <p class="login-sub">Akses ribuan buku dan komik pilihan.</p>
        </div>

        <div class="form-group">
          <label class="form-label" for="email">Email</label>
          <div class="input-wrap">
            <span class="input-icon">✉</span>
            <input
              id="email" type="email" v-model="form.email"
              placeholder="nama@email.com" class="form-input"
              @keyup.enter="handleLogin"
            />
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="password">Kata Sandi</label>
          <div class="input-wrap">
            <span class="input-icon">🔒</span>
            <input
              id="password" :type="showPass ? 'text' : 'password'" v-model="form.password"
              placeholder="Masukkan kata sandi" class="form-input"
              @keyup.enter="handleLogin"
            />
            <button class="toggle-pass" @click="showPass = !showPass" type="button">
              {{ showPass ? '🙈' : '👁' }}
            </button>
          </div>
        </div>

        <p v-if="error" class="error-msg">{{ error }}</p>

        <button class="btn btn-primary login-btn" @click="handleLogin" :disabled="loading">
          <span v-if="loading" class="spinner"></span>
          <span>{{ loading ? 'Memproses…' : 'Masuk' }}</span>
        </button>

        <p class="hint-text">Demo: gunakan email & password apa saja.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/store'

const router = useRouter()
const auth   = useAuthStore()
const form   = ref({ email: '', password: '' })
const error  = ref('')
const loading = ref(false)
const showPass = ref(false)

async function handleLogin() {
  error.value = ''
  if (!form.value.email || !form.value.password) {
    error.value = 'Email dan kata sandi wajib diisi.'
    return
  }
  loading.value = true
  try {
    await auth.login(form.value)
    router.push('/')
  } catch (e) {
    error.value = 'Login gagal. Periksa kembali data Anda.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
}

/* ---- Left panel ---- */
.login-left {
  flex: 1; position: relative; overflow: hidden;
  display: none;
}
@media (min-width: 768px) { .login-left { display: block; } }

.login-left__bg {
  position: absolute; inset: 0;
  background: linear-gradient(135deg, var(--violet) 0%, #2a1b50 50%, #0f0e17 100%);
}
.login-left__content {
  position: relative; z-index: 1;
  height: 100%; display: flex; flex-direction: column;
  justify-content: center; align-items: flex-start;
  padding: 60px;
}
.brand { display: flex; align-items: center; gap: 12px; margin-bottom: 48px; }
.brand-icon { font-size: 36px; }
.brand-name {
  font-family: var(--font-display);
  font-size: 28px; font-weight: 700; color: var(--white);
}
.brand-name em { color: var(--amber-light); font-style: normal; }

.quote {
  font-family: var(--font-display);
  font-size: 22px; font-weight: 400; font-style: italic;
  color: rgba(255,255,255,0.8);
  line-height: 1.6; max-width: 380px;
  border-left: 3px solid var(--amber);
  padding-left: 20px;
}

.floating-books { position: absolute; inset: 0; pointer-events: none; }
.book-float {
  position: absolute; font-size: 32px; opacity: 0.15;
  animation: float 6s ease-in-out infinite;
}
.b1 { top: 15%; right: 20%; animation-delay: 0s; }
.b2 { top: 60%; right: 30%; animation-delay: 1.5s; font-size: 24px; }
.b3 { bottom: 20%; right: 15%; animation-delay: 3s; font-size: 20px; }
.b4 { top: 40%; right: 10%; animation-delay: 4.5s; font-size: 26px; }

@keyframes float {
  0%, 100% { transform: translateY(0) rotate(-5deg); }
  50%       { transform: translateY(-20px) rotate(5deg); }
}

/* ---- Right panel ---- */
.login-right {
  flex: 0 0 480px; max-width: 100%; width: 100%;
  display: flex; align-items: center; justify-content: center;
  background: var(--parchment);
  padding: 40px 24px;
}

.login-box { width: 100%; max-width: 380px; display: flex; flex-direction: column; gap: 24px; }

.login-header { display: flex; flex-direction: column; gap: 6px; }
.login-title { font-family: var(--font-display); font-size: 32px; font-weight: 700; color: var(--ink); }
.login-sub { font-size: 15px; color: var(--muted); }

.form-group { display: flex; flex-direction: column; gap: 8px; }
.form-label { font-size: 14px; font-weight: 600; color: var(--ink); }

.input-wrap {
  position: relative; display: flex; align-items: center;
  background: var(--white);
  border: 1.5px solid var(--border);
  border-radius: var(--radius-sm);
  transition: border-color 0.2s;
}
.input-wrap:focus-within { border-color: var(--violet-mid); }

.input-icon {
  padding: 0 12px; font-size: 16px; color: var(--muted);
  pointer-events: none;
}
.form-input {
  flex: 1; padding: 13px 12px 13px 0;
  border: none; background: transparent;
  font-family: var(--font-body); font-size: 15px; color: var(--ink);
  outline: none;
}
.form-input::placeholder { color: var(--muted); }
.toggle-pass {
  padding: 0 14px; background: none; border: none;
  cursor: pointer; font-size: 16px;
}

.error-msg {
  background: #fff0f0; border: 1px solid #fcc;
  color: #c0392b; font-size: 13px;
  padding: 10px 14px; border-radius: var(--radius-sm);
}

.login-btn {
  width: 100%; justify-content: center;
  padding: 14px; font-size: 16px;
  margin-top: 4px;
}
.login-btn:disabled { opacity: 0.7; cursor: not-allowed; }

.spinner {
  width: 16px; height: 16px; border-radius: 50%;
  border: 2px solid rgba(255,255,255,0.4);
  border-top-color: var(--white);
  animation: spin 0.6s linear infinite;
  display: inline-block;
}
@keyframes spin { to { transform: rotate(360deg); } }

.hint-text { font-size: 12px; color: var(--muted); text-align: center; }
</style>
