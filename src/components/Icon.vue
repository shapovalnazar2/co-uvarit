<script setup>
defineProps({ name: { type: String, required: true } })

const paths = {
  home: 'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
  book: 'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
  heart: 'M12 21 3.8 13A5.8 5.8 0 0 1 12 4.8 5.8 5.8 0 0 1 20.2 13Z',
  basket: 'M2 9h20l-3 12H5ZM6 9l4-6m8 6-4-6M9 13v4m6-4v4',
  reset: 'M3 4v6h6M3 10a9 9 0 1 1 1 7',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  arrow: 'M3 12h18m-7-7 7 7-7 7',
  check: 'M4 12l5 5L20 6',
  plus: 'M5 12h14M12 5v14',
  search: 'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 6 6',
}
</script>

<template>
  <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path :d="paths[name]" />
  </svg>
</template>
