<template>
  <nav class="bg-netflix-black bg-opacity-95 backdrop-blur-sm fixed w-full z-50 px-4 py-3">
    <div class="max-w-7xl mx-auto flex items-center justify-between">
      <!-- Logo -->
      <div class="flex items-center space-x-8">
        <router-link to="/" class="text-netflix-red text-2xl font-bold">
          MovieFlix
        </router-link>
        
        <!-- Navigation Links -->
        <div class="hidden md:flex space-x-6">
          <router-link to="/" class="hover:text-gray-300 transition-colors">
            Home
          </router-link>
          <router-link to="/search" class="hover:text-gray-300 transition-colors">
            Search
          </router-link>
          <router-link v-if="isAdmin" to="/admin" class="hover:text-gray-300 transition-colors">
            Admin
          </router-link>
        </div>
      </div>

      <!-- User Menu -->
      <div class="flex items-center space-x-4">
        <div class="relative">
          <button @click="showUserMenu = !showUserMenu" class="flex items-center space-x-2">
            <div class="w-8 h-8 bg-netflix-red rounded flex items-center justify-center">
              {{ currentUser?.firstName?.charAt(0) || 'U' }}
            </div>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          
          <!-- Dropdown Menu -->
          <div v-if="showUserMenu" class="absolute right-0 mt-2 w-48 bg-netflix-dark rounded-md shadow-lg py-1">
            <div class="px-4 py-2 text-sm text-gray-300 border-b border-gray-600">
              {{ currentUser?.firstName }} {{ currentUser?.lastName }}
            </div>
            <button @click="logout" class="block w-full text-left px-4 py-2 text-sm hover:bg-netflix-gray">
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Mobile Navigation -->
    <div class="md:hidden mt-4 pt-4 border-t border-gray-700">
      <div class="flex flex-wrap space-x-6">
        <router-link to="/" class="hover:text-gray-300 transition-colors">
          Home
        </router-link>
        <router-link to="/search" class="hover:text-gray-300 transition-colors">
          Search
        </router-link>
        <router-link v-if="isAdmin" to="/admin" class="hover:text-gray-300 transition-colors">
          Admin
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script>
import { ref, computed } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'

export default {
  name: 'Navbar',
  setup() {
    const store = useStore()
    const router = useRouter()
    const showUserMenu = ref(false)

    const currentUser = computed(() => store.getters['auth/currentUser'])
    const isAdmin = computed(() => store.getters['auth/isAdmin'])

    const logout = () => {
      store.dispatch('auth/logout')
      router.push('/login')
    }

    return {
      showUserMenu,
      currentUser,
      isAdmin,
      logout
    }
  }
}
</script>