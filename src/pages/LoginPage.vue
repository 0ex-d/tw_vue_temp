<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
    <Card class="w-full max-w-md">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
        <p class="text-gray-600">Sign in to your account</p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-6">
        <!-- Error Message -->
        <div v-if="authError" class="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p class="text-sm text-red-600">{{ authError }}</p>
        </div>

        <!-- Email -->
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <input
            id="email"
            v-model="email"
            type="email"
            required
            class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            :class="validationErrors.email ? 'border-red-300' : 'border-gray-300'"
            placeholder="you@example.com"
          />
          <p v-if="validationErrors.email" class="mt-1 text-xs text-red-600">
            {{ validationErrors.email }}
          </p>
        </div>

        <!-- Password -->
        <div>
          <label for="password" class="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>
          <input
            id="password"
            v-model="password"
            type="password"
            required
            class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            :class="validationErrors.password ? 'border-red-300' : 'border-gray-300'"
            placeholder="••••••••"
          />
          <p v-if="validationErrors.password" class="mt-1 text-xs text-red-600">
            {{ validationErrors.password }}
          </p>
        </div>

        <!-- Submit Button -->
        <Button
          type="submit"
          variant="primary"
          size="lg"
          :loading="isLoading"
          :disabled="isLoading"
          class="w-full"
        >
          <span v-if="!isLoading">Sign In</span>
          <span v-else>Signing in...</span>
        </Button>
      </form>

      <!-- Register Link -->
      <div class="mt-6 text-center">
        <p class="text-sm text-gray-600">
          Don't have an account?
          <router-link
            to="/register"
            class="text-indigo-600 hover:text-indigo-700 font-medium"
          >
            Sign up
          </router-link>
        </p>
      </div>
    </Card>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { isValidEmail } from '@/utils/validation'
import { VALIDATION_MESSAGES } from '@/utils/constants'
import Card from '@/components/Card.vue'
import Button from '@/components/Button.vue'

const router = useRouter()
const { login, isLoading, error } = useAuth()

const email = ref(import.meta.env.DEV ? 'john@example.com' : '')
const password = ref(import.meta.env.DEV ? 'password123' : '')
const validationErrors = ref({})

const authError = computed(() => error.value)

const validateForm = () => {
  validationErrors.value = {}
  
  if (!email.value.trim()) {
    validationErrors.value.email = VALIDATION_MESSAGES.EMAIL_REQUIRED
  } else if (!isValidEmail(email.value)) {
    validationErrors.value.email = VALIDATION_MESSAGES.EMAIL_INVALID
  }
  
  if (!password.value) {
    validationErrors.value.password = VALIDATION_MESSAGES.PASSWORD_REQUIRED
  }
  
  return Object.keys(validationErrors.value).length === 0
}

const handleLogin = async () => {
  if (!validateForm()) {
    return
  }
  
  const result = await login(email.value.toLowerCase().trim(), password.value)
  
  if (result.success) {
    router.push('/')
  }
}
</script>

