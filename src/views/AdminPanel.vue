<template>
  <div class="pt-20 px-4 md:px-8 min-h-screen bg-netflix-black">
    <div class="max-w-6xl mx-auto">
      <h1 class="text-3xl font-bold mb-8">Admin Panel</h1>

      <!-- Add Movie Form -->
      <div class="bg-netflix-gray rounded-lg p-6 mb-8">
        <h2 class="text-xl font-bold mb-4">Add New Movie</h2>
        
        <form @submit.prevent="handleAddMovie" class="space-y-4">
          <div class="grid md:grid-cols-2 gap-4">
            <input
              v-model="newMovie.title"
              type="text"
              placeholder="Movie Title"
              required
              class="input-field"
            />
            <input
              v-model="newMovie.tmdbId"
              type="number"
              placeholder="TMDB ID (optional)"
              class="input-field"
            />
          </div>
          
          <textarea
            v-model="newMovie.overview"
            placeholder="Movie Description"
            rows="3"
            required
            class="input-field w-full"
          ></textarea>
          
          <div class="grid md:grid-cols-2 gap-4">
            <input
              v-model="newMovie.posterPath"
              type="url"
              placeholder="Poster URL"
              class="input-field"
            />
            <input
              v-model="newMovie.backdropPath"
              type="url"
              placeholder="Backdrop URL"
              class="input-field"
            />
          </div>
          
          <div class="grid md:grid-cols-3 gap-4">
            <input
              v-model="newMovie.releaseDate"
              type="date"
              class="input-field"
            />
            <input
              v-model.number="newMovie.voteAverage"
              type="number"
              step="0.1"
              min="0"
              max="10"
              placeholder="Rating (0-10)"
              class="input-field"
            />
            <input
              v-model="newMovie.videoUrl"
              type="url"
              placeholder="Video URL"
              class="input-field"
            />
          </div>
          
          <button type="submit" class="btn-primary">
            Add Movie
          </button>
        </form>
        
        <div v-if="addMessage" class="mt-4 p-3 rounded" :class="addMessage.type === 'success' ? 'bg-green-600' : 'bg-red-600'">
          {{ addMessage.text }}
        </div>
      </div>

      <!-- Movie Search from TMDB -->
      <div class="bg-netflix-gray rounded-lg p-6 mb-8">
        <h2 class="text-xl font-bold mb-4">Search TMDB Movies</h2>
        
        <div class="mb-4">
          <input
            v-model="searchQuery"
            @input="handleTMDBSearch"
            type="text"
            placeholder="Search movies on TMDB..."
            class="input-field w-full"
          />
        </div>
        
        <div v-if="tmdbResults.length" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <div v-for="movie in tmdbResults" :key="movie.id" class="bg-netflix-dark rounded-lg p-4">
            <img 
              :src="`https://image.tmdb.org/t/p/w200${movie.poster_path}`" 
              :alt="movie.title"
              class="w-full h-48 object-cover rounded mb-2"
              @error="$event.target.src = 'https://via.placeholder.com/200x300/333/fff?text=No+Image'"
            />
            <h3 class="font-bold text-sm mb-2">{{ movie.title }}</h3>
            <p class="text-xs text-gray-400 mb-2">{{ movie.release_date?.substring(0, 4) }}</p>
            <button @click="addFromTMDB(movie)" class="btn-primary text-xs w-full">
              Add Movie
            </button>
          </div>
        </div>
      </div>

      <!-- Existing Movies -->
      <div class="bg-netflix-gray rounded-lg p-6">
        <h2 class="text-xl font-bold mb-4">Manage Movies</h2>
        
        <div class="overflow-x-auto">
          <table class="w-full text-left">
            <thead>
              <tr class="border-b border-gray-600">
                <th class="pb-2">Title</th>
                <th class="pb-2">Rating</th>
                <th class="pb-2">Release Date</th>
                <th class="pb-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="movie in movies" :key="movie.id" class="border-b border-gray-700">
                <td class="py-3">
                  <div class="flex items-center space-x-3">
                    <img 
                      :src="movie.poster_path?.startsWith('http') ? movie.poster_path : `https://image.tmdb.org/t/p/w92${movie.poster_path}`" 
                      :alt="movie.title"
                      class="w-12 h-16 object-cover rounded"
                      @error="$event.target.src = 'https://via.placeholder.com/92x138/333/fff?text=No+Image'"
                    />
                    <span class="font-medium">{{ movie.title }}</span>
                  </div>
                </td>
                <td class="py-3">{{ movie.vote_average || 'N/A' }}</td>
                <td class="py-3">{{ formatDate(movie.release_date) }}</td>
                <td class="py-3">
                  <button 
                    @click="deleteMovie(movie.id)" 
                    class="text-red-500 hover:text-red-400 text-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import axios from 'axios'

