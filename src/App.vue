<script setup>
import { RouterView } from 'vue-router'
import PixelBackdrop from './components/PixelBackdrop.vue'
</script>

<template>
  <div class="app-shell">
    <PixelBackdrop />
    <RouterView />
  </div>
</template>
