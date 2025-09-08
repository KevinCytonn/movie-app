import { createRouter, createWebHistory } from 'vue-router'
import store from '../store'
import Home from '../views/Home.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import MovieDetail from '../views/MovieDetail.vue'
import AdminPanel from '../views/AdminPanel.vue'
import Search from '../views/Search.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { requiresAuth: true }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/register',
    name: 'Register',
    component: Register
  },
  {
    path: '/movie/:id',
    name: 'MovieDetail',
    component: MovieDetail,
    meta: { requiresAuth: true }
  },
  {
    path: '/admin',
    name: 'AdminPanel',
    component: AdminPanel,
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/search',
    name: 'Search',
    component: Search,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const isAuthenticated = store.getters['auth/isAuthenticated'] 
  const user = store.state.auth.user

  console.log('Router guard - isAuthenticated:', isAuthenticated)
  console.log('Router guard - user:', user)

  if (to.meta.requiresAuth && !isAuthenticated) {
    console.log('Redirecting to login: Authentication required')
    next('/login')
  } else if (to.meta.requiresAdmin && user?.role !== 'admin') {
    console.log('Redirecting to home: Admin access required')
    next('/')
  } else {
    console.log('Proceeding to route')
    next()
  }
})

export default router