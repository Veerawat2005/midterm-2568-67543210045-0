# Library Management System - Layered Architecture

## 📋 Project Information
- **Student Name:** นายวีราวัชร์ สุประดิษฐ์พงศ์
- **Student ID:** 67543210045-0
- **Course:** ENGSE207 Software Architecture

## 🏗️ Architecture Style
Layered Architecture (3-tier)

## 📂 Project Structure
midterm-individual-67543210045-0/
├── src/
│ ├── presentation/ # Layer 1: Presentation
│ │ ├── routes/
│ │ │ └── bookRoutes.js 
│ │ ├── controllers/
│ │ │ └── bookController.js 
│ │ └── middlewares/
│ │ └── errorHandler.js
│ │
│ ├── business/ # Layer 2: Business Logic
│ │ ├── services/
│ │ │ └── bookService.js 
│ │ └── validators/
│ │ └── bookValidator.js 
│ │
│ └── data/ # Layer 3: Data Access
│ ├── repositories/
│ │ └── bookRepository.js 
│ └── database/
│ └── connection.js 
│
├── server.js 
├── package.json
├── library.db 
└── README.md 

### ปัญหาของ Monolithic (เดิม):
- โค้ดรวมทุกชั้นไว้ในไฟล์เดียว ทำให้แก้ไขหรือขยายฟังก์ชันยาก
- ไม่มีการแยก responsibility ของแต่ละชั้น
- ยากต่อการทดสอบ unit testing
- การจัดการ error ไม่เป็นระบบ
- การเชื่อมต่อกับฐานข้อมูลและ business logic ปนกันหมด

### วิธีแก้ไขด้วย Layered Architecture:
- แยกชั้น **Presentation** สำหรับ routes, controllers, และ middleware
- แยกชั้น **Business** สำหรับ service logic และ validation
- แยกชั้น **Data** สำหรับ repository และ database connection
- ทำให้แต่ละชั้นรับผิดชอบงานเฉพาะของตัวเอง ลดความซับซ้อน
- เพิ่มระบบ error handling ที่ชัดเจน

### ประโยชน์ที่ได้รับ:
- ง่ายต่อการบำรุงรักษาและขยายโปรแกรม
- เพิ่มความชัดเจนในการทำงานของแต่ละชั้น
- รองรับการทำ unit testing แต่ละชั้นได้ง่าย
- ลด dependency ระหว่าง module
- ปรับปรุงความเสถียรและความปลอดภัยของระบบ

## 🚀 How to Run

# 1. Clone repository
git clone [your-repo-url]

# 2. Install dependencies
npm install

# 3. Run server
npm start

# 4. Test API
# Open browser: http://localhost:3000