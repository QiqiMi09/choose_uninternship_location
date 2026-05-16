<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { getInterpretation, RESULT_STORAGE_KEY } from '../utils/score.js'

const router = useRouter()
const result = ref(null)

onMounted(() => {
  const raw = sessionStorage.getItem(RESULT_STORAGE_KEY)
  if (!raw) {
    router.replace('/')
    return
  }
  try {
    result.value = JSON.parse(raw)
  } catch {
    router.replace('/')
  }
})

const interpretation = computed(() => {
  if (!result.value) return null
  return getInterpretation(result.value.hqPercent)
})

function retake() {
  sessionStorage.removeItem(RESULT_STORAGE_KEY)
  router.push('/quiz')
}
</script>

<template>
  <div v-if="result" class="page result">
    <header class="result-header">
      <p class="eyebrow">你的倾向</p>
      <h1>总部 {{ result.hqPercent }}% · 地办 {{ result.fieldPercent }}%</h1>
    </header>

    <section class="card result-card">
      <div
        class="spectrum"
        role="img"
        :aria-label="`总部 ${result.hqPercent}%，地办 ${result.fieldPercent}%`"
      >
        <div class="spectrum-labels">
          <span class="hq-label">总部 {{ result.hqPercent }}%</span>
          <span class="field-label">地办 {{ result.fieldPercent }}%</span>
        </div>
        <div class="spectrum-bar">
          <div class="spectrum-hq" :style="{ width: `${result.hqPercent}%` }" />
          <div class="spectrum-field" :style="{ width: `${result.fieldPercent}%` }" />
        </div>
      </div>
    </section>

    <section v-if="interpretation" class="card interpretation">
      <h2>{{ interpretation.title }}</h2>
      <p>{{ interpretation.body }}</p>
      <p class="hint">{{ interpretation.hint }}</p>
    </section>

    <div class="result-actions">
      <button type="button" class="btn primary" @click="retake">再测一次</button>
      <router-link to="/compare" class="btn secondary">查看对照表</router-link>
      <router-link to="/" class="link-secondary">返回首页</router-link>
    </div>

    <p class="disclaimer">结果仅供参考，不替代你对具体岗位与国家地区的判断。</p>
  </div>
</template>
