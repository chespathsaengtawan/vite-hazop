
import api from './api'
import { jwtDecode } from 'jwt-decode'
import { setRoles, getRoles, clearTokens, setUser, getUser } from './tokenStorage'

export interface LoginRequest { email: string; password: string }

export interface User {
  id: string
  username: string
  email: string
  roleName: string
  organizationId: string
}

export interface LoginResponse {
  success: boolean
  message: string
  user: User
}

type JwtPayload = { exp?: number; role?: string | string[]; roles?: string[] }

function extractRolesFromToken(token: string): string[] {
  try {
    const decoded = jwtDecode<JwtPayload>(token)
    const roles = decoded.roles || decoded.role
    if (!roles) return []
    return Array.isArray(roles) ? roles : [roles]
  } catch {
    return []
  }
}

export async function login(req: LoginRequest): Promise<LoginResponse> {
  const { data } = await api.post<LoginResponse>('/Auth/Login', req)
  console.log(data)
  if (!data || !data.success) {
    throw new Error(data?.message || 'Login failed')
  }
  // Tokens อยู่ใน HttpOnly Cookies แล้ว (browser จัดการอัตโนมัติ)
  // เก็บเฉพาะ user data และ role ใน localStorage
  setUser(data.user)
  if (data.user?.roleName) {
    setRoles([data.user.roleName])
  }
  return data
}

export async function logout() {
  try {
    await api.post('/Auth/Revoke-Token')
  } catch (err) {
    console.error('Logout API error:', err)
  } finally {
    clearTokens()
  }
}

export function isAuthenticated() { return getUser() !== null }

export function getAuthUser() { return getUser() }

export function getUserRoles() { return getRoles() }

export function hasAnyRole(allowed: string[]) {
  const r = getRoles()
  return allowed.length === 0 || r.some((x) => allowed.includes(x))
}
