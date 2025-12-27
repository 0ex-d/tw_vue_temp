<template>
  <div id="app">
    <div v-if="isInitializing" class="fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50">
      <div class="text-center">
        <LoadingSpinner size="lg" class="mx-auto mb-4 text-indigo-600" />
        <p class="text-gray-600">Loading...</p>
      </div>
    </div>

    <nav class="bg-white shadow-sm border-b">
      <div class="container mx-auto px-4">
        <div class="flex items-center justify-between h-16">
          <div class="flex items-center space-x-8">
            <router-link
              to="/"
              class="text-xl font-bold text-gray-900 hover:text-indigo-600 transition-colors"
            >
              Vue Template
            </router-link>
            <div class="flex space-x-4">
              <router-link
                to="/"
                class="text-gray-700 hover:text-indigo-600 transition-colors"
                active-class="text-indigo-600 font-semibold"
              >
                Home
              </router-link>
              <router-link
                to="/about"
                class="text-gray-700 hover:text-indigo-600 transition-colors"
                active-class="text-indigo-600 font-semibold"
              >
                About
              </router-link>
            </div>
          </div>
          
          <div class="flex items-center space-x-4">
            <template v-if="isAuthenticated">
              <div class="flex items-center space-x-3">
                <div class="text-right">
                  <p class="text-sm font-medium text-gray-900">{{ user?.name }}</p>
                  <p class="text-xs text-gray-500">{{ user?.email }}</p>
                </div>
                <Button 
                  variant="secondary" 
                  size="sm" 
                  @click="handleLogout"
                  :loading="isLoggingOut"
                >
                  <span v-if="!isLoggingOut">Logout</span>
                </Button>
              </div>
            </template>
            <template v-else>
              <div class="flex space-x-2">
                <router-link to="/login">
                  <Button variant="secondary" size="sm">Login</Button>
                </router-link>
                <router-link to="/register">
                  <Button variant="primary" size="sm">Sign Up</Button>
                </router-link>
              </div>
            </template>
          </div>
        </div>
      </div>
    </nav>


    <router-view />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuth } from '@/composables/useAuth'
import Button from '@/components/Button.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const { user, isAuthenticated, initAuth, logout } = useAuth()
const isInitializing = ref(true)
const isLoggingOut = ref(false)

// Initialize auth on app mount
onMounted(async () => {
  try {
    await new Promise(resolve => setTimeout(resolve, 300)) // Small delay for smooth UX
    initAuth()
  } finally {
    isInitializing.value = false
  }
})

const handleLogout = async () => {
  isLoggingOut.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 300)) // Small delay for smooth UX
    logout()
  } finally {
    isLoggingOut.value = false
  }
}
</script>

