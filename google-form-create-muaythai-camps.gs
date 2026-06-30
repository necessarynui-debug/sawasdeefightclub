/**
 * google-form-create-muaythai-camps.gs  (v2)
 *
 * สร้าง Google Form สำหรับเก็บข้อมูลค่ายมวยไทย
 * พร้อมเชื่อมคำตอบเข้า Google Sheets อัตโนมัติ
 * + สร้าง PDF + เก็บใน Drive + ส่งอีเมลเมื่อมีการ Submit
 *
 * วิธีใช้:
 *   1. วางโค้ดนี้ใน Google Apps Script (script.google.com)
 *   2. แก้ ADMIN_EMAIL เป็นอีเมลที่ต้องการรับ PDF
 *   3. เลือกฟังก์ชัน createMuayThaiCampGoogleForm แล้วกด Run
 *   4. ยอมรับ Permission ของ Google
 *   5. ดู URL ใน Executions / Logs
 */

// ════════════════════════════════════════════════
// ⚙️  CONFIG — แก้ตรงนี้เท่านั้น
// ════════════════════════════════════════════════
var ADMIN_EMAIL = 'necessarynui@gmail.com';
// ถ้าปล่อยว่างหรือไม่แก้ ระบบจะใช้อีเมลของบัญชี Google ที่รัน Script แทน

