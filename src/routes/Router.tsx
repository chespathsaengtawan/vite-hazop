
import { createBrowserRouter, Navigate } from 'react-router-dom'
import App from '../App'
import Login from '../pages/Login'
import Logic from '../pages/Logic'
import Admin from '../pages/Admin'
import { isAuthenticated, hasAnyRole } from '../services/auth'

function PrivateRoute({ children }: { children: JSX.Element }) {
  if (!isAuthenticated()) return <Navigate to="/login" replace />
  return children
}

function RoleRoute({ children, roles }: { children: JSX.Element; roles: string[] }) {
  if (!isAuthenticated()) return <Navigate to="/login" replace />
  if (!hasAnyRole(roles)) return <Navigate to="/logic" replace />
  return children
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Navigate to="/logic" replace /> },
      { path: 'login', element: <Login /> },
      { path: 'logic', element: <PrivateRoute><Logic /></PrivateRoute> },
      { path: 'admin', element: <RoleRoute roles={["Admin", "Administrator"]}><Admin /></RoleRoute> },
    ],
  },
])
