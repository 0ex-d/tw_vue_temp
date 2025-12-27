
const isDev = import.meta.env.DEV
const enableLogging = import.meta.env.VITE_ENABLE_LOGGING !== 'false'

class Logger {
  log(...args) {
    if (enableLogging) {
      console.log(...args)
    }
  }

  info(...args) {
    if (enableLogging) {
      console.info(...args)
    }
  }

  warn(...args) {
    if (enableLogging || isDev) {
      console.warn(...args)
    }
  }

  error(...args) {
    // Always log errors
    console.error(...args)

    // In production, you might want to send to error tracking service
    if (import.meta.env.PROD) {
      // Example: Send to Sentry, LogRocket, etc.
      // errorTrackingService.captureException(...args)
    }
  }

  debug(...args) {
    if (isDev && enableLogging) {
      console.debug(...args)
    }
  }
}

export const logger = new Logger()

