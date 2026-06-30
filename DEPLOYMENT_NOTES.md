# Sawasdee Fight Club — บันทึกการ Deploy

## Hosting: Vercel

- **ชื่อโปรเจกต์:** sawasdeefightclub
- **Project ID:** `prj_RBxOmlDXuLQjWcC4LBspx0je2oGC`
- **Team ID:** `team_bKcZvIJgmWO5sd3JvKPzMHyG`
- **Custom Domain:** `sawasdeefightclub.com` (redirect → `www.sawasdeefightclub.com`)
- **Vercel URL:** `sawasdeefightclub.vercel.app`

---

## สิ่งที่ทำ (Session นี้)

### ปัญหาที่พบ
ไฟล์ `assets/supabase-loader.js` มี credentials Supabase แบบ placeholder → แคมป์ข้อมูลไม่โหลด

### วิธีแก้
เปลี่ยน `supabase-loader.js` ให้โหลดข้อมูลจาก `assets/camps-data.js` แทน (local file) โดยไม่ใช้ Supabase

```javascript
(function() {
  var script = document.createElement('script');
  script.src = './assets/camps-data.js';
  script.onload = function() {
    window.MUAY_THAI_CAMPS = window.MUAY_THAI_CAMPS || [];
    document.dispatchEvent(new Event('campsLoaded'));
  };
  document.head.appendChild(script);
})();
```

### ไฟล์ที่อัปโหลดใหม่ขึ้น Vercel

| ไฟล์ | ขนาด | SHA1 |
|------|------|------|
| `assets/supabase-loader.js` | 615 bytes | `8e3a02c8...` |
| `assets/i18n.js` | 29,543 bytes | `d61c2d85...` |
| `assets/camps-data.js` | 125,592 bytes | `19d6ad89...` |

### Deployment สุดท้าย
- **Deployment ID:** `dpl_E7UEypA75qn1JF9k3BRrH8wPA9nf`
- **Status:** READY ✅
- **ผล:** 126 ค่าย โหลดสำเร็จ, 10 ภาษา (i18n) โหลดสำเร็จ

---

## วิธี Deploy (ไม่มี CLI)

ใช้ **Vercel REST API** ผ่าน Chrome extension (cookie-based auth บน vercel.com):

1. **อัปโหลดไฟล์:** `POST /api/v2/files?teamId=...` พร้อม header `x-vercel-digest: <SHA1>`
2. **สร้าง Deployment:** `POST /api/v13/deployments?teamId=...&forceNew=1`
   - ระบุ `files[]` ด้วย path + SHA1 ของทุกไฟล์
   - ระบุ `target: "production"`
   - ระบุ `routes` เพื่อ map `/` → `/src/index.html`

### Routes config ที่ใช้
```json
[
  {"src": "^/$", "dest": "/src/index.html"},
  {"src": "^/(?!src/)(.+)$", "dest": "/src/$1"}
]
```
(จำเป็นเพราะ Vercel เก็บไฟล์ไว้ใน `src/` directory)

---

## หมายเหตุ

- ไม่ใช้ Vercel CLI หรือ GitHub integration
- Auth ใช้ session cookie ของ vercel.com (ไม่ต้องใช้ API token)
- Token แบบ `vcp_...` (team-scoped) **ไม่ work** กับ REST API → ได้ 403
- ไฟล์ใหญ่ (>10KB) ต้องใช้ `file_upload` tool อัปโหลดโดยตรง ไม่ใช่ base64 string


<!-- Connected to GitHub auto-deploy on 2026-06-30; added SEO/OG/structured data, GA4 (G-TQGYHBHHT3), robots/sitemap/llms, popup. -->
