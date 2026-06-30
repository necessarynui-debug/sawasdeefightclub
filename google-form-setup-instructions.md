# วิธีสร้าง Google Form และเชื่อมคำตอบเข้า Google Sheets

ไฟล์ที่ต้องใช้:

- `google-form-create-muaythai-camps.gs`
- `muaythai-camp-google-form-database-template.xlsx`

## ขั้นตอนสร้าง Google Form อัตโนมัติ

1. เปิด https://script.google.com/
2. กด `New project`
3. ลบโค้ดเดิมในไฟล์ `Code.gs`
4. เปิดไฟล์ `google-form-create-muaythai-camps.gs`
5. คัดลอกโค้ดทั้งหมดไปวางใน `Code.gs`
6. แก้บรรทัด `ADMIN_EMAIL` เป็นอีเมลที่ต้องการรับ PDF เช่น `info@yourdomain.com`
7. กด Save
8. เลือกฟังก์ชัน `createMuayThaiCampGoogleForm`
9. กด Run
10. กดยอมรับ Permission ของ Google
11. เปิด `Executions` หรือ `Logs` เพื่อดูลิงก์:
   - Google Form edit URL
   - Google Form public URL
   - Response Sheet URL
   - PDF Folder URL

## วิธีใช้งานหลังสร้างฟอร์ม

1. ส่ง `Google Form public URL` ให้แต่ละค่ายมวยกรอก
2. เมื่อค่ายมวยกดส่ง ระบบจะทำงานอัตโนมัติ:
   - บันทึกคำตอบเข้า Google Sheets
   - สร้างไฟล์ PDF จากคำตอบ
   - เก็บ PDF ไว้ใน Google Drive folder
   - ส่งอีเมลพร้อมแนบ PDF ไปที่ `ADMIN_EMAIL`
3. ทีมงานตรวจคำตอบและรูปภาพก่อนเผยแพร่
4. เพิ่มคอลัมน์ `publish_status` ใน Google Sheets เพื่อแยกสถานะ:
   - Draft
   - Review
   - Published
   - Hidden
5. เฉพาะแถวที่เป็น `Published` ค่อยนำไปใช้กับเว็บไซต์

## ข้อแนะนำ

- ถ้าไม่ใช้ Google Workspace อาจเปิด File Upload ใน Google Form ไม่สะดวก ให้ใช้คำถามแบบลิงก์ Google Drive แทน
- ให้แต่ละค่ายสร้าง Google Drive folder แล้วส่งลิงก์รูป 20-50 รูป
- ควรตรวจ Google Maps URL, เบอร์โทร, ราคา และรูปภาพ ก่อนนำขึ้นเว็บ
- Google Review API สามารถต่อเพิ่มภายหลังโดยใช้ `google_business_url`, `google_rating`, และ `google_review_count`
- ถ้าไม่แก้ `ADMIN_EMAIL` ระบบจะพยายามใช้อีเมลของบัญชี Google ที่รัน Script แทน
- ถ้าต้องการส่งสำเนา PDF ให้ค่ายมวยด้วย สามารถเพิ่ม logic ใน `onCampFormSubmit(e)` ภายหลังได้

## ถ้าใช้ฟอร์ม HTML บนเว็บไซต์

ใช้ส่วนนี้เมื่อปุ่ม `Register your camp` เปิดไฟล์ `muaythai-camp-registration-form.html`

1. เปิด https://script.google.com/
2. สร้างโปรเจกต์ใหม่
3. วางโค้ดจาก `google-form-create-muaythai-camps.gs`
4. แก้ `ADMIN_EMAIL` เป็นอีเมลที่ต้องการรับ PDF
5. กด Run ฟังก์ชัน `setupWebsiteRegistrationBackend`
6. ยอมรับ Permission ของ Google
7. ดู Logs เพื่อเก็บลิงก์:
   - Website Response Sheet URL
   - Website PDF Folder URL
8. กด `Deploy` > `New deployment`
9. เลือกชนิดเป็น `Web app`
10. ตั้งค่า:
   - Execute as: `Me`
   - Who has access: `Anyone`
11. กด Deploy แล้วคัดลอก Web App URL ที่ลงท้ายด้วย `/exec`
12. เปิด `muaythai-camp-registration-form.html`
13. นำ URL ไปแทนบรรทัดนี้:

```js
const GOOGLE_SCRIPT_WEB_APP_URL = 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';
```

หลังจากนี้ เมื่อผู้ใช้กดส่งฟอร์ม ระบบจะ:

- บันทึกข้อมูลเข้า Google Sheets
- สร้าง PDF
- เก็บ PDF ใน Google Drive
- ส่งอีเมลแนบ PDF ไปที่ `ADMIN_EMAIL`
