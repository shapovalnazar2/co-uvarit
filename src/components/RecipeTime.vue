<script setup>
import Icon from './Icon.vue'

defineProps({ minutes: { type: Number, required: true } })
</script>

<template>
  <time :datetime="'PT' + minutes + 'M'"><Icon name="clock" />{{ minutes }} min</time>
</template>
