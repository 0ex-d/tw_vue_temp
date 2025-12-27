
import { apiClient } from '../client'

export const exampleService = {
  async getAll() {
    try {
      return await apiClient.get('/examples')
    } catch (error) {
      console.error('Error fetching examples:', error)
      throw error
    }
  },

  async getById(id) {
    try {
      return await apiClient.get(`/examples/${id}`)
    } catch (error) {
      console.error(`Error fetching example ${id}:`, error)
      throw error
    }
  },

  async create(data) {
    try {
      return await apiClient.post('/examples', data)
    } catch (error) {
      console.error('Error creating example:', error)
      throw error
    }
  },

  async update(id, data) {
    try {
      return await apiClient.put(`/examples/${id}`, data)
    } catch (error) {
      console.error(`Error updating example ${id}:`, error)
      throw error
    }
  },

  async delete(id) {
    try {
      return await apiClient.delete(`/examples/${id}`)
    } catch (error) {
      console.error(`Error deleting example ${id}:`, error)
      throw error
    }
  },
}

