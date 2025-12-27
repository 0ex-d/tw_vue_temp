<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100">
    <div class="container mx-auto px-4 py-16">
      <div class="max-w-4xl mx-auto">
        <Card>
          <h1 class="text-4xl font-bold text-gray-900 mb-6">About</h1>
          <div class="space-y-4 text-gray-700">
            <p class="text-lg">
              This is an example page component. You can create multiple pages
              and use Vue Router to navigate between them.
            </p>
            <div class="p-4 bg-gray-50 rounded-lg">
              <h2 class="font-semibold text-gray-800 mb-2">Project Structure</h2>
              <ul class="list-disc list-inside space-y-1 text-gray-600">
                <li><code class="bg-gray-200 px-1 rounded">components/</code> - Reusable Vue components</li>
                <li><code class="bg-gray-200 px-1 rounded">pages/</code> - Page-level components</li>
                <li><code class="bg-gray-200 px-1 rounded">api/</code> - API utilities and services</li>
                <li><code class="bg-gray-200 px-1 rounded">router/</code> - Vue Router configuration</li>
              </ul>
            </div>
            <div class="pt-4">
              <Button variant="primary" @click="$router.push('/')">
                Go Home
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  </div>
</template>

<script setup>
import Card from '@/components/Card.vue'
import Button from '@/components/Button.vue'
</script>

