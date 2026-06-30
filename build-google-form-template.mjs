import fs from "node:fs/promises";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const outputDir = "outputs/muaythai-camps";
const outputPath = `${outputDir}/muaythai-camp-google-form-database-template.xlsx`;

const workbook = Workbook.create();

const sectionColors = {
  "Basic Camp Profile": "#111827",
  "Location & Map": "#1D4ED8",
  "Contact & Social": "#0F766E",
  "Training Programs": "#B91C1C",
  "Pricing": "#D97706",
  "Accommodation & Facilities": "#7C3AED",
  "Transport & Airport Pickup": "#0369A1",
  "Visa & Long Stay": "#4D7C0F",
  "Media Assets": "#BE123C",
  "Reviews & Trust": "#4338CA",
  "Booking & Payment": "#0E7490",
  "Promotions & SEO": "#A16207",
  "Admin Verification": "#475569",
};

const formQuestions = [
  ["Basic Camp Profile", "camp_name_th", "ชื่อค่ายภาษาไทย", "Short answer", "Yes", "", "Official Thai camp name"],
  ["Basic Camp Profile", "camp_name_en", "ชื่อค่ายภาษาอังกฤษ", "Short answer", "Yes", "", "Official English camp name"],
  ["Basic Camp Profile", "region", "ภูมิภาค", "Dropdown", "Yes", "North | Northeast | Central | East | South", "Used for map/filter"],
  ["Basic Camp Profile", "camp_short_description", "คำอธิบายค่ายแบบสั้น", "Paragraph", "Yes", "", "1-2 sentences for card"],
  ["Basic Camp Profile", "camp_full_description", "คำอธิบายค่ายแบบเต็ม", "Paragraph", "No", "", "Detail page copy"],
  ["Location & Map", "province", "จังหวัด", "Short answer", "Yes", "", ""],
  ["Location & Map", "district", "อำเภอ/เขต", "Short answer", "Yes", "", ""],
  ["Location & Map", "subdistrict", "ตำบล/แขวง", "Short answer", "No", "", ""],
  ["Location & Map", "postcode", "รหัสไปรษณีย์", "Short answer", "No", "", "Store as text"],
  ["Location & Map", "full_address", "ที่อยู่เต็ม", "Paragraph", "Yes", "", ""],
  ["Location & Map", "google_maps_url", "Google Maps URL", "Short answer", "Yes", "", "Paste share link"],
  ["Location & Map", "latitude", "Latitude", "Short answer", "No", "", "For map pin"],
  ["Location & Map", "longitude", "Longitude", "Short answer", "No", "", "For map pin"],
  ["Contact & Social", "phone", "เบอร์โทรศัพท์", "Short answer", "Yes", "", ""],
  ["Contact & Social", "mobile", "เบอร์มือถือ", "Short answer", "No", "", ""],
  ["Contact & Social", "whatsapp", "WhatsApp", "Short answer", "No", "", ""],
  ["Contact & Social", "line_id", "Line ID", "Short answer", "No", "", ""],
  ["Contact & Social", "email", "Email", "Short answer", "Yes", "", ""],
  ["Contact & Social", "website", "Website", "Short answer", "No", "", ""],
  ["Contact & Social", "facebook", "Facebook", "Short answer", "No", "", ""],
  ["Contact & Social", "instagram", "Instagram", "Short answer", "No", "", ""],
  ["Contact & Social", "tiktok", "TikTok", "Short answer", "No", "", ""],
  ["Contact & Social", "youtube", "YouTube", "Short answer", "No", "", ""],
  ["Training Programs", "accepts_foreigners", "รับชาวต่างชาติหรือไม่", "Multiple choice", "Yes", "Yes | No", ""],
  ["Training Programs", "accepts_thai", "รับคนไทยหรือไม่", "Multiple choice", "No", "Yes | No", ""],
  ["Training Programs", "training_levels", "ระดับที่เปิดสอน", "Checkboxes", "Yes", "Beginner | Intermediate | Professional Fighter | Fight Team", ""],
  ["Training Programs", "class_types", "ประเภทคลาส", "Checkboxes", "Yes", "Private Class | Group Class | Women Only | Kids Class | Fitness / Weight Loss | Retreat", ""],
  ["Training Programs", "training_focus", "จุดเน้นการฝึก", "Checkboxes", "Yes", "Muay Thai | Boxing | MMA | BJJ | Yoga | Fitness | Weight Loss", ""],
  ["Training Programs", "trainer_count", "จำนวนครูฝึก", "Short answer", "No", "", "Number"],
  ["Training Programs", "head_trainers", "รายชื่อครูฝึกหลัก", "Paragraph", "No", "", ""],
  ["Training Programs", "champion_trainers", "มี Champion Trainer หรือไม่", "Multiple choice", "No", "Yes | No", ""],
  ["Training Programs", "famous_fighters", "มีนักมวยดังหรือไม่", "Paragraph", "No", "", "Names and achievements"],
  ["Training Programs", "class_schedule", "ตารางคลาส", "Paragraph", "Yes", "", "Daily/weekly schedule"],
  ["Pricing", "private_class_price", "ราคา Private Class", "Short answer", "No", "", "THB"],
  ["Pricing", "group_class_price", "ราคา Group Class", "Short answer", "No", "", "THB"],
  ["Pricing", "one_day_price", "ราคา 1 วัน", "Short answer", "Yes", "", "THB"],
  ["Pricing", "one_week_price", "ราคา 1 สัปดาห์", "Short answer", "Yes", "", "THB"],
  ["Pricing", "one_month_price", "ราคา 1 เดือน", "Short answer", "Yes", "", "THB"],
  ["Pricing", "long_stay_price", "ราคา Long Stay", "Short answer", "No", "", "THB or details"],
  ["Pricing", "equipment_rental_price", "ค่าเช่าอุปกรณ์", "Short answer", "No", "", "THB"],
  ["Accommodation & Facilities", "has_accommodation", "มีที่พักในค่ายหรือไม่", "Multiple choice", "Yes", "Yes | No", ""],
  ["Accommodation & Facilities", "accommodation_types", "ประเภทที่พัก", "Checkboxes", "No", "Shared Room | Private Room | Hotel Partner | Nearby Guesthouse", ""],
  ["Accommodation & Facilities", "accommodation_price", "ราคาที่พัก", "Paragraph", "No", "", "Per night/week/month"],
  ["Accommodation & Facilities", "room_availability_process", "วิธีตรวจสอบห้องว่าง", "Paragraph", "No", "", ""],
  ["Accommodation & Facilities", "has_restaurant", "มีร้านอาหารหรือไม่", "Multiple choice", "No", "Yes | No", ""],
  ["Accommodation & Facilities", "facilities", "สิ่งอำนวยความสะดวก", "Checkboxes", "No", "Wi-Fi | Fitness | Pool | Sauna | Laundry | Equipment shop | Beach nearby", ""],
  ["Transport & Airport Pickup", "has_airport_transfer", "มีรถรับส่งสนามบินหรือไม่", "Multiple choice", "Yes", "Yes | No", ""],
  ["Transport & Airport Pickup", "nearest_airport", "สนามบินที่ใกล้ที่สุด", "Short answer", "No", "", ""],
  ["Transport & Airport Pickup", "one_way_transfer_price", "ราคารับส่งขาเดียว", "Short answer", "No", "", "THB"],
  ["Transport & Airport Pickup", "round_trip_transfer_price", "ราคารับส่งไป-กลับ", "Short answer", "No", "", "THB"],
  ["Transport & Airport Pickup", "pickup_booking_notice", "ต้องจองรถล่วงหน้ากี่วัน", "Short answer", "No", "", ""],
  ["Visa & Long Stay", "has_muay_thai_visa", "มีบริการ Muay Thai Visa หรือไม่", "Multiple choice", "No", "Yes | No", ""],
  ["Visa & Long Stay", "visa_details", "รายละเอียดวีซ่า/เอกสาร", "Paragraph", "No", "", ""],
  ["Visa & Long Stay", "long_stay_minimum", "ระยะพักขั้นต่ำสำหรับ Long Stay", "Short answer", "No", "", ""],
  ["Media Assets", "cover_photo_url", "รูปภาพหน้าปก", "File upload / URL", "Yes", "", "Best: landscape 1600px+"],
  ["Media Assets", "photo_drive_url", "ลิงก์รูปภาพเพิ่มเติม 20-50 รูป", "Short answer", "Yes", "", "Google Drive folder"],
  ["Media Assets", "video_url", "วิดีโอแนะนำค่าย", "Short answer", "No", "", "YouTube/Drive link"],
  ["Media Assets", "drone_video_url", "Drone video", "Short answer", "No", "", ""],
  ["Media Assets", "virtual_tour_url", "Virtual Tour", "Short answer", "No", "", ""],
  ["Reviews & Trust", "google_business_url", "Google Business Profile URL", "Short answer", "No", "", "For Google Review API"],
  ["Reviews & Trust", "google_rating", "คะแนนรีวิว Google", "Short answer", "No", "", "0-5"],
  ["Reviews & Trust", "google_review_count", "จำนวนรีวิว Google", "Short answer", "No", "", "Number"],
  ["Reviews & Trust", "reputation_level", "ระดับชื่อเสียง", "Linear scale", "No", "1 | 2 | 3 | 4 | 5", ""],
  ["Booking & Payment", "accepts_online_booking", "รับจองออนไลน์หรือไม่", "Multiple choice", "Yes", "Yes | No", ""],
  ["Booking & Payment", "booking_notice_days", "ต้องจองล่วงหน้ากี่วัน", "Short answer", "No", "", ""],
  ["Booking & Payment", "max_people_per_booking", "จำนวนคนสูงสุดต่อ booking", "Short answer", "Yes", "", "Number"],
  ["Booking & Payment", "deposit_required", "ต้องจ่ายมัดจำหรือไม่", "Multiple choice", "No", "Yes | No", ""],
  ["Booking & Payment", "deposit_amount", "จำนวนมัดจำ", "Short answer", "No", "", "THB or %"],
  ["Booking & Payment", "payment_methods", "วิธีชำระเงินที่รับ", "Checkboxes", "Yes", "Credit Card | Bank Transfer | PromptPay | PayPal | Wise | Cash", ""],
  ["Booking & Payment", "cancellation_policy", "นโยบายยกเลิก/คืนเงิน", "Paragraph", "No", "", ""],
  ["Promotions & SEO", "current_promotion", "โปรโมชั่นปัจจุบัน", "Paragraph", "No", "", ""],
  ["Promotions & SEO", "promotion_start_date", "วันที่เริ่มโปรโมชั่น", "Date", "No", "", ""],
  ["Promotions & SEO", "promotion_end_date", "วันที่หมดโปรโมชั่น", "Date", "No", "", ""],
  ["Promotions & SEO", "seo_keywords", "SEO Keywords", "Paragraph", "No", "", "Comma-separated"],
  ["Admin Verification", "submitted_by", "ชื่อผู้กรอกข้อมูล", "Short answer", "Yes", "", ""],
  ["Admin Verification", "submitter_role", "ตำแหน่งผู้กรอก", "Short answer", "No", "", ""],
  ["Admin Verification", "data_verified_date", "วันที่ตรวจสอบข้อมูล", "Date", "No", "", "Internal/admin"],
  ["Admin Verification", "admin_notes", "หมายเหตุสำหรับทีมงาน", "Paragraph", "No", "", "Internal/admin"],
];

