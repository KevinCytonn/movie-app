<template>
  <div v-if="movie" class="pt-16 bg-netflix-black min-h-screen">
    <!-- Movie Header -->
    <div class="relative h-96 md:h-screen">
      <div 
        class="absolute inset-0 bg-cover bg-center"
        :style="{ backgroundImage: `url(${backdropUrl})` }"
      >
        <div class="absolute inset-0 bg-gradient-to-t from-netflix-black via-transparent to-transparent"></div>
      </div>
      
      <div class="relative z-10 flex items-end h-full px-4 md:px-8 pb-12">
        <div class="max-w-4xl">
          <h1 class="text-4xl md:text-6xl font-bold mb-4">{{ movie.title }}</h1>
          <div class="flex items-center space-x-4 mb-4">
            <div class="flex items-center">
              <svg class="w-5 h-5 text-yellow-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
              <span class="text-lg">{{ movie.vote_average || 'N/A' }}</span>
            </div>
            <span class="text-lg">{{ releaseYear }}</span>
          </div>
          <p class="text-lg md:text-xl mb-6 max-w-3xl leading-relaxed">
            {{ movie.overview }}
          </p>
          <div class="flex space-x-4">
            <button @click="playMovie" class="btn-primary px-8 py-3 text-lg">
              ▶ Play Movie
            </button>
            <button @click="goBack" class="btn-secondary px-8 py-3 text-lg">
              ← Back
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Video Player Modal -->
    <div v-if="showMovie" class="fixed inset-0 bg-black z-50 flex items-center justify-center">
      <div class="w-full h-full relative">
        <button 
          @click="closePlayer"
          class="absolute top-4 right-4 z-10 bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-75"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
        
         <iframe
        v-if="movieTrailer && movieTrailer.youtubeUrl"
        :src="movieTrailer.youtubeUrl"
        class="w-full h-full"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      ></iframe>
      </div>
    </div>
       <!-- <p>{{movieTrailer}}</p> -->
    <!-- Movie Details -->
    <div class="px-4 md:px-8 pb-12">
      <div class="max-w-4xl mx-auto">
        <div class="grid md:grid-cols-3 gap-8 mt-8">
          <div class="md:col-span-1">
            <img 
              :src="posterUrl" 
              :alt="movie.title"
              class="w-full rounded-lg shadow-lg"
            >
          </div>
          <div class="md:col-span-2 space-y-4">
            <div>
              <h3 class="text-xl font-bold mb-2">Synopsis</h3>
              <p class="text-gray-300 leading-relaxed">{{ movie.overview }}</p>
            </div>
            
            <div class="grid md:grid-cols-2 gap-4">
              <div>
                <h4 class="font-bold mb-1">Release Date</h4>
                <p class="text-gray-300">{{ formatDate(movie.release_date) }}</p>
              </div>
              <div>
                <h4 class="font-bold mb-1">Rating</h4>
                <p class="text-gray-300">{{ movie.vote_average }}/10 ({{ movie.vote_count }} votes)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-else-if="loading" class="pt-16 flex justify-center items-center min-h-screen bg-netflix-black">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-netflix-red"></div>
  </div>

  <div v-else class="pt-16 flex justify-center items-center min-h-screen bg-netflix-black">
    <p class="text-xl text-gray-400">Movie not found</p>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import { useRoute, useRouter } from 'vue-router'

export default {
  name: 'MovieDetail',
  setup() {
    const store = useStore()
    const route = useRoute()
    const router = useRouter()
    
    // const showPlayer = ref(false)
    const videoPlayer = ref(null)

    const loading = computed(() => store.state.movies.loading)
    const movie = computed(() => store.getters['movies/currentMovie'])
    const showMovie =  computed(()=>store.state.movies.isModalOpen)
    const movieTrailer = computed(()=>store.state.movies.currentMovieTrailer)

    console.log('showMovie',showMovie.value)

    const posterUrl = computed(() => {
      if (movie.value?.poster_path) {
        return movie.value.poster_path.startsWith('http')
          ? movie.value.poster_path
          : `https://image.tmdb.org/t/p/w500${movie.value.poster_path}`
      }
      return 'https://via.placeholder.com/300x450/333/fff?text=No+Image'
    })

    const backdropUrl = computed(() => {
      if (movie.value?.backdrop_path) {
        return movie.value.backdrop_path.startsWith('http')
          ? movie.value.backdrop_path
          : `https://image.tmdb.org/t/p/original${movie.value.backdrop_path}`
      }
      return 'https://via.placeholder.com/1920x1080/333/fff?text=Movie+Backdrop'
    })

    const videoUrl = computed(() => {
      return movie.value?.video_url || 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4'
    })

    const releaseYear = computed(() => {
      if (movie.value?.release_date) {
        return new Date(movie.value.release_date).getFullYear()
      }
      return 'N/A'
    })

    const formatDate = (dateString) => {
      if (!dateString) return 'N/A'
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    }

    const playMovie = () => {
      store.dispatch('movies/openModal')

      
    }

    const closePlayer = () => {
     store.dispatch('movies/closeModal')
      if (videoPlayer.value) {
        videoPlayer.value.pause()
      }
    }

    const goBack = () => {
      router.go(-1)
       store.dispatch('movies/closeModal')
    }

    onMounted(() => {
      const movieId = route.params.id
      console.log('movieId',movieId)
      store.dispatch('movies/fetchMovieDetails', movieId)
      store.dispatch('movies/fetchMovieTrailer',movieId)
    })

    return {
      loading,
      movie,
      videoPlayer,
      posterUrl,
      backdropUrl,
      videoUrl,
      releaseYear,
      formatDate,
      playMovie,
      closePlayer,
      goBack,
      showMovie,
      movieTrailer
      
    }
  }
}
</script>