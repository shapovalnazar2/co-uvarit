import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { products, recipes } from '../data/recipes.js'

function loadIds(key, validIds) {
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (!Array.isArray(saved)) return []
    return validIds.filter(id => saved.includes(id))
  } catch {
    return []
  }
}

function saveIds(key, ids) {
  try {
    localStorage.setItem(key, JSON.stringify(ids))
  } catch {
    // Pri zablokovanom úložisku zostane výber aspoň v pamäti.
  }
}

function toggleId(ids, id) {
  if (ids.includes(id)) return ids.filter(item => item !== id)
  return [...ids, id]
}

export const useKitchenStore = defineStore('kitchen', () => {
  const productKey = 'co-uvarit.products'
  const favoriteKey = 'co-uvarit.favorites'

  // Každý zoznam obnovíme samostatne, aby chyba jedného neovplyvnila druhý.
  const selected = ref(loadIds(productKey, Object.keys(products)))
  const favorites = ref(loadIds(favoriteKey, recipes.map(recipe => recipe.id)))

  watch(selected, ids => saveIds(productKey, ids))
  watch(favorites, ids => saveIds(favoriteKey, ids))

  function toggleProduct(id) {
    selected.value = toggleId(selected.value, id)
  }

  function clearProducts() {
    selected.value = []
  }

  function toggleFavorite(id) {
    favorites.value = toggleId(favorites.value, id)
  }

  return { selected, favorites, toggleProduct, clearProducts, toggleFavorite }
})
