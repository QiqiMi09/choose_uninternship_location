<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { agreementLabels, questions } from '../data/questions.js'
import { calculateResult, RESULT_STORAGE_KEY } from '../utils/score.js'

const router = useRouter()
const currentIndex = ref(0)
/** @type {import('vue').Ref<(number | null)[]>} */
const answers = ref(questions.map(() => null))

const currentQuestion = computed(() => questions[currentIndex.value])
const progress = computed(() => ((currentIndex.value + 1) / questions.length) * 100)

function selectOption(optionIndex) {
  answers.value[currentIndex.value] = optionIndex

  if (currentIndex.value < questions.length - 1) {
    setTimeout(() => {
      currentIndex.value += 1
    }, 280)
    return
  }

  const payload = calculateResult(answers.value)
  sessionStorage.setItem(RESULT_STORAGE_KEY, JSON.stringify(payload))
  setTimeout(() => {
    router.replace('/result')
  }, 280)
}

function goBack() {
  if (currentIndex.value > 0) {
    currentIndex.value -= 1
  }
}

function resetQuiz() {
  currentIndex.value = 0
  answers.value = questions.map(() => null)
}

onMounted(resetQuiz)
</script>

<template>
  <div class="page quiz">
    <header class="quiz-header">
      <button
        type="button"
        class="btn-text"
        :disabled="currentIndex === 0"
        @click="goBack"
      >
        上一题
      </button>
      <span class="quiz-progress-label">{{ currentIndex + 1 }} / {{ questions.length }}</span>
    </header>

    <div class="progress-track" aria-hidden="true">
      <div class="progress-fill" :style="{ width: `${progress}%` }" />
    </div>

    <section class="card quiz-card">
      <p class="quiz-number">第 {{ currentQuestion.id }} 题</p>
      <h2 class="quiz-statement">{{ currentQuestion.text }}</h2>

      <div class="options" role="list">
        <button
          v-for="(label, index) in agreementLabels"
          :key="index"
          type="button"
          class="option-btn"
          :class="{ selected: answers[currentIndex] === index }"
          @click="selectOption(index)"
        >
          {{ label }}
        </button>
      </div>
    </section>
  </div>
</template>