// ════════════════════════════════════════════════
// STEP 1: สร้าง Google Form + Sheets + Trigger
// ════════════════════════════════════════════════
function createMuayThaiCampGoogleForm() {

  // ---- สร้าง Form ----
  var form = FormApp.create('Muay Thai Camp Registration Form');
  form.setTitle('Muay Thai Camp Registration Form');
  form.setDescription(
    'แบบฟอร์มสำหรับค่ายมวยไทยกรอกข้อมูลเพื่อลงทะเบียนบนเว็บไซต์\n' +
    'กรุณากรอกข้อมูลให้ครบถ้วนและถูกต้อง ทีมงานจะตรวจสอบก่อนเผยแพร่'
  );
  form.setCollectEmail(false);
  form.setAllowResponseEdits(true);
  form.setLimitOneResponsePerUser(false);

  // ---- เชื่อม Google Sheets ----
  var ss = SpreadsheetApp.create('Muay Thai Camp Responses');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // ---- สร้าง PDF Folder ใน Drive ----
  var pdfFolder = DriveApp.createFolder('Muay Thai Camp PDFs');

  // ---- เก็บ Folder ID ไว้ใน Script Properties ----
  PropertiesService.getScriptProperties().setProperties({
    PDF_FOLDER_ID: pdfFolder.getId(),
    FORM_ID:       form.getId()
  });

  // ================================================================
  // SECTION 1: Basic Camp Profile
  // ================================================================
  form.addSectionHeaderItem()
    .setTitle('1. ข้อมูลพื้นฐานของค่าย')
    .setHelpText('Basic Camp Profile');

  form.addTextItem()
    .setTitle('ชื่อค่ายภาษาไทย')
    .setHelpText('Official Thai camp name')
    .setRequired(true);

  form.addTextItem()
    .setTitle('ชื่อค่ายภาษาอังกฤษ')
    .setHelpText('Official English camp name')
    .setRequired(true);

  form.addListItem()
    .setTitle('ภูมิภาค')
    .setHelpText('Used for map/filter')
    .setChoiceValues(['North', 'Northeast', 'Central', 'East', 'South'])
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('คำอธิบายค่ายแบบสั้น')
    .setHelpText('1-2 ประโยคสำหรับการ์ดค่าย')
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('คำอธิบายค่ายแบบเต็ม')
    .setHelpText('รายละเอียดสำหรับหน้าค่าย')
    .setRequired(false);

  // ================================================================
  // SECTION 2: Location & Map
  // ================================================================
  form.addSectionHeaderItem()
    .setTitle('2. ที่ตั้งและแผนที่')
    .setHelpText('Location & Map');

  form.addTextItem().setTitle('จังหวัด').setRequired(true);
  form.addTextItem().setTitle('อำเภอ/เขต').setRequired(true);
  form.addTextItem().setTitle('ตำบล/แขวง').setRequired(false);
  form.addTextItem().setTitle('รหัสไปรษณีย์').setHelpText('กรุณากรอกเป็นตัวเลข 5 หลัก').setRequired(false);
  form.addParagraphTextItem().setTitle('ที่อยู่เต็ม').setRequired(true);
  form.addTextItem().setTitle('Google Maps URL').setHelpText('วาง Share Link จาก Google Maps').setRequired(true);
  form.addTextItem().setTitle('Latitude').setHelpText('สำหรับ pin บนแผนที่ เช่น 13.756331').setRequired(false);
  form.addTextItem().setTitle('Longitude').setHelpText('สำหรับ pin บนแผนที่ เช่น 100.501765').setRequired(false);

  // ================================================================
  // SECTION 3: Contact & Social
  // ================================================================
  form.addSectionHeaderItem()
    .setTitle('3. ติดต่อและโซเชียลมีเดีย')
    .setHelpText('Contact & Social');

  form.addTextItem().setTitle('เบอร์โทรศัพท์').setRequired(true);
  form.addTextItem().setTitle('เบอร์มือถือ').setRequired(false);
  form.addTextItem().setTitle('WhatsApp').setRequired(false);
  form.addTextItem().setTitle('Line ID').setRequired(false);
  form.addTextItem().setTitle('Email').setRequired(true);
  form.addTextItem().setTitle('Website').setHelpText('เช่น https://www.yourcamp.com').setRequired(false);
  form.addTextItem().setTitle('Facebook').setHelpText('ลิงก์ Facebook Page').setRequired(false);
  form.addTextItem().setTitle('Instagram').setHelpText('เช่น @yourcamp').setRequired(false);
  form.addTextItem().setTitle('TikTok').setRequired(false);
  form.addTextItem().setTitle('YouTube').setHelpText('ลิงก์ YouTube Channel').setRequired(false);

  // ================================================================
  // SECTION 4: Training Programs
  // ================================================================
  form.addSectionHeaderItem()
    .setTitle('4. โปรแกรมการฝึก')
    .setHelpText('Training Programs');

  form.addMultipleChoiceItem().setTitle('รับชาวต่างชาติหรือไม่').setChoiceValues(['Yes', 'No']).setRequired(true);
  form.addMultipleChoiceItem().setTitle('รับคนไทยหรือไม่').setChoiceValues(['Yes', 'No']).setRequired(false);
  form.addCheckboxItem().setTitle('ระดับที่เปิดสอน').setChoiceValues(['Beginner', 'Intermediate', 'Professional Fighter', 'Fight Team']).setRequired(true);
  form.addCheckboxItem().setTitle('ประเภทคลาส').setChoiceValues(['Private Class', 'Group Class', 'Women Only', 'Kids Class', 'Fitness / Weight Loss', 'Retreat']).setRequired(true);
  form.addCheckboxItem().setTitle('จุดเน้นการฝึก').setChoiceValues(['Muay Thai', 'Boxing', 'MMA', 'BJJ', 'Yoga', 'Fitness', 'Weight Loss']).setRequired(true);
  form.addTextItem().setTitle('จำนวนครูฝึก').setHelpText('กรอกเป็นตัวเลข').setRequired(false);
  form.addParagraphTextItem().setTitle('รายชื่อครูฝึกหลัก').setRequired(false);
  form.addMultipleChoiceItem().setTitle('มี Champion Trainer หรือไม่').setChoiceValues(['Yes', 'No']).setRequired(false);
  form.addParagraphTextItem().setTitle('มีนักมวยดังหรือไม่ (ชื่อและผลงาน)').setHelpText('Names and achievements').setRequired(false);
  form.addParagraphTextItem().setTitle('ตารางคลาส').setHelpText('ตารางการฝึกรายวัน/รายสัปดาห์').setRequired(true);

  // ================================================================
  // SECTION 5: Pricing
  // ================================================================
  form.addSectionHeaderItem().setTitle('5. ราคา').setHelpText('Pricing (THB)');

  form.addTextItem().setTitle('ราคา Private Class').setHelpText('บาท/ครั้ง').setRequired(false);
  form.addTextItem().setTitle('ราคา Group Class').setHelpText('บาท/ครั้ง').setRequired(false);
  form.addTextItem().setTitle('ราคา 1 วัน').setHelpText('บาท').setRequired(true);
  form.addTextItem().setTitle('ราคา 1 สัปดาห์').setHelpText('บาท').setRequired(true);
  form.addTextItem().setTitle('ราคา 1 เดือน').setHelpText('บาท').setRequired(true);
  form.addTextItem().setTitle('ราคา Long Stay').setHelpText('บาท หรือรายละเอียด').setRequired(false);
  form.addTextItem().setTitle('ค่าเช่าอุปกรณ์').setHelpText('บาท').setRequired(false);

  // ================================================================
  // SECTION 6: Accommodation & Facilities
  // ================================================================
  form.addSectionHeaderItem().setTitle('6. ที่พักและสิ่งอำนวยความสะดวก').setHelpText('Accommodation & Facilities');

  form.addMultipleChoiceItem().setTitle('มีที่พักในค่ายหรือไม่').setChoiceValues(['Yes', 'No']).setRequired(true);
  form.addCheckboxItem().setTitle('ประเภทที่พัก').setChoiceValues(['Shared Room', 'Private Room', 'Hotel Partner', 'Nearby Guesthouse']).setRequired(false);
  form.addParagraphTextItem().setTitle('ราคาที่พัก').setHelpText('ต่อคืน/สัปดาห์/เดือน').setRequired(false);
  form.addParagraphTextItem().setTitle('วิธีตรวจสอบห้องว่าง').setRequired(false);
  form.addMultipleChoiceItem().setTitle('มีร้านอาหารหรือไม่').setChoiceValues(['Yes', 'No']).setRequired(false);
  form.addCheckboxItem().setTitle('สิ่งอำนวยความสะดวก').setChoiceValues(['Wi-Fi', 'Fitness', 'Pool', 'Sauna', 'Laundry', 'Equipment shop', 'Beach nearby']).setRequired(false);

  // ================================================================
  // SECTION 7: Transport & Airport Pickup
  // ================================================================
  form.addSectionHeaderItem().setTitle('7. การเดินทางและรับส่งสนามบิน').setHelpText('Transport & Airport Pickup');

  form.addMultipleChoiceItem().setTitle('มีรถรับส่งสนามบินหรือไม่').setChoiceValues(['Yes', 'No']).setRequired(true);
  form.addTextItem().setTitle('สนามบินที่ใกล้ที่สุด').setRequired(false);
  form.addTextItem().setTitle('ราคารับส่งขาเดียว').setHelpText('บาท').setRequired(false);
  form.addTextItem().setTitle('ราคารับส่งไป-กลับ').setHelpText('บาท').setRequired(false);
  form.addTextItem().setTitle('ต้องจองรถล่วงหน้ากี่วัน').setRequired(false);

  // ================================================================
  // SECTION 8: Visa & Long Stay
  // ================================================================
  form.addSectionHeaderItem().setTitle('8. วีซ่าและการอยู่ระยะยาว').setHelpText('Visa & Long Stay');

  form.addMultipleChoiceItem().setTitle('มีบริการ Muay Thai Visa หรือไม่').setChoiceValues(['Yes', 'No']).setRequired(false);
  form.addParagraphTextItem().setTitle('รายละเอียดวีซ่า/เอกสาร').setRequired(false);
  form.addTextItem().setTitle('ระยะพักขั้นต่ำสำหรับ Long Stay').setHelpText('เช่น 1 เดือน, 3 เดือน').setRequired(false);

  // ================================================================
  // SECTION 9: Media Assets
  // ================================================================
  form.addSectionHeaderItem().setTitle('9. รูปภาพและวิดีโอ').setHelpText('Media Assets');

  form.addTextItem().setTitle('รูปภาพหน้าปก (URL)').setHelpText('ลิงก์รูปภาพหน้าปก ขนาดแนะนำ landscape 1600px ขึ้นไป').setRequired(true);
  form.addTextItem().setTitle('ลิงก์รูปภาพเพิ่มเติม 20-50 รูป').setHelpText('ลิงก์ Google Drive folder ที่แชร์ public').setRequired(true);
  form.addTextItem().setTitle('วิดีโอแนะนำค่าย').setHelpText('ลิงก์ YouTube หรือ Google Drive').setRequired(false);
  form.addTextItem().setTitle('Drone Video').setHelpText('ลิงก์วิดีโอ drone').setRequired(false);
  form.addTextItem().setTitle('Virtual Tour').setHelpText('ลิงก์ Virtual Tour').setRequired(false);

  // ================================================================
  // SECTION 10: Reviews & Trust
  // ================================================================
  form.addSectionHeaderItem().setTitle('10. รีวิวและความน่าเชื่อถือ').setHelpText('Reviews & Trust');

  form.addTextItem().setTitle('Google Business Profile URL').setHelpText('สำหรับดึง Google Review API ในอนาคต').setRequired(false);
  form.addTextItem().setTitle('คะแนนรีวิว Google (0-5)').setHelpText('เช่น 4.8').setRequired(false);
  form.addTextItem().setTitle('จำนวนรีวิว Google').setHelpText('กรอกเป็นตัวเลข').setRequired(false);
  form.addScaleItem().setTitle('ระดับชื่อเสียงค่าย (ประเมินตัวเอง)').setBounds(1, 5).setLabels('น้อย', 'มาก').setRequired(false);

  // ================================================================
  // SECTION 11: Booking & Payment
  // ================================================================
  form.addSectionHeaderItem().setTitle('11. การจองและการชำระเงิน').setHelpText('Booking & Payment');

  form.addMultipleChoiceItem().setTitle('รับจองออนไลน์หรือไม่').setChoiceValues(['Yes', 'No']).setRequired(true);
  form.addTextItem().setTitle('ต้องจองล่วงหน้ากี่วัน').setRequired(false);
  form.addTextItem().setTitle('จำนวนคนสูงสุดต่อ booking').setHelpText('กรอกเป็นตัวเลข').setRequired(true);
  form.addMultipleChoiceItem().setTitle('ต้องจ่ายมัดจำหรือไม่').setChoiceValues(['Yes', 'No']).setRequired(false);
  form.addTextItem().setTitle('จำนวนมัดจำ').setHelpText('บาท หรือ % ของราคา').setRequired(false);
  form.addCheckboxItem().setTitle('วิธีชำระเงินที่รับ').setChoiceValues(['Credit Card', 'Bank Transfer', 'PromptPay', 'PayPal', 'Wise', 'Cash']).setRequired(true);
  form.addParagraphTextItem().setTitle('นโยบายยกเลิก/คืนเงิน').setRequired(false);

  // ================================================================
  // SECTION 12: Promotions & SEO
  // ================================================================
  form.addSectionHeaderItem().setTitle('12. โปรโมชั่นและ SEO').setHelpText('Promotions & SEO');

  form.addParagraphTextItem().setTitle('โปรโมชั่นปัจจุบัน').setRequired(false);
  form.addDateItem().setTitle('วันที่เริ่มโปรโมชั่น').setRequired(false);
  form.addDateItem().setTitle('วันที่หมดโปรโมชั่น').setRequired(false);
  form.addParagraphTextItem().setTitle('SEO Keywords').setHelpText('คีย์เวิร์ดที่ต้องการ คั่นด้วยคอมมา').setRequired(false);

  // ================================================================
  // SECTION 13: Admin Verification
  // ================================================================
  form.addSectionHeaderItem().setTitle('13. ข้อมูลผู้กรอก').setHelpText('Admin Verification');

  form.addTextItem().setTitle('ชื่อผู้กรอกข้อมูล').setRequired(true);
  form.addTextItem().setTitle('ตำแหน่งผู้กรอก').setHelpText('เช่น เจ้าของค่าย, ผู้จัดการ').setRequired(false);
  form.addDateItem().setTitle('วันที่ตรวจสอบข้อมูล').setHelpText('สำหรับทีมงาน Admin เท่านั้น').setRequired(false);
  form.addParagraphTextItem().setTitle('หมายเหตุสำหรับทีมงาน').setHelpText('สำหรับทีมงาน Admin เท่านั้น').setRequired(false);

  // ================================================================
  // ตั้ง Trigger: เมื่อค่ายกด Submit → onCampFormSubmit()
  // ================================================================
  ScriptApp.newTrigger('onCampFormSubmit')
    .forForm(form)
    .onFormSubmit()
    .create();

  // ================================================================
  // LOG URLs
  // ================================================================
  var formEditUrl   = form.getEditUrl();
  var formPublicUrl = form.getPublishedUrl();
  var sheetUrl      = ss.getUrl();
  var pdfFolderUrl  = 'https://drive.google.com/drive/folders/' + pdfFolder.getId();

  Logger.log('=== Muay Thai Camp Google Form Created ===');
  Logger.log('Form Edit URL   : ' + formEditUrl);
  Logger.log('Form Public URL : ' + formPublicUrl);
  Logger.log('Response Sheet  : ' + sheetUrl);
  Logger.log('PDF Folder URL  : ' + pdfFolderUrl);

  try {
    FormApp.getUi().alert(
      'สร้าง Google Form สำเร็จ!\n\n' +
      'Form Public URL:\n' + formPublicUrl + '\n\n' +
      'Response Sheet:\n' + sheetUrl + '\n\n' +
      'PDF Folder:\n' + pdfFolderUrl
    );
  } catch (e) { /* headless – skip popup */ }

  return { formEditUrl, formPublicUrl, sheetUrl, pdfFolderUrl };
}

