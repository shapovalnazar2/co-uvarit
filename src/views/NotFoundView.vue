<script setup>
import EmptyState from '../components/EmptyState.vue'
</script>

<template>
  <h1>404 – Stránka sa nenašla</h1>
  <EmptyState message="Táto adresa neexistuje. Vráť sa k výberu surovín.">
    <RouterLink class="link" to="/">Prejsť domov</RouterLink>
  </EmptyState>
</template>
