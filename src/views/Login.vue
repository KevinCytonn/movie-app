<template>
  <div class="min-h-screen flex items-center justify-center bg-netflix-black">
    <div class="max-w-md w-full space-y-8 p-8">
      <div>
        <h1 class="text-4xl font-bold text-netflix-red text-center mb-2">MovieFlix</h1>
        <h2 class="text-2xl font-bold text-center text-white">Sign In</h2>
      </div>
      
      <form @submit.prevent="handleLogin" class="mt-8 space-y-6">
        <div v-if="error" class="bg-red-600 text-white p-3 rounded text-sm">
          {{ error }}
        </div>
        
        <div class="space-y-4">
          <div>
            <input
              v-model="form.email"
              type="email"
              required
              class="input-field w-full"
              placeholder="Email address"
            />
          </div>
          <div>
            <input
              v-model="form.password"
              type="password"
              required
              class="input-field w-full"
              placeholder="Password"
            />
          </div>
        </div>

        <div>
          <button
            type="submit"
            :disabled="loading"
            class="w-full btn-primary py-3 text-lg"
          >
            {{ loading ? 'Signing in...' : 'Sign In' }}
          </button>
        </div>

        <div class="text-center">
          <p class="text-gray-400">
            New to MovieFlix? 
            <router-link to="/register" class="text-white hover:underline">
              Sign up now
            </router-link>
          </p>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'

export default {
  name: 'Login',
  setup() {
    const store = useStore()
    const router = useRouter()
    
    const form = ref({
      email: '',
      password: ''
    })

    const loading = computed(() => store.state.auth.loading)
    const error = computed(() => store.state.auth.error)

    const handleLogin = async () => {
      const result = await store.dispatch('auth/login', form.value)
      if (result.success) {
        router.push('/')
      }
    }

    return {
      form,
      loading,
      error,
      handleLogin
    }
  }
}
</script>