// ════════════════════════════════════════════════
// STEP 2: Trigger — ทำงานอัตโนมัติเมื่อมี Submit
// ════════════════════════════════════════════════
function onCampFormSubmit(e) {
  try {
    // ---- รวบรวม Response ----
    var responses  = e.response.getItemResponses();
    var data       = {};
    responses.forEach(function(r) {
      var val = r.getResponse();
      if (Array.isArray(val)) val = val.join(', ');
      data[r.getItem().getTitle()] = val || '–';
    });

    var campNameEN  = data['ชื่อค่ายภาษาอังกฤษ'] || 'Unknown Camp';
    var campNameTH  = data['ชื่อค่ายภาษาไทย']    || '';
    var submitTime  = Utilities.formatDate(new Date(), 'Asia/Bangkok', 'dd/MM/yyyy HH:mm');

    // ---- สร้าง Google Doc เพื่อ export เป็น PDF ----
    var docTitle = 'Camp Registration – ' + campNameEN + ' (' + submitTime + ')';
    var doc      = DocumentApp.create(docTitle);
    var body     = doc.getBody();

    // หัวเรื่อง
    body.appendParagraph('🥊 MUAY THAI CAMP REGISTRATION')
        .setHeading(DocumentApp.ParagraphHeading.TITLE);
    body.appendParagraph(campNameEN + (campNameTH ? ' / ' + campNameTH : ''))
        .setHeading(DocumentApp.ParagraphHeading.HEADING1);
    body.appendParagraph('วันที่ส่ง: ' + submitTime)
        .setItalic(true);
    body.appendHorizontalRule();

    // กลุ่มหัวข้อ
    var sections = [
      { title: '1. ข้อมูลพื้นฐาน',             keys: ['ชื่อค่ายภาษาไทย','ชื่อค่ายภาษาอังกฤษ','ภูมิภาค','คำอธิบายค่ายแบบสั้น','คำอธิบายค่ายแบบเต็ม'] },
      { title: '2. ที่ตั้งและแผนที่',            keys: ['จังหวัด','อำเภอ/เขต','ตำบล/แขวง','รหัสไปรษณีย์','ที่อยู่เต็ม','Google Maps URL','Latitude','Longitude'] },
      { title: '3. ติดต่อและโซเชียลมีเดีย',      keys: ['เบอร์โทรศัพท์','เบอร์มือถือ','WhatsApp','Line ID','Email','Website','Facebook','Instagram','TikTok','YouTube'] },
      { title: '4. โปรแกรมการฝึก',              keys: ['รับชาวต่างชาติหรือไม่','รับคนไทยหรือไม่','ระดับที่เปิดสอน','ประเภทคลาส','จุดเน้นการฝึก','จำนวนครูฝึก','รายชื่อครูฝึกหลัก','มี Champion Trainer หรือไม่','มีนักมวยดังหรือไม่ (ชื่อและผลงาน)','ตารางคลาส'] },
      { title: '5. ราคา',                        keys: ['ราคา Private Class','ราคา Group Class','ราคา 1 วัน','ราคา 1 สัปดาห์','ราคา 1 เดือน','ราคา Long Stay','ค่าเช่าอุปกรณ์'] },
      { title: '6. ที่พักและสิ่งอำนวยความสะดวก', keys: ['มีที่พักในค่ายหรือไม่','ประเภทที่พัก','ราคาที่พัก','วิธีตรวจสอบห้องว่าง','มีร้านอาหารหรือไม่','สิ่งอำนวยความสะดวก'] },
      { title: '7. การเดินทางและรับส่งสนามบิน',   keys: ['มีรถรับส่งสนามบินหรือไม่','สนามบินที่ใกล้ที่สุด','ราคารับส่งขาเดียว','ราคารับส่งไป-กลับ','ต้องจองรถล่วงหน้ากี่วัน'] },
      { title: '8. วีซ่าและการอยู่ระยะยาว',       keys: ['มีบริการ Muay Thai Visa หรือไม่','รายละเอียดวีซ่า/เอกสาร','ระยะพักขั้นต่ำสำหรับ Long Stay'] },
      { title: '9. รูปภาพและวิดีโอ',             keys: ['รูปภาพหน้าปก (URL)','ลิงก์รูปภาพเพิ่มเติม 20-50 รูป','วิดีโอแนะนำค่าย','Drone Video','Virtual Tour'] },
      { title: '10. รีวิวและความน่าเชื่อถือ',     keys: ['Google Business Profile URL','คะแนนรีวิว Google (0-5)','จำนวนรีวิว Google','ระดับชื่อเสียงค่าย (ประเมินตัวเอง)'] },
      { title: '11. การจองและการชำระเงิน',        keys: ['รับจองออนไลน์หรือไม่','ต้องจองล่วงหน้ากี่วัน','จำนวนคนสูงสุดต่อ booking','ต้องจ่ายมัดจำหรือไม่','จำนวนมัดจำ','วิธีชำระเงินที่รับ','นโยบายยกเลิก/คืนเงิน'] },
      { title: '12. โปรโมชั่นและ SEO',            keys: ['โปรโมชั่นปัจจุบัน','วันที่เริ่มโปรโมชั่น','วันที่หมดโปรโมชั่น','SEO Keywords'] },
      { title: '13. ข้อมูลผู้กรอก',              keys: ['ชื่อผู้กรอกข้อมูล','ตำแหน่งผู้กรอก'] }
    ];

    sections.forEach(function(sec) {
      body.appendParagraph(sec.title)
          .setHeading(DocumentApp.ParagraphHeading.HEADING2);
      sec.keys.forEach(function(k) {
        if (data[k]) {
          body.appendParagraph(k + ': ' + data[k]);
        }
      });
    });

    doc.saveAndClose();

    // ---- Export เป็น PDF ----
    var docFile   = DriveApp.getFileById(doc.getId());
    var pdfBlob   = docFile.getAs('application/pdf').setName(docTitle + '.pdf');

    // ---- เก็บ PDF ใน Drive Folder ----
    var folderId  = PropertiesService.getScriptProperties().getProperty('PDF_FOLDER_ID');
    var folder    = folderId ? DriveApp.getFolderById(folderId) : DriveApp.getRootFolder();
    var savedPdf  = folder.createFile(pdfBlob);

    // ---- ส่ง Email ----
    var recipient = (ADMIN_EMAIL && ADMIN_EMAIL !== 'info@yourdomain.com')
                    ? ADMIN_EMAIL
                    : Session.getEffectiveUser().getEmail();

    MailApp.sendEmail({
      to:          recipient,
      subject:     '🥊 [Camp Registration] ' + campNameEN + ' – ' + submitTime,
      htmlBody:    buildEmailHtml(campNameEN, campNameTH, submitTime, data, savedPdf.getUrl()),
      attachments: [pdfBlob]
    });

    // ---- ลบ Doc ชั่วคราว ----
    docFile.setTrashed(true);

    Logger.log('onCampFormSubmit: PDF sent to ' + recipient + ' | ' + savedPdf.getUrl());

  } catch (err) {
    Logger.log('onCampFormSubmit ERROR: ' + err.toString());
    // ส่ง error alert ไปยัง admin
    try {
      var adminMail = (ADMIN_EMAIL && ADMIN_EMAIL !== 'info@yourdomain.com')
                      ? ADMIN_EMAIL
                      : Session.getEffectiveUser().getEmail();
      MailApp.sendEmail(adminMail, '⚠️ Camp Form Error', 'Error: ' + err.toString());
    } catch(e2) {}
  }
}

