export const config = {
  api: {
    baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
    timeout: parseInt(import.meta.env.VITE_API_TIMEOUT || '30000', 10),
  },
  app: {
    name: import.meta.env.VITE_APP_NAME || 'web',
    env: import.meta.env.MODE || 'development',
    isDev: import.meta.env.DEV,
    isProd: import.meta.env.PROD,
  },
  features: {
    enableDevDefaults: import.meta.env.DEV,
    enableLogging: !import.meta.env.PROD,
  },
}

