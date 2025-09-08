<template>
  <div class="pt-16 bg-netflix-black min-h-screen">
    <!-- Hero Section -->
    <div class="relative h-96 md:h-screen bg-gradient-to-r from-black via-transparent to-black">
      <div 
        v-if="featuredMovie"
        class="absolute inset-0 bg-cover bg-center"
        :style="{ backgroundImage: `url(${backdropUrl})` }"
      >
        <div class="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>
      
      <div class="relative z-10 flex items-center h-full px-4 md:px-8">
        <div class="max-w-2xl">
          <h1 v-if="featuredMovie" class="text-4xl md:text-6xl font-bold mb-4">
            {{ featuredMovie.title }}
          </h1>
          <p v-if="featuredMovie" class="text-lg md:text-xl mb-6 line-clamp-3">
            {{ featuredMovie.overview }}
          </p>
          <div class="flex space-x-4">
            <button @click="playFeatured" class="btn-primary px-8 py-3 text-lg">
              ▶ Play
            </button>
            <button @click="viewFeaturedDetails" class="btn-secondary px-8 py-3 text-lg">
              ℹ More Info
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Movie Rows -->
    <div class="pb-12">
      <MovieRow 
        v-if="trendingMovies.length"
        title="Trending Now" 
        :movies="trendingMovies" 
      />
      
      <MovieRow 
        v-if="popularMovies.length"
        title="Popular Movies" 
        :movies="popularMovies" 
      />
      
      <MovieRow 
        v-if="ourMovies.length"
        title="Our Collection" 
        :movies="ourMovies" 
      />
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import MovieRow from '../components/MovieRow.vue'

export default {
  name: 'Home',
  components: {
    MovieRow
  },
  setup() {
    const store = useStore()
    const router = useRouter()

    const trendingMovies = computed(() => store.getters['movies/trendingMovies'])
    const popularMovies = computed(() => store.getters['movies/popularMovies'])
    const ourMovies = computed(() => store.getters['movies/allMovies'])
      const showMovie =  computed(()=>store.state.movies.isModalOpen)
    console.log('showMovie',showMovie.value)

    const featuredMovie = computed(() => {
      return trendingMovies.value[0] || popularMovies.value[0] || null
    })

    const backdropUrl = computed(() => {
      if (featuredMovie.value?.backdrop_path) {
        return featuredMovie.value.backdrop_path.startsWith('http')
          ? featuredMovie.value.backdrop_path
          : `https://image.tmdb.org/t/p/original${featuredMovie.value.backdrop_path}`
      }
      return 'https://via.placeholder.com/1920x1080/333/fff?text=Featured+Movie'
    })

    const playFeatured = () => {
      if (featuredMovie.value) {
        const movieId = featuredMovie.value.id || featuredMovie.value.tmdb_id
        router.push(`/movie/${movieId}`)
        store.dispatch('movies/openModal')
      }
    }

    const viewFeaturedDetails = () => {
      if (featuredMovie.value) {
        console.log('movieId',featuredMovie.value.id)
        const movieId = featuredMovie.value.id || featuredMovie.value.tmdb_id
        router.push(`/movie/${movieId}`)
      }
    }

    onMounted(async () => {
      await Promise.all([
        store.dispatch('movies/fetchTrendingMovies'),
        store.dispatch('movies/fetchPopularMovies'),
        store.dispatch('movies/fetchMovies')
      ])
    })

    return {
      trendingMovies,
      popularMovies,
      ourMovies,
      featuredMovie,
      backdropUrl,
      playFeatured,
      viewFeaturedDetails
    }
  }
}
</script>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>