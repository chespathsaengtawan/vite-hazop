
import { useAuth } from '../hooks/useAuth'

export default function Admin() {
  const { roles } = useAuth()
  return (
    <div className="container">
      <h2>Admin Area</h2>
      <p>ยินดีต้อนรับ ผู้ใช้ที่มีสิทธิ์เฉพาะ (เช่น Admin)</p>
      <div className="card">บทบาทปัจจุบัน: {roles.join(', ') || '-'}</div>
    </div>
  )
}
