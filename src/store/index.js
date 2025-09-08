import { createStore } from 'vuex'
import auth from './modules/auth'
import movies from './modules/movies'

export default createStore({
  modules: {
    auth,
    movies
  }
})