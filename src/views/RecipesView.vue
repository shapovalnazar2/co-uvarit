<script setup>
import { ref, computed } from 'vue'
import { recipes } from '../data/recipes.js'
import RecipeList from '../components/RecipeList.vue'
import Icon from '../components/Icon.vue'

const query = ref('')

// Vyhľadávanie funguje aj bez diakritiky.
function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

const filtered = computed(() => {
  const search = normalize(query.value.trim())
  return recipes.filter(recipe => normalize(recipe.name).includes(search))
})
</script>

<template>
  <h1>Recepty</h1>
  <label class="search">
    <Icon name="search" />
    <input v-model="query" type="search" aria-label="Hľadať podľa názvu" placeholder="Hľadať podľa názvu…">
  </label>
  <section aria-live="polite">
    <h2>{{ query.trim() ? 'Výsledky hľadania' : 'Všetky recepty' }} <span class="count">{{ filtered.length }}</span></h2>
    <RecipeList :recipes="filtered" empty-text="Taký recept sme nenašli. Skús iný názov.">
      <button type="button" class="link" @click="query = ''">Zrušiť hľadanie</button>
    </RecipeList>
  </section>
</template>