const databaseFields = [
  ["camp_id", "System ID", "Text", "Admin generated", "Unique key"],
  ...formQuestions.map(([section, field, question, type, required, options, note]) => [
    field,
    section,
    type,
    required === "Yes" ? "Required" : "Optional",
    note || question,
  ]),
  ["created_at", "Admin Verification", "DateTime", "System", "Form response timestamp"],
  ["updated_at", "Admin Verification", "DateTime", "System", "Last edit date"],
  ["publish_status", "Admin Verification", "Dropdown", "Admin", "Draft | Review | Published | Hidden"],
];

const optionRows = [
  ["region", "North", "Northern Thailand"],
  ["region", "Northeast", "Isan / Northeastern Thailand"],
  ["region", "Central", "Bangkok and central provinces"],
  ["region", "East", "Pattaya, Chonburi, Rayong"],
  ["region", "South", "Phuket, Krabi, Samui, southern provinces"],
  ["training_levels", "Beginner", ""],
  ["training_levels", "Intermediate", ""],
  ["training_levels", "Professional Fighter", ""],
  ["training_levels", "Fight Team", ""],
  ["class_types", "Private Class", ""],
  ["class_types", "Group Class", ""],
  ["class_types", "Women Only", ""],
  ["class_types", "Kids Class", ""],
  ["class_types", "Fitness / Weight Loss", ""],
  ["class_types", "Retreat", ""],
  ["payment_methods", "Credit Card", ""],
  ["payment_methods", "Bank Transfer", ""],
  ["payment_methods", "PromptPay", ""],
  ["payment_methods", "PayPal", ""],
  ["payment_methods", "Wise", ""],
  ["payment_methods", "Cash", ""],
  ["publish_status", "Draft", ""],
  ["publish_status", "Review", ""],
  ["publish_status", "Published", ""],
  ["publish_status", "Hidden", ""],
];

