import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import QuizView from '../views/QuizView.vue'
import ResultView from '../views/ResultView.vue'
import CompareView from '../views/CompareView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/quiz', name: 'quiz', component: QuizView },
    { path: '/result', name: 'result', component: ResultView },
    { path: '/compare', name: 'compare', component: CompareView },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
