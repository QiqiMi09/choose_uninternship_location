<script setup>
/** 装饰用像素点：蓝（总部）/ 绿（地办），白底上轻量点缀 */
const pixels = [
  { x: 8, y: 6, color: 'hq' },
  { x: 8, y: 10, color: 'hq' },
  { x: 14, y: 22, color: 'field' },
  { x: 18, y: 26, color: 'field' },
  { x: 72, y: 58, color: 'hq' },
  { x: 76, y: 58, color: 'hq' },
  { x: 80, y: 62, color: 'hq' },
  { x: 84, y: 58, color: 'field' },
  { x: 88, y: 62, color: 'field' },
  { x: 92, y: 66, color: 'field' },
  { x: 86, y: 70, color: 'field' },
  { x: 78, y: 18, color: 'field' },
  { x: 92, y: 12, color: 'hq' },
]
</script>

<template>
  <div class="pixel-backdrop" aria-hidden="true">
    <span
      v-for="(p, i) in pixels"
      :key="i"
      class="pixel"
      :class="p.color"
      :style="{ left: `${p.x}%`, top: `${p.y}%` }"
    />
  </div>
</template>
