<script setup>
import RecipeCard from './RecipeCard.vue'
import EmptyState from './EmptyState.vue'

defineProps({
  recipes: { type: Array, required: true },
  emptyText: String,
})
</script>

<template>
  <div v-if="recipes.length" class="cards">
    <RecipeCard v-for="recipe in recipes" :key="recipe.id"
      :recipe="recipe" :missing-id="recipe.missing?.[0]" />
  </div>
  <EmptyState v-else :message="emptyText">
    <slot />
  </EmptyState>
</template>
