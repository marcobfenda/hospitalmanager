import { defineStore } from 'pinia'
import axios from '../services/api.js'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token'),
    isAuthenticated: false
  }),

  getters: {
    userRole: (state) => state.user?.role,
    userName: (state) => state.user?.name
  },

  actions: {
    async login(credentials) {
      try {
        const response = await axios.post('/login', credentials)
        const { access_token, user } = response.data
        
        this.token = access_token
        this.user = user
        this.isAuthenticated = true
        
        localStorage.setItem('token', access_token)
        localStorage.setItem('user', JSON.stringify(user))
        axios.defaults.headers.common['Authorization'] = `Bearer ${access_token}`
        
        return { success: true }
      } catch (error) {
        console.error('Login failed:', error)
        return { 
          success: false, 
          error: error.response?.data?.error || 'Login failed' 
        }
      }
    },

    async logout() {
      try {
        await axios.post('/logout')
      } catch (error) {
        console.error('Logout error:', error)
      } finally {
        this.user = null
        this.token = null
        this.isAuthenticated = false
        
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        delete axios.defaults.headers.common['Authorization']
      }
    },

    async checkAuth() {
      if (this.token) {
        try {
          axios.defaults.headers.common['Authorization'] = `Bearer ${this.token}`
          const response = await axios.get('/me')
          this.user = response.data.user
          this.isAuthenticated = true
        } catch (error) {
          this.logout()
        }
      }
    },

    async updateProfile(profileData) {
      try {
        const response = await axios.put('/profile', profileData)
        const updatedUser = response.data
        
        // Update the user data in the store
        this.user = updatedUser
        
        // Update localStorage
        localStorage.setItem('user', JSON.stringify(updatedUser))
        
        return { success: true }
      } catch (error) {
        console.error('Profile update failed:', error)
        throw error
      }
    },

    initializeAuth() {
      const token = localStorage.getItem('token')
      const user = localStorage.getItem('user')
      if (token) {
        this.token = token
        this.isAuthenticated = true
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
        
        if (user) {
          this.user = JSON.parse(user)
        } else {
          // Try to fetch user data
          this.checkAuth()
        }
      }
    }
  }
})
