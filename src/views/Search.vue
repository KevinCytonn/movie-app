<template>
  <div class="pt-20 px-4 md:px-8 min-h-screen bg-netflix-black">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold mb-6">Search Movies</h1>
      
      <!-- Search Bar -->
      <div class="mb-8">
        <div class="relative">
          <input
            v-model="searchQuery"
            @input="handleSearch"
            type="text"
            placeholder="Search for movies..."
            class="input-field w-full pl-12 py-3 text-lg"
          />
          <svg class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="flex justify-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-netflix-red"></div>
      </div>

      <!-- Search Results -->
      <div v-else-if="searchResults.length" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        <MovieCard 
          v-for="movie in searchResults" 
          :key="movie.id" 
          :movie="movie" 
        />
      </div>

      <!-- No Results -->
      <div v-else-if="searchQuery && !loading" class="text-center py-12">
        <p class="text-xl text-gray-400">No movies found for "{{ searchQuery }}"</p>
      </div>

      <!-- Popular Movies (when no search) -->
      <div v-else class="space-y-8">
        <MovieRow 
          v-if="popularMovies.length"
          title="Popular Movies" 
          :movies="popularMovies" 
        />
        
        <MovieRow 
          v-if="trendingMovies.length"
          title="Trending Now" 
          :movies="trendingMovies" 
        />
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import MovieCard from '../components/MovieCard.vue'
import MovieRow from '../components/MovieRow.vue'

export default {
  name: 'Search',
  components: {
    MovieCard,
    MovieRow
  },
  setup() {
    const store = useStore()
    const searchQuery = ref('')
    let searchTimeout = null

    const loading = computed(() => store.state.movies.loading)
    const searchResults = computed(() => store.getters['movies/searchResults'])
    const popularMovies = computed(() => store.getters['movies/popularMovies'])
    const trendingMovies = computed(() => store.getters['movies/trendingMovies'])

    const handleSearch = () => {
      clearTimeout(searchTimeout)
      
      if (searchQuery.value.trim()) {
        searchTimeout = setTimeout(() => {
          store.dispatch('movies/searchMovies', searchQuery.value.trim())
        }, 500)
      }
    }

    onMounted(async () => {
      await Promise.all([
        store.dispatch('movies/fetchPopularMovies'),
        store.dispatch('movies/fetchTrendingMovies')
      ])
    })

    return {
      searchQuery,
      loading,
      searchResults,
      popularMovies,
      trendingMovies,
      handleSearch
    }
  }
}
</script>