const checklistRows = [
  ["1", "Create Google Form sections from the 'Google Form Questions' sheet."],
  ["2", "Use the English field_key values as Google Sheets column headers where possible."],
  ["3", "Turn on file upload only if the form owner uses Google Workspace and has enough Drive storage."],
  ["4", "Ask camps to upload photos into a Google Drive folder if file upload is inconvenient."],
  ["5", "Review required fields before publishing the form."],
  ["6", "After responses arrive, clean and approve rows before importing to the website database."],
  ["7", "Use publish_status to control whether a camp appears on the public website."],
  ["8", "For Google Review API, store the Google Business Profile URL first; API integration can be added later."],
];

function addSheet(name, headers, rows, widths = []) {
  const sheet = workbook.worksheets.add(name);
  sheet.showGridLines = false;
  const data = [headers, ...rows];
  const endCol = String.fromCharCode(64 + headers.length);
  sheet.getRange(`A1:${endCol}${data.length}`).values = data;
  sheet.getRange(`A1:${endCol}1`).format = {
    fill: "#0F172A",
    font: { bold: true, color: "#FFFFFF" },
    wrapText: true,
  };
  sheet.getRange(`A1:${endCol}${data.length}`).format.borders = {
    preset: "inside",
    style: "thin",
    color: "#E2E8F0",
  };
  sheet.getRange(`A1:${endCol}${data.length}`).format.wrapText = true;
  sheet.freezePanes.freezeRows(1);
  widths.forEach((width, idx) => {
    sheet.getRangeByIndexes(0, idx, data.length, 1).format.columnWidth = width;
  });
  return sheet;
}

