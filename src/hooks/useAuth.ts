
import { useEffect, useState } from 'react'
import { isAuthenticated, logout, getUserRoles } from '../services/auth'

export function useAuth() {
  const [authed, setAuthed] = useState<boolean>(isAuthenticated())
  const [roles, setRoles] = useState<string[]>(getUserRoles())

  useEffect(() => {
    // sync state on mount (ในโปรเจคจริงอาจใช้ context หรือ event)
    setAuthed(isAuthenticated())
    setRoles(getUserRoles())
  }, [])

  return {
    authed,
    roles,
    refresh: () => { setAuthed(isAuthenticated()); setRoles(getUserRoles()) },
    logout: async () => { 
      await logout()
      setAuthed(false)
      setRoles([]) 
    },
  }
}
