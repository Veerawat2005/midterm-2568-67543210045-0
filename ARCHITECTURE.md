Library Management System - Architecture
C1: Context

ระบบ Library Management System เป็นระบบจัดการหนังสือในห้องสมุด สำหรับใช้ในการ:
บันทึกข้อมูลหนังสือ (Title, Author, ISBN)
ตรวจสอบสถานะหนังสือ (Available / Borrowed)
ยืม / คืนหนังสือ
ลบหนังสือที่ไม่ได้ถูกยืม

ผู้ใช้หลัก:
Librarian: เพิ่ม, แก้ไข, ลบหนังสือ
Member: ยืมและคืนหนังสือ
ระบบเชื่อมต่อกับฐานข้อมูล SQLite เพื่อเก็บข้อมูลหนังสือทั้งหมด

C2: Container Diagram
┌─────────────────────────────────────┐
│     Presentation Layer              │
│  ┌──────────────────────────────┐   │
│  │ Routes → Controllers         │   │
│  │ (HTTP Handling)              │   │
│  └──────────────────────────────┘   │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│     Business Logic Layer            │
│  ┌──────────────────────────────┐   │
│  │ Services → Validators        │   │
│  │ (Business Rules)             │   │
│  └──────────────────────────────┘   │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│     Data Access Layer               │
│  ┌──────────────────────────────┐   │
│  │ Repositories → Database      │   │
│  │ (SQL Queries)                │   │
│  └──────────────────────────────┘   │
└──────────────┬──────────────────────┘
               │
               ▼
          ┌──────────┐
          │  SQLite  │
          └──────────┘

3.Responsibilities ของแต่ละ Layer
3.1 Presentation Layer
   3.1.1 รับ HTTP Request จากผู้ใช้
   3.1.2 ประมวลผลข้อมูลเบื้องต้น (เช่น query params)
   3.1.3 เรียก Business Logic Layer เพื่อประมวลผล
   3.1.4 ส่ง HTTP Response กลับไปยังผู้ใช้
ประกอบด้วย:
   3.1.5 Routes: กำหนด URL endpoints
   3.1.6 Controllers: จัดการ request/response
   3.1.7 Middlewares: เช่น error handling, logging

3.2 Business Logic Layer
   3.2.1 ควบคุมและตรวจสอบ กฎธุรกิจ (Business Rules)
   3.2.2 Validate ข้อมูลหนังสือ เช่น ISBN, ID
   3.2.3 ประมวลผลสถานะหนังสือ (Available / Borrowed)
   3.2.4 เรียก Data Access Layer เพื่อเข้าถึงฐานข้อมูล
ประกอบด้วย:
   3.2.5 Services: Logic หลักของระบบ
   3.2.6 Validators: ตรวจสอบความถูกต้องของข้อมูล

3.3 Data Access Layer
   3.3.1 จัดการการเข้าถึงฐานข้อมูล
   3.3.2 ประกอบด้วย SQL queries และ CRUD operations
   3.3.3 ให้ Business Logic Layer ใช้งานเป็น abstraction
ประกอบด้วย:
   3.3.4 Repositories: ฟังก์ชัน CRUD
   3.3.5 Database Connection: ตั้งค่า SQLite connection

4.Database (SQLite)
   4.1 จัดเก็บข้อมูลถาวรของหนังสือ
   4.2 ประกอบด้วยตาราง books (id, title, author, isbn, status, created_at)

4.Data Flow (Request → Response)
1.User Request
   ผู้ใช้ส่ง HTTP request เช่น GET /api/books หรือ PATCH /api/books/:id/borrow

2.Presentation Layer
   2.1 Route ที่กำหนดจับ request
   2.2 Controller เรียก Service ที่ตรงกับ action

3.Business Logic Layer
   3.1 Service ตรวจสอบ validation และกฎธุรกิจ
   3.2 เรียก Repository สำหรับ CRUD operation

4.Data Access Layer
   4.1 Repository query SQLite database
   4.2 ส่งผลลัพธ์กลับไปยัง Service

5.Presentation Layer
   5.1 Controller ประมวลผลผลลัพธ์
   5.2 ส่ง HTTP response กลับผู้ใช้

6.User Response
   ผู้ใช้ได้รับ JSON response พร้อมข้อมูลหนังสือและสถานะ