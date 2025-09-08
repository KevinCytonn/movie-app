<template>
  <div class="min-h-screen flex items-center justify-center bg-netflix-black">
    <div class="max-w-md w-full space-y-8 p-8">
      <div>
        <h1 class="text-4xl font-bold text-netflix-red text-center mb-2">MovieFlix</h1>
        <h2 class="text-2xl font-bold text-center text-white">Create Account</h2>
      </div>
      
      <form @submit.prevent="handleRegister" class="mt-8 space-y-6">
        <div v-if="error" class="bg-red-600 text-white p-3 rounded text-sm">
          {{ error }}
        </div>
        
        <div v-if="success" class="bg-green-600 text-white p-3 rounded text-sm">
          Account created successfully! Please sign in.
        </div>

        <div class="space-y-4">
          <div class="flex space-x-4">
            <input
              v-model="form.firstName"
              type="text"
              required
              class="input-field w-full"
              placeholder="First name"
            />
            <input
              v-model="form.lastName"
              type="text"
              required
              class="input-field w-full"
              placeholder="Last name"
            />
          </div>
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
              minlength="6"
            />
          </div>
        </div>

        <div>
          <button
            type="submit"
            :disabled="loading"
            class="w-full btn-primary py-3 text-lg"
          >
            {{ loading ? 'Creating Account...' : 'Sign Up' }}
          </button>
        </div>

        <div class="text-center">
          <p class="text-gray-400">
            Already have an account? 
            <router-link to="/login" class="text-white hover:underline">
              Sign in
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
  name: 'Register',
  setup() {
    const store = useStore()
    const router = useRouter()
    
    const form = ref({
      firstName: '',
      lastName: '',
      email: '',
      password: ''
    })

    const success = ref(false)
    const loading = computed(() => store.state.auth.loading)
    const error = computed(() => store.state.auth.error)

    const handleRegister = async () => {
      const result = await store.dispatch('auth/register', form.value)
      if (result.success) {
        success.value = true
        setTimeout(() => {
          router.push('/login')
        }, 2000)
      }
    }

    return {
      form,
      success,
      loading,
      error,
      handleRegister
    }
  }
}
</script>