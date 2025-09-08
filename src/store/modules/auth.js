import axios from 'axios'

const state = {
  user: JSON.parse(localStorage.getItem('user')) || null,
  token: localStorage.getItem('token') || null,
  loading: false,
  error: null
}

const getters = {
  isAuthenticated: state => !!state.token,
  currentUser: state => state.user,
  isAdmin: state => state.user?.role === 'admin'
}

const mutations = {
  SET_LOADING(state, loading) {
    state.loading = loading
  },
  SET_ERROR(state, error) {
    state.error = error
  },
  SET_USER(state, user) {
    state.user = user
    localStorage.setItem('user', JSON.stringify(user))
  },
  SET_TOKEN(state, token) {
    state.token = token
    localStorage.setItem('token', token)
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
  },
  CLEAR_AUTH(state) {
    state.user = null
    state.token = null
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    delete axios.defaults.headers.common['Authorization']
  }
}

const actions = {
  async login({ commit }, credentials) {
    try {
      commit('SET_LOADING', true)
      commit('SET_ERROR', null)
      
      const response = await axios.post('/api/auth/login', credentials)
      const { token, user } = response.data
      
      commit('SET_TOKEN', token)
      commit('SET_USER', user)
      
      return { success: true }
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed'
      commit('SET_ERROR', message)
      return { success: false, message }
    } finally {
      commit('SET_LOADING', false)
    }
  },

  async register({ commit }, userData) {
    try {
      commit('SET_LOADING', true)
      commit('SET_ERROR', null)
      
      await axios.post('/api/auth/register', userData)
      
      return { success: true }
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed'
      commit('SET_ERROR', message)
      return { success: false, message }
    } finally {
      commit('SET_LOADING', false)
    }
  },

  logout({ commit }) {
    commit('CLEAR_AUTH')
  },

  initializeAuth({ commit }) {
    const token = localStorage.getItem('token')
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    }
  },
  async fetchUser({ commit, state }) {
  try {
    if (!state.token) return
    
    commit('SET_LOADING', true)
    const response = await axios.get('/api/auth/me')  
    commit('SET_USER', response.data)
  } catch (error) {
    console.error('Failed to fetch user:', error)
    if (error.response?.status === 401) {
      commit('CLEAR_AUTH')
    }
  } finally {
    commit('SET_LOADING', false)
  }
}
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}