// ════════════════════════════════════════════════
// Helper: สร้าง HTML Body สำหรับ Email
// ════════════════════════════════════════════════
function buildEmailHtml(campNameEN, campNameTH, submitTime, data, pdfUrl) {
  var rows = '';
  var highlights = [
    'ชื่อค่ายภาษาอังกฤษ','ภูมิภาค','จังหวัด','เบอร์โทรศัพท์','Email',
    'ระดับที่เปิดสอน','ราคา 1 วัน','ราคา 1 สัปดาห์','ราคา 1 เดือน',
    'มีที่พักในค่ายหรือไม่','วิธีชำระเงินที่รับ','ชื่อผู้กรอกข้อมูล'
  ];
  highlights.forEach(function(k) {
    if (data[k]) {
      rows += '<tr><td style="padding:6px 12px;color:#666;font-size:13px;">' + k + '</td>' +
              '<td style="padding:6px 12px;font-size:13px;font-weight:600;">' + data[k] + '</td></tr>';
    }
  });

  return '<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">' +
    '<div style="background:#c0392b;color:white;padding:20px 24px;border-radius:8px 8px 0 0;">' +
    '<h2 style="margin:0;">🥊 Muay Thai Camp Registration</h2>' +
    '<p style="margin:6px 0 0;opacity:.85;">' + campNameEN + (campNameTH ? ' / ' + campNameTH : '') + '</p>' +
    '</div>' +
    '<div style="background:#fff;border:1px solid #e5e5e5;border-top:none;padding:20px 24px;">' +
    '<p style="color:#888;font-size:13px;">ส่งเมื่อ: ' + submitTime + '</p>' +
    '<table style="width:100%;border-collapse:collapse;margin-top:12px;">' + rows + '</table>' +
    '<p style="margin-top:20px;">' +
    '<a href="' + pdfUrl + '" style="background:#c0392b;color:white;padding:10px 22px;border-radius:6px;text-decoration:none;font-weight:600;">ดู PDF ใน Google Drive</a>' +
    '</p>' +
    '<p style="color:#aaa;font-size:12px;margin-top:16px;">ไฟล์ PDF แนบมาพร้อมอีเมลนี้ด้วย</p>' +
    '</div></div>';
}