const qSheet = addSheet(
  "Google Form Questions",
  ["Section", "field_key", "Question TH", "Google Form Type", "Required", "Choices / Options", "Notes"],
  formQuestions,
  [24, 28, 34, 20, 12, 44, 38],
);

for (let i = 2; i <= formQuestions.length + 1; i++) {
  const section = formQuestions[i - 2][0];
  qSheet.getRange(`A${i}:G${i}`).format = {
    fill: i % 2 === 0 ? "#FFFFFF" : "#F8FAFC",
  };
  qSheet.getRange(`A${i}`).format = {
    fill: sectionColors[section] || "#475569",
    font: { bold: true, color: "#FFFFFF" },
  };
}

const dbSheet = addSheet(
  "Database Fields",
  ["column_name", "Category", "Data Type", "Requirement", "Usage / Notes"],
  databaseFields,
  [32, 28, 18, 18, 48],
);

const optionsSheet = addSheet(
  "Dropdown Options",
  ["field_key", "Option", "Notes"],
  optionRows,
  [28, 28, 48],
);

const checklistSheet = addSheet(
  "Setup Checklist",
  ["Step", "Action"],
  checklistRows,
  [10, 92],
);

const summary = workbook.worksheets.add("README");
summary.showGridLines = false;
summary.getRange("A1:E1").merge();
summary.getRange("A1").values = [["Muay Thai Camp Google Form + Database Template"]];
summary.getRange("A1").format = { fill: "#DC2626", font: { bold: true, color: "#FFFFFF", size: 16 } };
summary.getRange("A3:B9").values = [
  ["Purpose", "Use this workbook to build a Google Form for Muay Thai camps and store responses in Google Sheets/Excel."],
  ["Best workflow", "Google Form -> Google Sheets -> admin review -> website database import."],
  ["Public data", "Only publish approved fields after checking accuracy and media rights."],
  ["Private data", "Keep submitter/admin notes internal."],
  ["Required minimum", "Camp name, location, contact, Google Maps, levels, pricing, accommodation, transfer, cover photo."],
  ["Language", "Questions are Thai-facing, field keys are English for database use."],
  ["Next step", "Create Google Form sections using the Google Form Questions sheet."],
];
summary.getRange("A3:B9").format.wrapText = true;
summary.getRange("A3:A9").format = { fill: "#111827", font: { bold: true, color: "#FFFFFF" } };
summary.getRange("B3:B9").format = { fill: "#F8FAFC" };
summary.getRange("A:B").format.columnWidth = 28;
summary.getRange("B:B").format.columnWidth = 88;

const inspect = await workbook.inspect({
  kind: "sheet,region",
  sheetId: "Google Form Questions",
  range: "A1:G12",
  maxChars: 4000,
});
console.log(inspect.ndjson);

const errors = await workbook.inspect({
  kind: "match",
  searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",
  options: { useRegex: true, maxResults: 50 },
  summary: "formula error scan",
});
console.log(errors.ndjson);

const preview = await workbook.render({
  sheetName: "Google Form Questions",
  range: "A1:G18",
  scale: 1,
  format: "png",
});
await fs.writeFile(`${outputDir}/muaythai-google-form-template-preview.png`, new Uint8Array(await preview.arrayBuffer()));

await fs.mkdir(outputDir, { recursive: true });
const xlsx = await SpreadsheetFile.exportXlsx(workbook);
await xlsx.save(outputPath);
console.log(outputPath);
