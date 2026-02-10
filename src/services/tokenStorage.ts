
const ROLES_KEY = 'auth_roles'
const USER_KEY = 'auth_user'

// ไม่ต้องใช้ tokens ใน localStorage อีกต่อไป (ใช้ HttpOnly Cookies)

export function setRoles(roles: string[]) {
  localStorage.setItem(ROLES_KEY, JSON.stringify(roles))
}

export function setUser(user: any) {
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export function getUser() {
  try { 
    const data = localStorage.getItem(USER_KEY)
    return data ? JSON.parse(data) : null
  } catch { 
    return null 
  }
}

export function getRoles(): string[] {
  try { return JSON.parse(localStorage.getItem(ROLES_KEY) || '[]') } catch { return [] }
}

export function clearTokens() {
  localStorage.removeItem(ROLES_KEY)
  localStorage.removeItem(USER_KEY)
}

// Deprecated - เก็บไว้เพื่อ backward compatibility
export function getAccessToken() { return null }
export function getRefreshToken() { return null }
export function setTokens(access: string, refresh: string) { }