// ════════════════════════════════════════════════════════════════════════
// STEP 3: Web App Backend — รับข้อมูลจาก HTML Form บนเว็บไซต์
// ════════════════════════════════════════════════════════════════════════

/**
 * setupWebsiteRegistrationBackend()
 * รันครั้งเดียวเพื่อสร้าง Sheet + PDF Folder สำหรับรับข้อมูลจากเว็บ
 * จากนั้น Deploy เป็น Web App และเอา URL /exec ไปใส่ใน muaythai-camp-registration-form.html
 */
function setupWebsiteRegistrationBackend() {
  var ss = SpreadsheetApp.create('Muay Thai Camp Website Responses');
  var sheet = ss.getActiveSheet();
  sheet.setName('Responses');

  // Header row
  var headers = [
    'Timestamp', 'Camp Name (EN)', 'Camp Name (TH)', 'Region', 'Province',
    'District', 'Subdistrict', 'Full Address', 'Google Maps URL', 'Latitude', 'Longitude',
    'Phone', 'Mobile', 'WhatsApp', 'Line ID', 'Email', 'Website',
    'Facebook', 'Instagram', 'TikTok', 'YouTube',
    'Accepts Foreigners', 'Accepts Thai', 'Training Levels', 'Class Types', 'Training Focus',
    'Trainer Count', 'Head Trainers', 'Champion Trainers', 'Famous Fighters', 'Class Schedule',
    'Private Class Price', 'Group Class Price', '1 Day Price', '1 Week Price', '1 Month Price', 'Long Stay Price', 'Equipment Rental',
    'Has Accommodation', 'Accommodation Types', 'Accommodation Price', 'Room Availability',
    'Has Restaurant', 'Facilities',
    'Has Airport Transfer', 'Nearest Airport', 'One Way Transfer', 'Round Trip Transfer', 'Pickup Notice Days',
    'Has Muay Thai Visa', 'Visa Details', 'Long Stay Minimum',
    'Cover Photo URL', 'Photo Drive URL', 'Video URL', 'Drone Video', 'Virtual Tour',
    'Google Business URL', 'Google Rating', 'Google Review Count',
    'Accepts Online Booking', 'Booking Notice Days', 'Max People Per Booking',
    'Deposit Required', 'Deposit Amount', 'Payment Methods', 'Cancellation Policy',
    'Current Promotion', 'Promo Start Date', 'Promo End Date', 'SEO Keywords',
    'Submitted By', 'Submitter Role', 'Short Description', 'Full Description',
    'Status'
  ];
  sheet.appendRow(headers);
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#c0392b').setFontColor('white');

  var pdfFolder = DriveApp.createFolder('Muay Thai Camp Website PDFs');

  PropertiesService.getScriptProperties().setProperties({
    WEBSITE_SHEET_ID:    ss.getId(),
    WEBSITE_PDF_FOLDER:  pdfFolder.getId()
  });

  Logger.log('=== Website Backend Setup Complete ===');
  Logger.log('Response Sheet: ' + ss.getUrl());
  Logger.log('PDF Folder:     https://drive.google.com/drive/folders/' + pdfFolder.getId());
  Logger.log('');
  Logger.log('Next: Deploy > New deployment > Web App');
  Logger.log('  Execute as: Me');
  Logger.log('  Who has access: Anyone');
  Logger.log('Then paste the /exec URL into muaythai-camp-registration-form.html');
}

