<!-- components/TrailerModal.vue -->
<template>
  <transition name="fade">
    <div v-if="visible" class="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
      <div class="relative w-full max-w-4xl">
        <button 
          @click="close"
          class="absolute -top-12 right-0 z-10 bg-red-600 hover:bg-red-700 rounded-full p-2 transition-colors"
        >
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
        
        <div class="aspect-w-16 aspect-h-9">
          <iframe 
            :src="youtubeEmbedUrl"
            class="w-full h-full rounded-lg"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
import { computed } from 'vue'

export default {
  name: 'TrailerModal',
  props: {
    visible: Boolean,
    trailerData: Object
  },
  emits: ['close'],
  setup(props, { emit }) {
    const youtubeEmbedUrl = computed(() => {
      if (props.trailerData?.trailer?.key) {
        return `https://www.youtube.com/embed/${props.trailerData.trailer.key}?autoplay=1`
      }
      return props.trailerData?.youtubeUrl || ''
    })

    const close = () => {
      emit('close')
    }

    return {
      youtubeEmbedUrl,
      close
    }
  }
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>