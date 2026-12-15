<script setup>
import Icon from './components/Icon.vue'
import { useKitchenStore } from './stores/kitchen.js'

const kitchen = useKitchenStore()
</script>

<template>
  <header class="site-header">
    <div class="container header-row">
      <RouterLink class="brand" to="/">
        <img src="/logo.svg" width="43" height="43" alt="">
        Čo uvariť?
      </RouterLink>
      <nav aria-label="Hlavná navigácia">
        <RouterLink to="/"><Icon name="home" />Domov</RouterLink>
        <RouterLink to="/recepty"><Icon name="book" />Recepty</RouterLink>
        <RouterLink to="/oblubene">
          <Icon name="heart" />Obľúbené
          <span v-if="kitchen.favorites.length" class="count">{{ kitchen.favorites.length }}</span>
        </RouterLink>
      </nav>
    </div>
  </header>
  <main class="container">
    <RouterView />
  </main>
</template>
