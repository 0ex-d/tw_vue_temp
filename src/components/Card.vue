<template>
  <div
    :class="[
      'bg-white rounded-2xl shadow-xl p-8',
      { 'hover:shadow-2xl transition-shadow duration-300': hover }
    ]"
  >
    <slot />
  </div>
</template>

<script setup>
defineProps({
  hover: {
    type: Boolean,
    default: false
  }
})
</script>

