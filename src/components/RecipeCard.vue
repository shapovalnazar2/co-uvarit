<script setup>
import FavoriteButton from './FavoriteButton.vue'
import RecipeTime from './RecipeTime.vue'
import { products } from '../data/recipes.js'

defineProps({
  recipe: { type: Object, required: true },
  missingId: String,
})
const base = import.meta.env.BASE_URL
</script>

<template>
  <article class="card">
    <RouterLink :to="'/recepty/' + recipe.id">
      <img :src="base + 'recepty/' + recipe.id + '.webp'" alt="">
      <div class="card-body">
        <h3>{{ recipe.name }}</h3>
        <RecipeTime :minutes="recipe.minutes" />
        <p v-if="missingId" class="missing">Chýba: {{ products[missingId] }}</p>
      </div>
    </RouterLink>
    <FavoriteButton :recipe="recipe" />
  </article>
</template>
