<script setup>
import { computed } from 'vue'
import { recipes } from '../data/recipes.js'
import { useKitchenStore } from '../stores/kitchen.js'
import RecipeList from '../components/RecipeList.vue'

const kitchen = useKitchenStore()
// Vyberieme iba recepty, ktorých ID sa nachádza v zozname obľúbených receptov.
const favorites = computed(() => recipes.filter(recipe => kitchen.favorites.includes(recipe.id)))
</script>

<template>
  <h1>Obľúbené</h1>
  <section>
    <h2>Uložené recepty <span class="count">{{ favorites.length }}</span></h2>
    <RecipeList :recipes="favorites" empty-text="Zatiaľ tu nič nemáš. Recept si uložíš kliknutím na srdiečko.">
      <RouterLink class="link" to="/recepty">Prezrieť recepty</RouterLink>
    </RecipeList>
  </section>
</template>
