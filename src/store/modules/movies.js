import axios from "axios";

const state = {
  movies: [],
  popularMovies: [],
  trendingMovies: [],
  searchResults: [],
  favorites: [],
  currentMovie: null,
  currentMovieTrailer: null,
  loading: false,
  error: null,
  isModalOpen: false,
};

const getters = {
  allMovies: (state) => state.movies,
  popularMovies: (state) => state.popularMovies,
  trendingMovies: (state) => state.trendingMovies,
  searchResults: (state) => state.searchResults,
  favorites: (state) => state.favorites,
  currentMovie: (state) => state.currentMovie,
  currentMovieTrailer: (state) => state.currentMovieTrailer,
};

const mutations = {
  SET_MODAL(state, status) {
    state.isModalOpen = status;
  },
  SET_LOADING(state, loading) {
    state.loading = loading;
  },
  SET_ERROR(state, error) {
    state.error = error;
  },
  SET_MOVIES(state, movies) {
    state.movies = movies;
    console.log("all movies:", movies);
  },
  SET_POPULAR_MOVIES(state, movies) {
    state.popularMovies = movies;
    console.log("Popular movies:", movies);
  },
  SET_TRENDING_MOVIES(state, movies) {
    state.trendingMovies = movies;
    console.log("trending movies:", movies);
  },
  SET_SEARCH_RESULTS(state, results) {
    state.searchResults = results;
  },
  SET_FAVORITES(state, favorites) {
    state.favorites = favorites;
  },
  SET_CURRENT_MOVIE(state, movie) {
    state.currentMovie = movie;
  },
  SET_CURRENT_MOVIE_TRAILER(state, trailer) {
    state.currentMovieTrailer = trailer;
  },
  ADD_MOVIE(state, movie) {
    state.movies.unshift(movie);
  },
  REMOVE_MOVIE(state, movieId) {
    state.movies = state.movies.filter((movie) => movie.id !== movieId);
  },
};

const actions = {
  openModal({ commit }) {
    commit("SET_MODAL", true);
  },
  closeModal({ commit }) {
    commit("SET_MODAL", false);
  },

  async fetchMovies({ commit }) {
    try {
      commit("SET_LOADING", true);
      const response = await axios.get("/api/movies");
      commit("SET_MOVIES", response.data);
    } catch (error) {
      commit(
        "SET_ERROR",
        error.response?.data?.message || "Failed to fetch movies"
      );
    } finally {
      commit("SET_LOADING", false);
    }
  },

  async fetchPopularMovies({ commit }) {
    try {
      const response = await axios.get("/api/tmdb/popular");
      commit("SET_POPULAR_MOVIES", response.data.results);
    } catch (error) {
      commit(
        "SET_ERROR",
        error.response?.data?.message || "Failed to fetch popular movies"
      );
    }
  },

  async fetchTrendingMovies({ commit }) {
    try {
      const response = await axios.get("/api/tmdb/trending");
      commit("SET_TRENDING_MOVIES", response.data.results);
    } catch (error) {
      commit(
        "SET_ERROR",
        error.response?.data?.message || "Failed to fetch trending movies"
      );
    }
  },

  async searchMovies({ commit }, query) {
    try {
      commit("SET_LOADING", true);
      const response = await axios.get(`/api/tmdb/search?query=${query}`);
      commit("SET_SEARCH_RESULTS", response.data.results);
    } catch (error) {
      commit(
        "SET_ERROR",
        error.response?.data?.message || "Failed to search movies"
      );
    } finally {
      commit("SET_LOADING", false);
    }
  },

  async fetchMovieDetails({ commit }, id) {
    console.log("movie id", typeof id);
    try {
      commit("SET_LOADING", true);
      const response = await axios.get(`/api/tmdb/movie/${Number(id)}`);
      commit("SET_CURRENT_MOVIE", response.data);
    } catch (error) {
      commit(
        "SET_ERROR",
        error.response?.data?.message || "Failed to fetch movie details"
      );
    } finally {
      commit("SET_LOADING", false);
    }
  },
  async fetchMovieTrailer({ commit }, movieId) {
    try {
      commit("SET_LOADING", true);
      const response = await axios.get(`/api/tmdb/movie/${movieId}/trailer`);
      console.log(response)
      commit("SET_CURRENT_MOVIE_TRAILER", response.data);
      return { success: true, trailer: response.data };
    } catch (error) {
      const message =
        error.response?.data?.message || "Failed to fetch movie trailer";
      commit("SET_ERROR", message);
      return { success: false, message };
    } finally {
      commit("SET_LOADING", false);
    }
  },

  async addMovie({ commit }, movieData) {
    try {
      await axios.post("/api/movies", movieData);
      commit("ADD_MOVIE", movieData);
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || "Failed to add movie";
      return { success: false, message };
    }
  },

  async deleteMovie({ commit }, movieId) {
    try {
      await axios.delete(`/api/movies/${movieId}`);
      commit("REMOVE_MOVIE", movieId);
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || "Failed to delete movie";
      return { success: false, message };
    }
  },
};

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions,
};
