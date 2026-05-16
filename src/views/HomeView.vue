<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function startQuiz() {
  router.push('/quiz')
}
</script>

<template>
  <div class="page home">
    <header class="hero">
      <p class="eyebrow">1分钟自测</p>
      <h1>联合国实习去地办还是去总部？</h1>
      <p class="lead">
        10 道简单小问题。不评判能不能进联合国，只帮你看哪边更贴你的工作方式与生活预期。
      </p>
    </header>

    <button type="button" class="btn primary home-start" @click="startQuiz">开始测试</button>

    <router-link to="/compare" class="link-secondary">先看地办 vs 总部对照表</router-link>

    <p class="disclaimer">
      仅代表本momo的经历和观察，不代表任何机构官方立场。
    </p>
  </div>
</template>
