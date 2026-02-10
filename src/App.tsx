
import { Outlet, Link, useNavigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'

export default function App() {
  const { authed, roles, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="container">
      <header>
        <h3 style={{ marginRight: 'auto' }}>HAZOP Logic</h3>
        <Link to="/logic">Logic</Link>
        <Link to="/admin">Admin</Link>
        {!authed ? (
          <Link to="/login">Login</Link>
        ) : (
          <>
            <span style={{ color: '#666' }}>Roles: {roles.join(', ') || '-'}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        )}
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