// ════════════════════════════════════════════════════════════════════════
// doPost(e) — HTTP POST handler สำหรับ HTML Form submit
// ════════════════════════════════════════════════════════════════════════
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var props = PropertiesService.getScriptProperties();
    var sheetId = props.getProperty('WEBSITE_SHEET_ID');
    var folderId = props.getProperty('WEBSITE_PDF_FOLDER');

    if (!sheetId) {
      return jsonResponse({ success: false, error: 'Backend not set up. Run setupWebsiteRegistrationBackend() first.' });
    }

    var ss = SpreadsheetApp.openById(sheetId);
    var sheet = ss.getSheetByName('Responses');
    var submitTime = Utilities.formatDate(new Date(), 'Asia/Bangkok', 'dd/MM/yyyy HH:mm');

    // Map form fields to sheet columns
    var row = [
      submitTime,
      data.camp_name_en || '', data.camp_name_th || '', data.region || '',
      data.province || '', data.district || '', data.subdistrict || '',
      data.full_address || '', data.google_maps_url || '', data.latitude || '', data.longitude || '',
      data.phone || '', data.mobile || '', data.whatsapp || '', data.line_id || '',
      data.email || '', data.website || '', data.facebook || '', data.instagram || '',
      data.tiktok || '', data.youtube || '',
      data.accepts_foreigners || '', data.accepts_thai || '',
      (data.training_levels || []).join(', '), (data.class_types || []).join(', '), (data.training_focus || []).join(', '),
      data.trainer_count || '', data.head_trainers || '', data.champion_trainers || '', data.famous_fighters || '', data.class_schedule || '',
      data.private_class_price || '', data.group_class_price || '',
      data.one_day_price || '', data.one_week_price || '', data.one_month_price || '',
      data.long_stay_price || '', data.equipment_rental || '',
      data.has_accommodation || '', (data.accommodation_types || []).join(', '),
      data.accommodation_price || '', data.room_availability || '',
      data.has_restaurant || '', (data.facilities || []).join(', '),
      data.has_airport_transfer || '', data.nearest_airport || '',
      data.one_way_transfer || '', data.round_trip_transfer || '', data.pickup_notice_days || '',
      data.has_muay_thai_visa || '', data.visa_details || '', data.long_stay_minimum || '',
      data.cover_photo_url || '', data.photo_drive_url || '', data.video_url || '',
      data.drone_video || '', data.virtual_tour || '',
      data.google_business_url || '', data.google_rating || '', data.google_review_count || '',
      data.accepts_online_booking || '', data.booking_notice_days || '', data.max_people_per_booking || '',
      data.deposit_required || '', data.deposit_amount || '', (data.payment_methods || []).join(', '),
      data.cancellation_policy || '', data.current_promotion || '',
      data.promo_start_date || '', data.promo_end_date || '', data.seo_keywords || '',
      data.submitted_by || '', data.submitter_role || '',
      data.camp_short_description || '', data.camp_full_description || '',
      'Pending Review'
    ];

    sheet.appendRow(row);

    // Create PDF
    var campNameEN = data.camp_name_en || 'Muay Thai Camp';
    var campNameTH = data.camp_name_th || '';
    var docTitle = 'Camp Registration – ' + campNameEN + ' (' + submitTime + ')';
    var doc = DocumentApp.create(docTitle);
    var body = doc.getBody();

    body.appendParagraph('🥊 MUAY THAI CAMP REGISTRATION').setHeading(DocumentApp.ParagraphHeading.TITLE);
    body.appendParagraph(campNameEN + (campNameTH ? ' / ' + campNameTH : '')).setHeading(DocumentApp.ParagraphHeading.HEADING1);
    body.appendParagraph('ส่งเมื่อ: ' + submitTime).setItalic(true);
    body.appendHorizontalRule();

    var fieldGroups = [
      ['ข้อมูลค่าย', ['camp_name_en','camp_name_th','region','camp_short_description','camp_full_description']],
      ['ที่ตั้ง', ['province','district','subdistrict','full_address','google_maps_url']],
      ['ติดต่อ', ['phone','mobile','whatsapp','line_id','email','website','facebook','instagram']],
      ['การฝึก', ['accepts_foreigners','training_levels','class_types','class_schedule']],
      ['ราคา', ['one_day_price','one_week_price','one_month_price','long_stay_price','private_class_price','group_class_price']],
      ['ที่พัก', ['has_accommodation','accommodation_types','accommodation_price']],
      ['สนามบิน', ['nearest_airport','has_airport_transfer','one_way_transfer','round_trip_transfer']],
      ['สื่อ', ['cover_photo_url','photo_drive_url','video_url']],
      ['ผู้กรอก', ['submitted_by','submitter_role']]
    ];

    fieldGroups.forEach(function(group) {
      body.appendParagraph(group[0]).setHeading(DocumentApp.ParagraphHeading.HEADING2);
      group[1].forEach(function(key) {
        var val = data[key];
        if (val) {
          if (Array.isArray(val)) val = val.join(', ');
          body.appendParagraph(key + ': ' + val);
        }
      });
    });

    doc.saveAndClose();

    var docFile = DriveApp.getFileById(doc.getId());
    var pdfBlob = docFile.getAs('application/pdf').setName(docTitle + '.pdf');
    var folder = folderId ? DriveApp.getFolderById(folderId) : DriveApp.getRootFolder();
    var savedPdf = folder.createFile(pdfBlob);
    docFile.setTrashed(true);

    // Send email
    var recipient = (ADMIN_EMAIL && ADMIN_EMAIL !== 'info@yourdomain.com')
                    ? ADMIN_EMAIL
                    : Session.getEffectiveUser().getEmail();

    MailApp.sendEmail({
      to: recipient,
      subject: '🥊 [Camp Registration] ' + campNameEN + ' – ' + submitTime,
      htmlBody: buildEmailHtml(campNameEN, campNameTH, submitTime, data, savedPdf.getUrl()),
      attachments: [pdfBlob]
    });

    return jsonResponse({ success: true, message: 'Registration received. Thank you!' });

  } catch (err) {
    Logger.log('doPost ERROR: ' + err.toString());
    return jsonResponse({ success: false, error: err.toString() });
  }
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  return ContentService
    .createTextOutput('Sawasdee Fight Camps — Registration backend is running.')
    .setMimeType(ContentService.MimeType.TEXT);
}
