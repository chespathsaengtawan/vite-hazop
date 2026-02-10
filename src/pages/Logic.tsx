
import { useEffect, useState } from 'react'
import api from '../services/api'
import { getAccessToken } from '../services/tokenStorage'

export default function Logic() {
  const [message, setMessage] = useState('กำลังโหลดข้อมูลหน้า Logic ...')
  const [pingResult, setPingResult] = useState('')

  useEffect(() => {
    const t = setTimeout(() => setMessage('พร้อมใช้งาน'), 300)
    return () => clearTimeout(t)
  }, [])

  const testProtected = async () => {
    try {
      const { data } = await api.get('/Logic/Ping') // เปลี่ยน endpoint ตามจริง
      setPingResult(JSON.stringify(data, null, 2))
    } catch (e: any) {
      setPingResult(e?.response?.data?.message || 'เรียก protected endpoint ไม่สำเร็จ')
    }
  }

  return (
    <div className="container">
      <h2>หน้า Logic</h2>
      <p>{message}</p>
      <div className="card" style={{ marginTop: 12 }}>
        <div><strong>Access Token (ตัดบางส่วน): </strong><code>{(getAccessToken() || '').slice(0, 28)}...</code></div>
        <button style={{ marginTop: 12 }} onClick={testProtected}>ทดสอบ Protected API</button>
        {pingResult && (<pre style={{ background:'#f5f5f5', padding:12, marginTop: 12 }}>{pingResult}</pre>)}
      </div>
    </div>
  )
}
