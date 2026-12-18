<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { products, recipes } from '../data/recipes.js'
import { useKitchenStore } from '../stores/kitchen.js'
import FavoriteButton from '../components/FavoriteButton.vue'
import RecipeTime from '../components/RecipeTime.vue'
import ProductButton from '../components/ProductButton.vue'
import EmptyState from '../components/EmptyState.vue'

// Získame informácie o aktuálnej adrese stránky
const route = useRoute()
const kitchen = useKitchenStore()

// Získame základnú cestu aplikácie pre načítanie obrázkov
const base = import.meta.env.BASE_URL

// Nájdeme konkrétny recept podľa ID z URL adresy
const recipe = computed(() => recipes.find(item => item.id === route.params.id))
</script>

<template>
  <article v-if="recipe">
    <RouterLink class="link" to="/recepty">← Všetky recepty</RouterLink>
    <div class="detail">
      <img :src="base + 'recepty/' + recipe.id + '.webp'" :alt="recipe.name">
      <div>
        <h1>{{ recipe.name }}</h1>
        <RecipeTime :minutes="recipe.minutes" />
        <FavoriteButton :recipe="recipe" show-text />
      </div>
    </div>
    <div class="instructions">
      <section>
        <h2>Suroviny</h2>
        <p>Označ, čo máš doma. Výber sa zmení aj na domovskej stránke.</p>
        <ul>
          <li v-for="(amount, id) in recipe.ingredients" :key="id">
            <ProductButton :id="id" :name="products[id]" :selected="kitchen.selected.includes(id)"
              @toggle="kitchen.toggleProduct" />
            <strong>{{ amount }}</strong>
          </li>
        </ul>
      </section>
      <section>
        <h2>Postup</h2>
        <ol>
          <li v-for="step in recipe.steps" :key="step">{{ step }}</li>
        </ol>
      </section>
    </div>
  </article>
  <template v-else>
    <h1>Recept sa nenašiel</h1>
    <EmptyState message="Recept s týmto označením neexistuje.">
      <RouterLink class="link" to="/recepty">Všetky recepty</RouterLink>
    </EmptyState>
  </template>
</template>
