import { apiClient } from '../client'

export const authService = {
  async login(credentials) {
    try {
      return await apiClient.post('/auth/login', credentials)
    } catch (error) {
      console.error('Login error:', error)
      throw error
    }
  },

  async register(userData) {
    try {
      return await apiClient.post('/auth/register', userData)
    } catch (error) {
      console.error('Registration error:', error)
      throw error
    }
  },

  async getCurrentUser() {
    try {
      return await apiClient.get('/auth/me')
    } catch (error) {
      console.error('Get current user error:', error)
      throw error
    }
  },

  async logout() {
    try {
      return await apiClient.post('/auth/logout')
    } catch (error) {
      console.error('Logout error:', error)
      // Don't throw, logout should succeed even if API call fails
    }
  },

  async refreshToken() {
    try {
      return await apiClient.post('/auth/refresh')
    } catch (error) {
      console.error('Refresh token error:', error)
      throw error
    }
  },
}