export default {
  name: 'AdminPanel',
  setup() {
    const store = useStore()
    
    const newMovie = ref({
      title: '',
      tmdbId: '',
      overview: '',
      posterPath: '',
      backdropPath: '',
      releaseDate: '',
      voteAverage: '',
      videoUrl: ''
    })

    const searchQuery = ref('')
    const tmdbResults = ref([])
    const addMessage = ref(null)
    let searchTimeout = null

    const movies = computed(() => store.getters['movies/allMovies'])

    const handleAddMovie = async () => {
      const result = await store.dispatch('movies/addMovie', {
        tmdbId: newMovie.value.tmdbId || null,
        title: newMovie.value.title,
        overview: newMovie.value.overview,
        posterPath: newMovie.value.posterPath || null,
        backdropPath: newMovie.value.backdropPath || null,
        releaseDate: newMovie.value.releaseDate || null,
        genreIds: [],
        voteAverage: newMovie.value.voteAverage || null,
        voteCount: 0,
        videoUrl: newMovie.value.videoUrl || null
      })

      if (result.success) {
        addMessage.value = { type: 'success', text: 'Movie added successfully!' }
        resetForm()
      } else {
        addMessage.value = { type: 'error', text: result.message }
      }

      setTimeout(() => {
        addMessage.value = null
      }, 3000)
    }

    const handleTMDBSearch = () => {
      clearTimeout(searchTimeout)
      
      if (searchQuery.value.trim()) {
        searchTimeout = setTimeout(async () => {
          try {
            const response = await axios.get(`/api/tmdb/search?query=${searchQuery.value.trim()}`)
            tmdbResults.value = response.data.results.slice(0, 12)
          } catch (error) {
            console.error('TMDB search error:', error)
          }
        }, 500)
      } else {
        tmdbResults.value = []
      }
    }

    const addFromTMDB = (tmdbMovie) => {
      newMovie.value = {
        title: tmdbMovie.title,
        tmdbId: tmdbMovie.id,
        overview: tmdbMovie.overview,
        posterPath: `https://image.tmdb.org/t/p/w500${tmdbMovie.poster_path}`,
        backdropPath: `https://image.tmdb.org/t/p/original${tmdbMovie.backdrop_path}`,
        releaseDate: tmdbMovie.release_date,
        voteAverage: tmdbMovie.vote_average,
        videoUrl: ''
      }
    }

    const deleteMovie = async (movieId) => {
      if (confirm('Are you sure you want to delete this movie?')) {
        const result = await store.dispatch('movies/deleteMovie', movieId)
        if (result.success) {
          addMessage.value = { type: 'success', text: 'Movie deleted successfully!' }
        } else {
          addMessage.value = { type: 'error', text: result.message }
        }

        setTimeout(() => {
          addMessage.value = null
        }, 3000)
      }
    }

    const resetForm = () => {
      newMovie.value = {
        title: '',
        tmdbId: '',
        overview: '',
        posterPath: '',
        backdropPath: '',
        releaseDate: '',
        voteAverage: '',
        videoUrl: ''
      }
    }

    const formatDate = (dateString) => {
      if (!dateString) return 'N/A'
      return new Date(dateString).toLocaleDateString()
    }

    onMounted(() => {
      store.dispatch('movies/fetchMovies')
    })

    return {
      newMovie,
      searchQuery,
      tmdbResults,
      addMessage,
      movies,
      handleAddMovie,
      handleTMDBSearch,
      addFromTMDB,
      deleteMovie,
      formatDate
    }
  }
}
</script>