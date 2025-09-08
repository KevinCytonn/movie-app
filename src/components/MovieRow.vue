<template>
  <div class="mb-8">
    <h2 class="text-2xl font-bold mb-4 px-4 md:px-8">{{ title }}</h2>
    <div class="relative group">
      <div 
        ref="scrollContainer"
        class="flex space-x-4 overflow-x-auto scrollbar-hide px-4 md:px-8 pb-4"
        style="scroll-behavior: smooth;"
      >
        <div 
          v-for="movie in movies" 
          :key="movie.id || movie.tmdb_id"
          class="flex-shrink-0 w-48 md:w-56"
        >
          <MovieCard :movie="movie" />
        </div>
      </div>
      
      <!-- Scroll Buttons -->
      <button 
        v-if="canScrollLeft"
        @click="scrollLeft"
        class="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-75 rounded-full p-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
        </svg>
      </button>
      
      <button 
        v-if="canScrollRight"
        @click="scrollRight"
        class="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-75 rounded-full p-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
        </svg>
      </button>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue'
import MovieCard from './MovieCard.vue'

export default {
  name: 'MovieRow',
  components: {
    MovieCard
  },
  props: {
    title: {
      type: String,
      required: true
    },
    movies: {
      type: Array,
      required: true
    }
  },
  setup() {
    const scrollContainer = ref(null)
    const canScrollLeft = ref(false)
    const canScrollRight = ref(false)

    const updateScrollButtons = () => {
      if (scrollContainer.value) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollContainer.value
        canScrollLeft.value = scrollLeft > 0
        canScrollRight.value = scrollLeft < scrollWidth - clientWidth - 10
      }
    }

    const scrollLeft = () => {
      if (scrollContainer.value) {
        scrollContainer.value.scrollBy({ left: -300, behavior: 'smooth' })
      }
    }

    const scrollRight = () => {
      if (scrollContainer.value) {
        scrollContainer.value.scrollBy({ left: 300, behavior: 'smooth' })
      }
    }

    onMounted(() => {
      updateScrollButtons()
      if (scrollContainer.value) {
        scrollContainer.value.addEventListener('scroll', updateScrollButtons)
        window.addEventListener('resize', updateScrollButtons)
      }
    })

    onUnmounted(() => {
      if (scrollContainer.value) {
        scrollContainer.value.removeEventListener('scroll', updateScrollButtons)
      }
      window.removeEventListener('resize', updateScrollButtons)
    })

    return {
      scrollContainer,
      canScrollLeft,
      canScrollRight,
      scrollLeft,
      scrollRight
    }
  }
}
</script>

<style scoped>
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
</style>