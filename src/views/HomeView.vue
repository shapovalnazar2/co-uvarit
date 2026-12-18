<script setup>
import { computed } from 'vue'
import { products, recipes } from '../data/recipes.js'
import { useKitchenStore } from '../stores/kitchen.js'
import ProductButton from '../components/ProductButton.vue'
import RecipeList from '../components/RecipeList.vue'
import Icon from '../components/Icon.vue'

const kitchen = useKitchenStore()

// Pri výbere porovnávame iba identifikátory, množstvá sú až v detaile

// Pre každý recept zistíme, ktoré suroviny používateľovi chýbajú.
const matches = computed(() => recipes.map(recipe => {
    // Získame identifikátory potrebných surovín bez ich množstva.
  const needed = Object.keys(recipe.ingredients)
    // Vyberieme suroviny, ktoré používateľ nemá označené.
  const missing = needed.filter(id => !kitchen.selected.includes(id))

  // Vytvoríme kópiu receptu so zoznamom chýbajúcich surovín.
  return { ...recipe, missing }
}))


// Vyberieme recepty, na ktoré máme všetky suroviny.
const ready = computed(() => matches.value.filter(recipe => recipe.missing.length === 0))
// Vyberieme recepty, na ktoré nám chýba presne jedna surovina.
const almost = computed(() => matches.value.filter(recipe => recipe.missing.length === 1))
</script>

<template>
  <section class="hero">
    <div>
      <h1>Čo máš <em>doma?</em></h1>
      <p>Vyber suroviny, ktoré máš doma, a zisti, čo z nich môžeš uvariť.</p>
    </div>
    <img src="/hrniec.webp" alt="">
  </section>

  <section class="picker">
    <div class="section-row">
      <h2><Icon name="basket" />Moje suroviny <span class="count">{{ kitchen.selected.length }}</span></h2>
      <button type="button" class="reset" :disabled="!kitchen.selected.length" @click="kitchen.clearProducts">
        <Icon name="reset" />Vymazať výber
      </button>
    </div>
    <div class="products">
      <ProductButton v-for="(name, id) in products" :key="id" :id="id" :name="name"
        :selected="kitchen.selected.includes(id)" @toggle="kitchen.toggleProduct" />
    </div>
  </section>

  <div v-if="kitchen.selected.length" aria-live="polite">
    <section>
      <h2>Môžem uvariť <span class="count green">{{ ready.length }}</span></h2>
      <RecipeList :recipes="ready" empty-text="Zatiaľ nemáš všetky suroviny na žiadny recept. Skús pridať ďalšiu." />
    </section>
    <section>
      <h2>Chýba jedna surovina <span class="count">{{ almost.length }}</span></h2>
      <RecipeList :recipes="almost" empty-text="Momentálne ti pri žiadnom recepte nechýba práve jedna surovina." />
    </section>
  </div>
  <section v-else>
    <div class="section-row">
      <h2>Tipy na dnes</h2>
      <RouterLink class="link" to="/recepty">Všetky recepty <Icon name="arrow" /></RouterLink>
    </div>
    <RecipeList :recipes="recipes.slice(0, 3)" />
  </section>
</template>
