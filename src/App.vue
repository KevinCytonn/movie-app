<template>
  <div id="app">
    <Navbar v-if="isAuthenticated" />
    <router-view />
  </div>
</template>

<script>
import { computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import Navbar from './components/Navbar.vue'

export default {
  name: 'App',
  components: {
    Navbar
  },
  setup() {
    const store = useStore()

    const isAuthenticated = computed(() => store.getters['auth/isAuthenticated'])

    onMounted(() => {
      store.dispatch('auth/initializeAuth')
      if (store.state.auth.token) {
        store.dispatch('auth/fetchUser')
      }
    })

    return {
      isAuthenticated
    }
  }
}
</script>