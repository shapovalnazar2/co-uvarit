<script setup>
import { computed } from 'vue'
import { useKitchenStore } from '../stores/kitchen.js'
import Icon from './Icon.vue'

const props = defineProps({
  recipe: { type: Object, required: true },
  showText: Boolean,
})

const kitchen = useKitchenStore()
const saved = computed(() => kitchen.favorites.includes(props.recipe.id))
const label = computed(() => saved.value ? 'Odstrániť z obľúbených' : 'Pridať k obľúbeným')
</script>

<template>
  <button type="button" class="favorite" :aria-pressed="saved" :title="label"
    :aria-label="label + ' – ' + recipe.name" @click="kitchen.toggleFavorite(recipe.id)">
    <Icon name="heart" />
    <span v-if="showText">{{ label }}</span>
  </button>
</template>
