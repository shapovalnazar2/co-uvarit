<script setup>
import Icon from './Icon.vue'

defineProps({
  id: { type: String, required: true },
  name: { type: String, required: true },
  selected: Boolean,
})
const emit = defineEmits(['toggle'])
const base = import.meta.env.BASE_URL
</script>

<template>
  <button type="button" class="product" :aria-pressed="selected" @click="emit('toggle', id)">
    <img :src="base + 'suroviny/' + id + '.webp'" alt="" width="34" height="34">
    {{ name }}
    <Icon :name="selected ? 'check' : 'plus'" />
  </button>
</template>
