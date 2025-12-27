<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <div class="container mx-auto px-4 py-16">
      <div class="max-w-4xl mx-auto">
        <!-- Header -->
        <header class="text-center mb-12">
          <h1 class="text-5xl font-bold text-gray-900 mb-4">
            Vue + Tailwind CSS
          </h1>
          <p class="text-xl text-gray-600">
            A modern project template ready to build amazing things
          </p>
          <!-- User Welcome -->
          <div v-if="user" class="mt-4">
            <p class="text-lg text-indigo-600 font-medium">
              Welcome back, {{ user.name }}! 👋
            </p>
          </div>
        </header>


        <!-- Counter Example -->
        <Card>
          <h2 class="text-2xl font-semibold text-gray-800 mb-6">
            Interactive Example
          </h2>
          <div class="text-center">
            <div class="relative mb-6 min-h-[80px] flex items-center justify-center">
              <template v-if="isLoading">
                <div class="flex flex-col items-center gap-3">
                  <LoadingSpinner size="lg" class="text-indigo-600" />
                  <p class="text-sm text-gray-500">Loading counter...</p>
                </div>
              </template>
              <template v-else>
                <div class="text-6xl font-bold text-indigo-600" :class="{ 'opacity-50': isSaving }">
                  {{ count }}
                </div>
                <div v-if="isSaving" class="absolute inset-0 flex items-center justify-center">
                  <LoadingSpinner size="lg" class="text-indigo-600" />
                </div>
              </template>
            </div>
            <div class="flex gap-4 justify-center">
              <Button 
                variant="danger" 
                @click="decrement"
                :loading="activeAction === 'decrement'"
                :disabled="isSaving || isLoading"
              >
                Decrement
              </Button>
              <Button 
                variant="secondary" 
                @click="reset"
                :loading="activeAction === 'reset'"
                :disabled="isSaving || isLoading"
              >
                Reset
              </Button>
              <Button 
                variant="primary" 
                @click="increment"
                :loading="activeAction === 'increment'"
                :disabled="isSaving || isLoading"
              >
                Increment
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useAuth } from '@/composables/useAuth'
import Card from '@/components/Card.vue'
import Button from '@/components/Button.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const { user } = useAuth()
const STORAGE_KEY = 'counter_value'
const isSaving = ref(false)
const isLoading = ref(true)
const activeAction = ref(null)
const pendingAction = ref(null)

// Load initial value from localStorage
const getStoredCount = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? parseInt(stored, 10) : 0
  } catch (error) {
    console.error('Error reading from localStorage:', error)
    return 0
  }
}

// Save count to localStorage with loading state
const saveCount = async (value, action = null) => {
  activeAction.value = action
  isSaving.value = true
  try {
    // Simulate a small delay for better UX (localStorage is instant)
    await new Promise(resolve => setTimeout(resolve, 150))
    localStorage.setItem(STORAGE_KEY, value.toString())
  } catch (error) {
    console.error('Error saving to localStorage:', error)
  } finally {
    isSaving.value = false
    activeAction.value = null
    pendingAction.value = null
  }
}

const count = ref(0)

// Load from localStorage on mount
onMounted(async () => {
  isLoading.value = true
  try {
    // Simulate loading delay
    await new Promise(resolve => setTimeout(resolve, 300))
    const storedValue = getStoredCount()
    count.value = storedValue
  } finally {
    isLoading.value = false
  }
})

// Watch for changes and save to localStorage
watch(count, (newValue) => {
  if (!isLoading.value) {
    saveCount(newValue, pendingAction.value)
  }
}, { immediate: false })

const increment = () => {
  if (!isSaving.value) {
    pendingAction.value = 'increment'
    count.value++
  }
}

const decrement = () => {
  if (!isSaving.value) {
    pendingAction.value = 'decrement'
    count.value--
  }
}

const reset = async () => {
  if (!isSaving.value) {
    pendingAction.value = 'reset'
    count.value = 0
  }
}
</script>
