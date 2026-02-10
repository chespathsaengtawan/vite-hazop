
import axios, { AxiosError, AxiosRequestConfig } from 'axios'
import { getAccessToken, getRefreshToken, setTokens, clearTokens } from './tokenStorage'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
})

// ไม่ต้องแนบ token เพราะใช้ HttpOnly Cookies (browser จะส่งอัตโนมัติ)
api.interceptors.request.use((config) => {
  return config
})

// ---- Refresh Token Logic ----
let refreshing = false
let queue: { resolve: (v?: unknown) => void; reject: (e: any) => void; config: AxiosRequestConfig }[] = []

const processQueue = (error: any, token: string | null = null) => {
  queue.forEach((p) => {
    if (error) p.reject(error)
    else {
      if (token) {
        p.config.headers = p.config.headers || {}
        p.config.headers.Authorization = `Bearer ${token}`
      }
      // @ts-ignore axios request
      p.resolve(api.request(p.config))
    }
  })
  queue = []
}

async function refreshAccessToken() {
  // เรียก refresh endpoint (cookies จะถูกส่งอัตโนมัติ)
  const { data } = await axios.post(
    `${import.meta.env.VITE_API_BASE}/Auth/Refresh-Token`,
    {},
    { 
      headers: { 'Content-Type': 'application/json' },
      withCredentials: true
    }
  )
  // Server จะ set cookies ใหม่อัตโนมัติ
  if (!data?.success) throw new Error('REFRESH_FAILED')
  return true
}

api.interceptors.response.use(
  (resp) => resp,
  async (error: AxiosError) => {
    const original = error.config as AxiosRequestConfig & { _retry?: boolean }
    if (error.response?.status === 401 && !original._retry) {
      if (refreshing) {
        return new Promise((resolve, reject) => {
          queue.push({ resolve, reject, config: original })
        })
      }
      original._retry = true
      refreshing = true
      try {
        await refreshAccessToken()
        processQueue(null, null)
        return api.request(original)
      } catch (err) {
        processQueue(err, null)
        clearTokens()
        if (typeof window !== 'undefined') window.location.href = '/login'
        return Promise.reject(err)
      } finally {
        refreshing = false
      }
    }
    return Promise.reject(error)
  }
)

export default api
