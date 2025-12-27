<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 flex items-center justify-center px-4 py-12">
    <Card class="w-full max-w-md">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
        <p class="text-gray-600">Sign up to get started</p>
      </div>

      <form @submit.prevent="handleRegister" class="space-y-6">
        <!-- Error Message -->
        <div v-if="authError" class="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p class="text-sm text-red-600">{{ authError }}</p>
        </div>

        <!-- Name -->
        <div>
          <label for="name" class="block text-sm font-medium text-gray-700 mb-2">
            Full Name
          </label>
          <input
            id="name"
            v-model="name"
            type="text"
            required
            class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            :class="validationErrors.name ? 'border-red-300' : 'border-gray-300'"
            placeholder="John Doe"
          />
          <p v-if="validationErrors.name" class="mt-1 text-xs text-red-600">
            {{ validationErrors.name }}
          </p>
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
            minlength="8"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            :class="{
              'border-red-300': password && passwordStrength.strength === 'weak',
              'border-yellow-300': password && passwordStrength.strength === 'medium',
              'border-green-300': password && passwordStrength.strength === 'strong'
            }"
            placeholder="••••••••"
            @input="updatePasswordStrength"
          />
          <div v-if="password" class="mt-1">
            <p class="text-xs" :class="{
              'text-red-600': passwordStrength.strength === 'weak',
              'text-yellow-600': passwordStrength.strength === 'medium',
              'text-green-600': passwordStrength.strength === 'strong'
            }">
              {{ passwordStrength.message }}
            </p>
            <div class="mt-1 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div 
                class="h-full transition-all"
                :class="{
                  'bg-red-500 w-1/3': passwordStrength.strength === 'weak',
                  'bg-yellow-500 w-2/3': passwordStrength.strength === 'medium',
                  'bg-green-500 w-full': passwordStrength.strength === 'strong'
                }"
              ></div>
            </div>
          </div>
          <p v-else class="mt-1 text-xs text-gray-500">
            Must be at least 8 characters with uppercase, lowercase, number, and special character
          </p>
        </div>

        <!-- Confirm Password -->
        <div>
          <label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-2">
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            v-model="confirmPassword"
            type="password"
            required
            class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            :class="validationErrors.confirmPassword ? 'border-red-300' : 'border-gray-300'"
            placeholder="••••••••"
          />
          <p v-if="validationErrors.confirmPassword || passwordMismatch" class="mt-1 text-xs text-red-600">
            {{ validationErrors.confirmPassword || VALIDATION_MESSAGES.PASSWORDS_MISMATCH }}
          </p>
        </div>

        <!-- Submit Button -->
        <Button
          type="submit"
          variant="primary"
          size="lg"
          :loading="isLoading"
          :disabled="isLoading || !isFormValid"
          class="w-full"
        >
          <span v-if="!isLoading">Sign Up</span>
          <span v-else>Creating account...</span>
        </Button>
      </form>

      <!-- Login Link -->
      <div class="mt-6 text-center">
        <p class="text-sm text-gray-600">
          Already have an account?
          <router-link
            to="/login"
            class="text-indigo-600 hover:text-indigo-700 font-medium"
          >
            Sign in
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
import { isValidEmail, isValidName, isStrongPassword, getPasswordStrength, sanitizeString } from '@/utils/validation'
import { VALIDATION_MESSAGES } from '@/utils/constants'
import Card from '@/components/Card.vue'
import Button from '@/components/Button.vue'

const router = useRouter()
const { register, isLoading, error } = useAuth()

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const validationErrors = ref({})

const passwordStrength = ref({ strength: 'none', message: '' })

const updatePasswordStrength = () => {
  passwordStrength.value = getPasswordStrength(password.value)
}

const passwordMismatch = computed(() => {
  return confirmPassword.value && password.value !== confirmPassword.value
})

const isFormValid = computed(() => {
  return isValidName(name.value) &&
         isValidEmail(email.value) &&
         isStrongPassword(password.value) &&
         !passwordMismatch.value
})

const authError = computed(() => error.value)

const validateForm = () => {
  validationErrors.value = {}
  
  if (!name.value.trim()) {
    validationErrors.value.name = VALIDATION_MESSAGES.NAME_REQUIRED
  } else if (!isValidName(name.value)) {
    validationErrors.value.name = VALIDATION_MESSAGES.NAME_INVALID
  }
  
  if (!email.value.trim()) {
    validationErrors.value.email = VALIDATION_MESSAGES.EMAIL_REQUIRED
  } else if (!isValidEmail(email.value)) {
    validationErrors.value.email = VALIDATION_MESSAGES.EMAIL_INVALID
  }
  
  if (!password.value) {
    validationErrors.value.password = VALIDATION_MESSAGES.PASSWORD_REQUIRED
  } else if (!isStrongPassword(password.value)) {
    validationErrors.value.password = VALIDATION_MESSAGES.PASSWORD_WEAK
  }
  
  if (passwordMismatch.value) {
    validationErrors.value.confirmPassword = VALIDATION_MESSAGES.PASSWORDS_MISMATCH
  }
  
  return Object.keys(validationErrors.value).length === 0
}

const handleRegister = async () => {
  if (!validateForm()) {
    return
  }

  const result = await register({
    name: sanitizeString(name.value),
    email: email.value.toLowerCase().trim(),
    password: password.value,
  })
  
  if (result.success) {
    router.push('/')
  }
}
</script>

