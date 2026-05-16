<script setup>
import { compareRows } from '../data/compare.js'
</script>

<template>
  <div class="page compare">
    <header class="hero compact">
      <router-link to="/" class="back-link">← 返回</router-link>
      <h1>地办 vs 总部</h1>
      <p class="lead">完整对照表，配合自测结果一起看。</p>
    </header>

    <div class="compare-list">
      <article v-for="row in compareRows" :key="row.dimension" class="card compare-row">
        <h2>{{ row.dimension }}</h2>
        <div class="compare-cols">
          <div class="col field-col">
            <h3>地办</h3>
            <p>{{ row.field }}</p>
          </div>
          <div class="col hq-col">
            <h3>总部</h3>
            <p>{{ row.hq }}</p>
          </div>
        </div>
      </article>
    </div>

    <router-link to="/quiz" class="btn primary block">去做自测</router-link>
  </div>
</template>
