
import { API_TIMEOUT, MAX_RETRIES, RETRY_DELAY } from '@/utils/constants'
import { config } from '@/config/env'
import { logger } from '@/utils/logger'

const API_BASE_URL = config.api.baseUrl
const isProduction = config.app.isProd

const defaultOptions = {
  headers: {
    'Content-Type': 'application/json',
  },
}

function createTimeoutPromise(timeout) {
  return new Promise((_, reject) => {
    setTimeout(() => reject(new Error('Request timeout')), timeout)
  })
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}


async function handleResponse(response) {
  if (!response.ok) {
    let errorMessage = response.statusText || 'An error occurred'

    try {
      const errorData = await response.json()
      errorMessage = errorData.message || errorData.error || errorMessage
    } catch {
      // If response is not JSON, use status text
    }

    const error = new Error(errorMessage)
    error.status = response.status
    error.statusText = response.statusText
    throw error
  }

  // Handle empty responses
  const contentType = response.headers.get('content-type')
  if (contentType && contentType.includes('application/json')) {
    const text = await response.text()
    return text ? JSON.parse(text) : null
  }

  return response.text()
}

async function makeRequest(url, options, retries = MAX_RETRIES) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT)

  try {
    const response = await Promise.race([
      fetch(url, { ...options, signal: controller.signal }),
      createTimeoutPromise(API_TIMEOUT)
    ])

    clearTimeout(timeoutId)
    return response
  } catch (error) {
    clearTimeout(timeoutId)

    // Retry on network errors or timeouts
    if (retries > 0 && (error.name === 'AbortError' || error.message === 'Request timeout')) {
      if (!isProduction) {
        console.warn(`Request failed, retrying... (${MAX_RETRIES - retries + 1}/${MAX_RETRIES})`)
      }
      await delay(RETRY_DELAY)
      return makeRequest(url, options, retries - 1)
    }

    throw error
  }
}

export const apiClient = {
  async get(endpoint, options = {}) {
    const response = await makeRequest(
      `${API_BASE_URL}${endpoint}`,
      {
        ...defaultOptions,
        ...options,
        method: 'GET',
      }
    )
    return handleResponse(response)
  },

  async post(endpoint, data, options = {}) {
    const response = await makeRequest(
      `${API_BASE_URL}${endpoint}`,
      {
        ...defaultOptions,
        ...options,
        method: 'POST',
        body: JSON.stringify(data),
      }
    )
    return handleResponse(response)
  },

  async put(endpoint, data, options = {}) {
    const response = await makeRequest(
      `${API_BASE_URL}${endpoint}`,
      {
        ...defaultOptions,
        ...options,
        method: 'PUT',
        body: JSON.stringify(data),
      }
    )
    return handleResponse(response)
  },

  async patch(endpoint, data, options = {}) {
    const response = await makeRequest(
      `${API_BASE_URL}${endpoint}`,
      {
        ...defaultOptions,
        ...options,
        method: 'PATCH',
        body: JSON.stringify(data),
      }
    )
    return handleResponse(response)
  },

  async delete(endpoint, options = {}) {
    const response = await makeRequest(
      `${API_BASE_URL}${endpoint}`,
      {
        ...defaultOptions,
        ...options,
        method: 'DELETE',
      }
    )
    return handleResponse(response)
  },
}

export function setAuthToken(token) {
  defaultOptions.headers['Authorization'] = `Bearer ${token}`
}

export function removeAuthToken() {
  delete defaultOptions.headers['Authorization']
}

