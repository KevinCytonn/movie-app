<template>
  <div class="movie-card group relative">
    <div class="aspect-w-2 aspect-h-3">
      <img 
        :src="posterUrl" 
        :alt="movie.title"
        class="w-full h-full object-cover"
        @error="handleImageError"
      >
    </div>
    
    <!-- Hover Overlay -->
    <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-70 transition-opacity duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
      <div class="text-center p-4">
        <h3 class="text-lg font-bold mb-2">{{ movie.title }}</h3>
        <div class="flex items-center justify-center space-x-2 mb-3">
          <div class="flex items-center">
            <svg class="w-4 h-4 text-yellow-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
            <span class="text-sm">{{ movie.vote_average || 'N/A' }}</span>
          </div>
          <span class="text-gray-400 text-xs">{{ releaseYear }}</span>
        </div>
        <div class="flex space-x-2 justify-center">
          <button @click.stop="viewDetails" class="btn-primary text-xs px-3 py-1">
            Details
          </button>
          <button @click.stop="playMovie" class="btn-secondary text-xs px-3 py-1">
            Play
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import {useStore} from 'vuex'

export default {
  name: 'MovieCard',
  props: {
    movie: {
      type: Object,
      required: true
    }
  },
  setup(props) {
    const router = useRouter()
    const store = useStore()

    const posterUrl = computed(() => {
      if (props.movie.poster_path) {
        return props.movie.poster_path.startsWith('http') 
          ? props.movie.poster_path 
          : `https://image.tmdb.org/t/p/w500${props.movie.poster_path}`
      }
      return 'https://via.placeholder.com/300x450/333/fff?text=No+Image'
    })

    const releaseYear = computed(() => {
      if (props.movie.release_date) {
        return new Date(props.movie.release_date).getFullYear()
      }
      return 'N/A'
    })

    const handleImageError = (e) => {
      e.target.src = 'https://via.placeholder.com/300x450/333/fff?text=No+Image'
    }

    const viewDetails = () => {
      const movieId = props.movie.id || props.movie.tmdb_id
      router.push(`/movie/${movieId}`)
    }

    const playMovie = () => {
      const movieId = props.movie.id || props.movie.tmdb_id
      router.push(`/movie/${movieId}`)
       store.dispatch('movies/openModal')
    }

    return {
      posterUrl,
      releaseYear,
      handleImageError,
      viewDetails,
      playMovie
    }
  }
}
</script>