<template>
  <div id="app-root">
    <Navbar v-if="showNav" />
    <main :class="{ 'with-nav': showNav }">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Navbar from './components/Navbar.vue'

const route   = useRoute()
const showNav = computed(() => route.name !== 'Login')
</script>

<style scoped>
.with-nav { padding-top: 72px; }
</style>