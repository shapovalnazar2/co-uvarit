import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import RecipesView from './views/RecipesView.vue'
import DetailView from './views/DetailView.vue'
import FavoritesView from './views/FavoritesView.vue'
import NotFoundView from './views/NotFoundView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'Domov', component: HomeView },
    { path: '/recepty', name: 'Recepty', component: RecipesView },
    { path: '/recepty/:id', name: 'Detail receptu', component: DetailView },
    { path: '/oblubene', name: 'Obľúbené', component: FavoritesView },
    { path: '/:pathMatch(.*)*', name: 'Stránka sa nenašla', component: NotFoundView },
  ],
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { top: 0 }
  },
})

router.afterEach(to => {
  document.title = to.name + ' | Čo uvariť?'
})

export default router
