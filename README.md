
# HAZOP Logic (Vite + React + TS)

โปรเจคตัวอย่างพร้อมระบบ Login + Refresh Token + Role-based Route Guard

## 1) ตั้งค่าเบื้องต้น

1. แตกไฟล์ zip
2. เข้าโฟลเดอร์โปรเจค แล้วติดตั้งแพ็กเกจ:

   ```bash
   npm i
   ```

3. ตั้งค่าไฟล์ `.env` (ค่าเริ่มต้นถูกเซ็ตไว้แล้ว):

   ```env
   VITE_API_BASE=https://hazop-h4bhh5fecscudgav.southeastasia-01.azurewebsites.net
   ```

4. รันโหมดพัฒนา

   ```bash
   npm run dev
   ```

   จากนั้นเปิดเบราว์เซอร์ที่ `http://localhost:5173`

## 2) โครงสร้างสำคัญ

- `src/services/auth.ts` — ฟังก์ชัน `login`, `logout`, และตัวช่วยดึง roles
- `src/services/api.ts` — Axios instance + interceptors (แนบ access token และ refresh อัตโนมัติเมื่อ 401)
- `src/services/tokenStorage.ts` — จัดเก็บ access/refresh/roles ลง localStorage
- `src/routes/Router.tsx` — PrivateRoute และ RoleRoute (ตัวอย่างหน้า `/admin` ต้องการ role Admin)

## 3) สัญญา API ที่คาดหวัง

- Login: `POST /Auth/Login`

  **Request**
  ```json
  { "email": "user@example.com", "password": "***" }
  ```
  **Response (คาดหวัง)**
  ```json
  { "accessToken": "<JWT>", "refreshToken": "<REFRESH>", "expiresIn": 3600, "roles": ["User", "Admin"] }
  ```

  > ถ้า backend ไม่ส่ง `roles` มากับ response ระบบจะพยายามอ่านจาก claim `role` หรือ `roles` ใน JWT แทน

- Refresh: `POST /Auth/Refresh`

  **Request**
  ```json
  { "refreshToken": "<REFRESH>" }
  ```
  **Response (คาดหวัง)**
  ```json
  { "accessToken": "<NEW_JWT>", "refreshToken": "<OPTIONAL_NEW_REFRESH>" }
  ```

  > ปรับชื่อ path และรูปแบบ payload ให้ตรงกับระบบจริงได้ที่ `src/services/api.ts`

## 4) การตั้งค่า Proxy (Dev)

- ใน dev โค้ดจะเรียก endpoint เป็น `/api/...` และ Vite จะ proxy ไปยัง `VITE_API_BASE` ตามไฟล์ `.env`
- โปรดตั้งค่า CORS ฝั่ง backend (production) ให้อนุญาต origin ของ frontend ด้วย

## 5) การกำหนดสิทธิ์ตามบทบาท (Role-based)

- ในไฟล์ `src/routes/Router.tsx` มี `RoleRoute` ที่ตรวจสอบ `hasAnyRole(["Admin"])`
- เปลี่ยนรายชื่อบทบาทที่ต้องการได้ตามจริง

## 6) ความปลอดภัย

- ตัวอย่างนี้เก็บ token ใน `localStorage` เพื่อความง่ายในการเดโม
- สำหรับ production แนะนำใช้ **HttpOnly Secure Cookie** และ CSRF protection จะปลอดภัยกว่า

## 7) ปรับแต่ง

- ปรับชื่อฟิลด์ `email/password` เป็น `username/password` หรืออื่น ๆ ใน `src/pages/Login.tsx` และ `src/services/auth.ts`
- เปลี่ยน claim ชื่ออื่น ๆ ใน `extractRolesFromToken()` ถ้า backend ใช้คีย์ต่างออกไป

