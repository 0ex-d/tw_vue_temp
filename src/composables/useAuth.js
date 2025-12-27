import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '@/api/services/authService'
import { setAuthToken, removeAuthToken } from '@/api/client'
import { logger } from '@/utils/logger'

// Global user state
const user = ref(null)
const isLoading = ref(false)
const error = ref(null)

export function useAuth() {
  const router = useRouter()

  // Computed properties
  const isAuthenticated = computed(() => !!user.value)
  const isGuest = computed(() => !user.value)

  /**
   * Initialize auth state from localStorage
   */
  const initAuth = () => {
    const storedUser = localStorage.getItem('user')
    const storedToken = localStorage.getItem('token')
    
    if (storedUser && storedToken) {
      try {
        user.value = JSON.parse(storedUser)
        setAuthToken(storedToken)
      } catch (e) {
        logger.error('Error parsing stored user data:', e)
        clearAuth()
      }
    }
  }

  /**
   * Login user
   */
  const login = async (email, password) => {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await authService.login({ email, password })
      const { user: userData, token } = response
      
      // Store user and token
      user.value = userData
      localStorage.setItem('user', JSON.stringify(userData))
      localStorage.setItem('token', token)
      setAuthToken(token)
      
      return { success: true }
    } catch (err) {
      error.value = err.message || 'Login failed'
      logger.error('Login failed:', err)
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Register new user
   */
  const register = async (userData) => {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await authService.register(userData)
      const { user: newUser, token } = response
      
      // Store user and token
      user.value = newUser
      localStorage.setItem('user', JSON.stringify(newUser))
      localStorage.setItem('token', token)
      setAuthToken(token)
      
      return { success: true }
    } catch (err) {
      error.value = err.message || 'Registration failed'
      logger.error('Registration failed:', err)
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Logout user
   */
  const logout = () => {
    clearAuth()
    router.push('/login')
  }

  /**
   * Clear authentication state
   */
  const clearAuth = () => {
    user.value = null
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    removeAuthToken()
  }

  /**
   * Get current user
   */
  const getCurrentUser = async () => {
    if (!isAuthenticated.value) {
      return null
    }

    isLoading.value = true
    try {
      const userData = await authService.getCurrentUser()
      user.value = userData
      localStorage.setItem('user', JSON.stringify(userData))
      return userData
    } catch (err) {
      // Token might be invalid, clear auth
      clearAuth()
      return null
    } finally {
      isLoading.value = false
    }
  }

  return {
    // State
    user: computed(() => user.value),
    isLoading: computed(() => isLoading.value),
    error: computed(() => error.value),
    
    // Computed
    isAuthenticated,
    isGuest,
    
    // Methods
    initAuth,
    login,
    register,
    logout,
    getCurrentUser,
    clearAuth,
  }
}

