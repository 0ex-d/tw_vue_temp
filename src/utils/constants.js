
export const API_TIMEOUT = 30 * 1000
export const MAX_RETRIES = 3
export const RETRY_DELAY = 1 * 1000

export const PASSWORD_MIN_LENGTH = 8
export const PASSWORD_REQUIREMENTS = {
  minLength: 8,
  requireUppercase: true,
  requireLowercase: true,
  requireNumber: true,
  requireSpecialChar: true,
}

export const VALIDATION_MESSAGES = {
  EMAIL_REQUIRED: 'Email is required',
  EMAIL_INVALID: 'Please enter a valid email address',
  PASSWORD_REQUIRED: 'Password is required',
  PASSWORD_TOO_SHORT: `Password must be at least ${PASSWORD_MIN_LENGTH} characters`,
  PASSWORD_WEAK: 'Password is too weak. Include uppercase, lowercase, number, and special character',
  NAME_REQUIRED: 'Name is required',
  NAME_INVALID: 'Name must be 2-100 characters and contain only letters, spaces, hyphens, and apostrophes',
  PASSWORDS_MISMATCH: 'Passwords do not match',
}

