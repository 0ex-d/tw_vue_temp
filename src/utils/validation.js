
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validate password strength
 * - At least 8 characters
 * - At least one uppercase letter
 * - At least one lowercase letter
 * - At least one number
 * - At least one special character
 */
export function isStrongPassword(password) {
  if (password.length < 8) return false

  const hasUpperCase = /[A-Z]/.test(password)
  const hasLowerCase = /[a-z]/.test(password)
  const hasNumber = /\d/.test(password)
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password)

  return hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar
}

export function getPasswordStrength(password) {
  if (!password) return { strength: 'none', message: '' }
  if (password.length < 8) return { strength: 'weak', message: 'Password must be at least 8 characters' }

  const hasUpperCase = /[A-Z]/.test(password)
  const hasLowerCase = /[a-z]/.test(password)
  const hasNumber = /\d/.test(password)
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password)

  const requirements = [hasUpperCase, hasLowerCase, hasNumber, hasSpecialChar]
  const metCount = requirements.filter(Boolean).length

  if (metCount === 4) {
    return { strength: 'strong', message: 'Strong password' }
  } else if (metCount >= 2) {
    return { strength: 'medium', message: 'Password should include uppercase, lowercase, number, and special character' }
  } else {
    return { strength: 'weak', message: 'Password is too weak' }
  }
}

export function sanitizeString(str) {
  if (typeof str !== 'string') return ''
  return str.trim().replace(/[<>]/g, '')
}


export function isValidName(name) {
  if (!name || name.trim().length < 2) return false
  if (name.trim().length > 100) return false
  return /^[a-zA-Z\s'-]+$/.test(name.trim())
}

