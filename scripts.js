
const USERS = [
  { username: "owner01", password: "999rod871", role: "owner", name: "管理员 01" },
  { username: "owner02", password: "999rod872", role: "owner", name: "管理员 02" },
  { username: "staff01", password: "999rod01", role: "staff", name: "员工 01" },
  { username: "staff02", password: "999rod02", role: "staff", name: "员工 02" },
  { username: "staff03", password: "999rod03", role: "staff", name: "员工 03" },
  { username: "staff04", password: "999rod04", role: "staff", name: "员工 04" },
];

const PLATFORM_RULES = [
  { key: "agoda", name: "Agoda", commission: 0.18 },
  { key: "airbnb", name: "Airbnb", commission: 0.16 },
  { key: "booking", name: "Booking.com", commission: 0.15 },
  { key: "trip", name: "Trip.com", commission: 0.15 },
  { key: "facebook", name: "Facebook", commission: 0.03 },
  { key: "referral", name: "转介绍", commission: 0.02 },
];

const PROJECT_OPTIONS = [
  { value: "LK CRYSTAL", label: { zh: "LK CRYSTAL", en: "LK CRYSTAL", th: "LK CRYSTAL" } },
  { value: "POOLVILLA'J", label: { zh: "POOLVILLA'J", en: "POOLVILLA'J", th: "POOLVILLA'J" } },
  { value: "其他", label: { zh: "其他", en: "Other", th: "อื่นๆ" } },
];

const ROOM_TYPES = {
  "LK CRYSTAL": [
    { value: "LK Standard 普通房", label: { zh: "标准房", en: "Standard Room", th: "ห้อง Standard" } },
    { value: "LK Deluxe 豪华房", label: { zh: "豪华房", en: "Deluxe Room", th: "ห้อง Deluxe" } },
    { value: "LK Suite 套房", label: { zh: "套房", en: "Suite", th: "ห้อง Suite" } },
    { value: "LK Monthly 长租房", label: { zh: "长租房", en: "Monthly Stay", th: "ห้องรายเดือน" } },
  ],
  "POOLVILLA'J": [
    { value: "PLJ 2 Bedroom Villa", label: { zh: "2卧别墅", en: "2 Bedroom Villa", th: "วิลล่า 2 ห้องนอน" } },
    { value: "PLJ 3 Bedroom Villa", label: { zh: "3卧别墅", en: "3 Bedroom Villa", th: "วิลล่า 3 ห้องนอน" } },
    { value: "PLJ 4 Bedroom Villa", label: { zh: "4卧别墅", en: "4 Bedroom Villa", th: "วิลล่า 4 ห้องนอน" } },
    { value: "PLJ Party Villa", label: { zh: "派对别墅", en: "Party Villa", th: "วิลล่าปาร์ตี้" } },
  ],
  "其他": [
    { value: "其他", label: { zh: "其他，请在备注补充", en: "Other, add details in notes", th: "อื่นๆ โปรดระบุในหมายเหตุ" } },
  ]
};

const PLATFORM_OPTIONS = [
  { value: "Facebook", label: { zh: "Facebook", en: "Facebook", th: "Facebook" } },
  { value: "Booking.com", label: { zh: "Booking.com", en: "Booking.com", th: "Booking.com" } },
  { value: "Airbnb", label: { zh: "Airbnb", en: "Airbnb", th: "Airbnb" } },
  { value: "Agoda", label: { zh: "Agoda", en: "Agoda", th: "Agoda" } },
  { value: "Trip.com", label: { zh: "Trip.com", en: "Trip.com", th: "Trip.com" } },
  { value: "转介绍", label: { zh: "转介绍", en: "Referral", th: "แนะนำต่อ" } },
];

const PAYMENT_OPTIONS = [
  { value: "未付款", label: { zh: "未付款", en: "Unpaid", th: "ยังไม่ชำระ" } },
  { value: "已付押金", label: { zh: "已付押金", en: "Deposit Paid", th: "ชำระมัดจำแล้ว" } },
  { value: "已全款", label: { zh: "已全款", en: "Fully Paid", th: "ชำระครบแล้ว" } },
  { value: "平台代收", label: { zh: "平台代收", en: "Platform Collected", th: "แพลตฟอร์มรับเงิน" } },
  { value: "", label: { zh: "未设置", en: "Unset", th: "ยังไม่ตั้งค่า" } },
];

const STATUS_OPTIONS = [
  { value: "", label: { zh: "全部状态", en: "All Status", th: "ทุกสถานะ" }, filterOnly: true },
  { value: "待房主确认", label: { zh: "待房主确认", en: "Pending Owner", th: "รอเจ้าของยืนยัน" } },
  { value: "已与房主确认", label: { zh: "已与房主确认", en: "Owner Confirmed", th: "เจ้าของยืนยันแล้ว" } },
  { value: "已入住", label: { zh: "已入住", en: "Checked In", th: "เช็กอินแล้ว" } },
  { value: "已退房", label: { zh: "已退房", en: "Checked Out", th: "เช็กเอาต์แล้ว" } },
  { value: "已取消", label: { zh: "已取消", en: "Cancelled", th: "ยกเลิกแล้ว" } },
  { value: "", label: { zh: "未设置", en: "Unset", th: "ยังไม่ตั้งค่า" } },
];

const I18N = {
  zh: {
    loginTitle:"999.Rod Hotel Villa OS", loginSub:"酒店 / 别墅订单系统 · 云端同步 · 三语管理", account:"账号", password:"密码", enterSystem:"进入系统", ownerHint:"管理员：owner01 / owner02", staffHint:"员工：staff01 - staff04",
    navHome:"首页", navDashboard:"总控台", navOrders:"订单登记", navRecords:"订单中心", navAdmin:"系统后台", logout:"退出",
    pricingEyebrow:"Revenue Pricing", pricingTitle:"收益定价建议系统", pricingOnlySub:"首页只显示收益建议系统，快速输入预期到手收益，立即生成 6 个平台建议售价。", pricingSub:"输入预期到手收益，自动倒推各平台佣金后的建议售价。", pricingQuickTag:"快速收益建议", targetNet:"预期到手收益 THB / 晚", generatePricing:"生成价格建议", savePlan:"保存本次方案",
    dashboardEyebrow:"Control Center", dashboardTitle:"首页总控台", dashboardSub:"查看今日订单、待确认、预计收入，以及最近订单状态。", todayOrders:"今日订单", pendingConfirm:"待房主确认", todayRevenue:"今日预计收入", recentOrders:"最近订单", recentOrdersSub:"最近 5 条订单概览", quickSummary:"运营摘要", quickSummarySub:"帮助你快速判断当前订单状态",
    ordersEyebrow:"Booking Entry", orderFormTitle:"订单登记", orderEntrySub:"订单登记单独成页。仅平台来源必填，其他内容可后补。", cloudSyncTag:"Cloudflare D1 云端同步",
    projectName:"项目名称", unitType:"房型 / 别墅类型", platform:"平台来源", guestName:"客户姓名", guestContact:"联系电话 / Line / WhatsApp", nightlyRate:"每晚房价 THB", depositPaid:"押金 / 已支付 THB", paymentStatus:"付款状态", ownerConfirm:"是否与房主确认", stayDate:"入住 / 退房日期", stayDateSubSingle:"在同一个日期面板里选择入住与退房", pickDateRange:"选择入住与退房日期", pickDateRangeTitle:"选择入住与退房日期", nights:"晚/天", checkIn:"入住日期", checkOut:"退房日期", note:"备注", saveSync:"保存并同步", clear:"清空", clearRange:"清除日期", applyDateRange:"应用日期",
    confirmEyebrow:"Saved Successfully", confirmTitle:"订单保存成功", confirmSub:"订单已同步到云端。你可以返回订单登记继续录入，或查看订单中心。", cloudSaved:"云端同步完成", backOrders:"返回订单登记", goRecords:"查看订单中心",
    recordsEyebrow:"Booking Center", recordsTitle:"订单中心", recordsSub:"检索项目、客户、平台、入住状态；管理员可编辑或删除订单。", refresh:"刷新同步", recordsList:"订单列表", recordsListSub:"不同设备登录同一网站后，数据保持一致。",
    adminEyebrow:"Admin Only", adminTitle:"系统后台", adminSub:"后台入口独立右移显示，仅 owner01 / owner02 可见。", accountPermission:"账号权限", dataManage:"数据管理", dataManageSub:"导出云端订单；清空当前数据库订单。", exportJson:"导出 JSON", clearOrders:"清空全部订单", d1Sub:"需要在 Cloudflare Pages 绑定 D1 数据库，变量名必须叫 DB。", platformRate:"平台佣金体系",
    editOrder:"编辑订单", editOrderSub:"仅管理员可编辑订单，保存后自动同步 D1。", close:"关闭", saveChanges:"保存修改", cancel:"取消",
    searchPlaceholder:"搜索订单", noOrders:"暂无匹配订单", staffReadOnly:"员工只读", delete:"删除", edit:"编辑", action:"操作", confirmDelete:"确认删除这个订单？", onlyOwnerDelete:"只有管理员可以删除订单", saved:"订单已保存并同步", syncFailed:"同步失败：", cloudNotConnected:"云端未连接", cloudOk:"云端同步已连接 · D1", cloudFail:"云端未连接 · 请绑定 D1 数据库", cloudReadFail:"读取云端失败 · 使用本机缓存", saveApiFail:"D1 已连接 · 保存接口异常", deleteOk:"已删除并同步云端", clearConfirm:"确认清空全部云端订单？", clearOk:"云端订单已清空", savePlanOk:"价格方案已保存到本机浏览器", estimatedNet:"扣除佣金后约到手", commission:"平台佣金", notePlaceholder:"其他项目、客户要求、人数、是否含早餐、特殊备注等", editSaved:"订单修改已同步", editFailed:"修改失败：", actionDone:"操作完成", fieldUnset:"未填写", rangeHint:"先点入住日，再点退房日", summary1:"总订单数", summary2:"已确认订单", summary3:"待确认订单", summary4:"近7天预计收入", platformRequired:"请至少选择平台来源"
  },
  en: {
    loginTitle:"999.Rod Hotel Villa OS", loginSub:"Hotel / Villa booking system · Cloud sync · Trilingual console", account:"Account", password:"Password", enterSystem:"Enter system", ownerHint:"Owners: owner01 / owner02", staffHint:"Staff: staff01 - staff04",
    navHome:"Home", navDashboard:"Dashboard", navOrders:"New Booking", navRecords:"Booking Center", navAdmin:"Admin", logout:"Logout",
    pricingEyebrow:"Revenue Pricing", pricingTitle:"Revenue Pricing Advisor", pricingOnlySub:"The home page now only shows pricing recommendations. Enter a target net income and instantly get 6 suggested platform prices.", pricingSub:"Enter target net income and the system calculates suggested sell prices after platform commission.", pricingQuickTag:"Quick Revenue Advice", targetNet:"Target Net THB / Night", generatePricing:"Generate Prices", savePlan:"Save Plan",
    dashboardEyebrow:"Control Center", dashboardTitle:"Dashboard", dashboardSub:"View today’s orders, pending owner confirmations, estimated revenue and recent order status.", todayOrders:"Today Orders", pendingConfirm:"Pending Owner", todayRevenue:"Today Estimated Revenue", recentOrders:"Recent Orders", recentOrdersSub:"Latest 5 orders overview", quickSummary:"Quick Summary", quickSummarySub:"A fast snapshot of current booking operations",
    ordersEyebrow:"Booking Entry", orderFormTitle:"Booking Entry", orderEntrySub:"Booking entry is now a dedicated page. Only platform source is required; everything else can be filled later.", cloudSyncTag:"Cloudflare D1 Cloud Sync",
    projectName:"Project", unitType:"Room / Villa Type", platform:"Source", guestName:"Guest Name", guestContact:"Phone / Line / WhatsApp", nightlyRate:"Nightly Rate THB", depositPaid:"Deposit / Paid THB", paymentStatus:"Payment Status", ownerConfirm:"Owner Confirmation", stayDate:"Stay Dates", stayDateSubSingle:"Select check-in and check-out in the same date panel", pickDateRange:"Select check-in and check-out dates", pickDateRangeTitle:"Select Stay Dates", nights:"nights/days", checkIn:"Check-in", checkOut:"Check-out", note:"Notes", saveSync:"Save & Sync", clear:"Clear", clearRange:"Clear Dates", applyDateRange:"Apply Dates",
    confirmEyebrow:"Saved Successfully", confirmTitle:"Order Saved Successfully", confirmSub:"The order has been synced to the cloud. You can go back to booking entry or open the booking center.", cloudSaved:"Cloud Sync Complete", backOrders:"Back to Booking Entry", goRecords:"Open Booking Center",
    recordsEyebrow:"Booking Center", recordsTitle:"Booking Center", recordsSub:"Search by project, guest, platform and status. Owners can edit or delete orders.", refresh:"Refresh Sync", recordsList:"Booking List", recordsListSub:"Data stays synced across devices using the same website.",
    adminEyebrow:"Admin Only", adminTitle:"Admin Console", adminSub:"The admin entry is displayed separately on the right and is visible only to owner01 / owner02.", accountPermission:"Account Roles", dataManage:"Data Management", dataManageSub:"Export cloud orders or clear database orders.", exportJson:"Export JSON", clearOrders:"Clear All Orders", d1Sub:"Bind a Cloudflare D1 database to Pages. Variable name must be DB.", platformRate:"Platform Commission",
    editOrder:"Edit Order", editOrderSub:"Only owners can edit orders. Changes sync to D1 automatically.", close:"Close", saveChanges:"Save Changes", cancel:"Cancel",
    searchPlaceholder:"Search orders", noOrders:"No matching orders", staffReadOnly:"Staff read-only", delete:"Delete", edit:"Edit", action:"Action", confirmDelete:"Delete this order?", onlyOwnerDelete:"Only owners can delete orders", saved:"Order saved and synced", syncFailed:"Sync failed: ", cloudNotConnected:"Cloud not connected", cloudOk:"Cloud sync connected · D1", cloudFail:"Cloud offline · Bind D1 database", cloudReadFail:"Cloud read failed · using local cache", saveApiFail:"D1 connected · save API error", deleteOk:"Deleted and synced", clearConfirm:"Clear all cloud orders?", clearOk:"Cloud orders cleared", savePlanOk:"Pricing plan saved to this browser", estimatedNet:"Estimated net after commission", commission:"Commission", notePlaceholder:"Other project details, customer requests, guest count, breakfast, special notes, etc", editSaved:"Order changes synced", editFailed:"Update failed: ", actionDone:"Done", fieldUnset:"Not provided", rangeHint:"Click check-in first, then check-out", summary1:"Total orders", summary2:"Confirmed orders", summary3:"Pending owner", summary4:"Estimated revenue (7 days)", platformRequired:"Please select a platform source"
  },
  th: {
    loginTitle:"999.Rod Hotel Villa OS", loginSub:"ระบบจองโรงแรม / วิลล่า · ซิงก์คลาวด์ · 3 ภาษา", account:"บัญชี", password:"รหัสผ่าน", enterSystem:"เข้าสู่ระบบ", ownerHint:"ผู้ดูแล: owner01 / owner02", staffHint:"พนักงาน: staff01 - staff04",
    navHome:"หน้าแรก", navDashboard:"แดชบอร์ด", navOrders:"บันทึกออเดอร์", navRecords:"ศูนย์ออเดอร์", navAdmin:"หลังบ้าน", logout:"ออก",
    pricingEyebrow:"Revenue Pricing", pricingTitle:"ระบบแนะนำราคา", pricingOnlySub:"หน้าแรกแสดงเฉพาะระบบแนะนำราคา ใส่รายได้สุทธิที่ต้องการ แล้วได้ราคาแนะนำ 6 แพลตฟอร์มทันที", pricingSub:"ใส่รายได้สุทธิที่ต้องการ ระบบจะคำนวณราคาขายหลังหักค่าคอมมิชชั่นแพลตฟอร์ม", pricingQuickTag:"แนะนำรายได้ด่วน", targetNet:"รายได้สุทธิ THB / คืน", generatePricing:"สร้างราคา", savePlan:"บันทึกแผน",
    dashboardEyebrow:"Control Center", dashboardTitle:"แดชบอร์ดหลัก", dashboardSub:"ดูออเดอร์วันนี้ รายการรอยืนยัน รายได้โดยประมาณ และสถานะออเดอร์ล่าสุด", todayOrders:"ออเดอร์วันนี้", pendingConfirm:"รอเจ้าของยืนยัน", todayRevenue:"รายได้วันนี้โดยประมาณ", recentOrders:"ออเดอร์ล่าสุด", recentOrdersSub:"ภาพรวม 5 ออเดอร์ล่าสุด", quickSummary:"สรุปการดำเนินงาน", quickSummarySub:"ช่วยดูภาพรวมการจองอย่างรวดเร็ว",
    ordersEyebrow:"Booking Entry", orderFormTitle:"บันทึกออเดอร์", orderEntrySub:"แยกหน้าบันทึกออเดอร์เป็นอีกหน้า โดยบังคับแค่แหล่งที่มา ส่วนอื่นค่อยกรอกทีหลังได้", cloudSyncTag:"ซิงก์ Cloudflare D1",
    projectName:"ชื่อโปรเจกต์", unitType:"ประเภทห้อง / วิลล่า", platform:"แหล่งที่มา", guestName:"ชื่อลูกค้า", guestContact:"โทร / Line / WhatsApp", nightlyRate:"ราคาต่อคืน THB", depositPaid:"มัดจำ / ชำระแล้ว THB", paymentStatus:"สถานะชำระเงิน", ownerConfirm:"ยืนยันกับเจ้าของแล้วหรือยัง", stayDate:"วันเข้าพัก / ออก", stayDateSubSingle:"เลือกวันเช็กอินและเช็กเอาต์ในแผงวันที่เดียวกัน", pickDateRange:"เลือกวันเช็กอินและเช็กเอาต์", pickDateRangeTitle:"เลือกวันเข้าพัก", nights:"คืน/วัน", checkIn:"เช็กอิน", checkOut:"เช็กเอาต์", note:"หมายเหตุ", saveSync:"บันทึกและซิงก์", clear:"ล้าง", clearRange:"ล้างวันที่", applyDateRange:"ยืนยันวันที่",
    confirmEyebrow:"Saved Successfully", confirmTitle:"บันทึกออเดอร์สำเร็จ", confirmSub:"ออเดอร์ถูกซิงก์ขึ้นคลาวด์แล้ว คุณสามารถกลับไปหน้าบันทึกออเดอร์ หรือเปิดศูนย์ออเดอร์ได้", cloudSaved:"ซิงก์คลาวด์เสร็จสิ้น", backOrders:"กลับหน้าบันทึกออเดอร์", goRecords:"ไปศูนย์ออเดอร์",
    recordsEyebrow:"Booking Center", recordsTitle:"ศูนย์ออเดอร์", recordsSub:"ค้นหาตามโปรเจกต์ ลูกค้า แพลตฟอร์ม และสถานะ ผู้ดูแลสามารถแก้ไขหรือลบได้", refresh:"รีเฟรช", recordsList:"รายการออเดอร์", recordsListSub:"ข้อมูลซิงก์กันทุกอุปกรณ์เมื่อใช้เว็บไซต์เดียวกัน",
    adminEyebrow:"Admin Only", adminTitle:"หลังบ้าน", adminSub:"ปุ่มหลังบ้านถูกแยกไปทางขวาและเห็นได้เฉพาะ owner01 / owner02", accountPermission:"สิทธิ์บัญชี", dataManage:"จัดการข้อมูล", dataManageSub:"ส่งออกออเดอร์คลาวด์ หรือล้างฐานข้อมูล", exportJson:"ส่งออก JSON", clearOrders:"ล้างออเดอร์ทั้งหมด", d1Sub:"ต้องผูก Cloudflare D1 กับ Pages โดยใช้ชื่อตัวแปร DB", platformRate:"ค่าคอมมิชชั่นแพลตฟอร์ม",
    editOrder:"แก้ไขออเดอร์", editOrderSub:"เฉพาะผู้ดูแลเท่านั้นที่แก้ไขออเดอร์ได้ และจะซิงก์เข้า D1 อัตโนมัติ", close:"ปิด", saveChanges:"บันทึกการแก้ไข", cancel:"ยกเลิก",
    searchPlaceholder:"ค้นหาออเดอร์", noOrders:"ไม่พบออเดอร์", staffReadOnly:"พนักงานดูได้อย่างเดียว", delete:"ลบ", edit:"แก้ไข", action:"จัดการ", confirmDelete:"ยืนยันลบออเดอร์นี้?", onlyOwnerDelete:"เฉพาะผู้ดูแลจึงลบได้", saved:"บันทึกและซิงก์แล้ว", syncFailed:"ซิงก์ล้มเหลว: ", cloudNotConnected:"ยังไม่เชื่อมคลาวด์", cloudOk:"เชื่อมต่อคลาวด์แล้ว · D1", cloudFail:"คลาวด์ไม่เชื่อม · กรุณาผูก D1", cloudReadFail:"อ่านคลาวด์ล้มเหลว · ใช้แคชในเครื่อง", saveApiFail:"เชื่อม D1 แล้ว · API บันทึกผิดพลาด", deleteOk:"ลบและซิงก์แล้ว", clearConfirm:"ล้างออเดอร์ทั้งหมดบนคลาวด์?", clearOk:"ล้างออเดอร์คลาวด์แล้ว", savePlanOk:"บันทึกแผนราคาไว้ในเบราว์เซอร์แล้ว", estimatedNet:"สุทธิหลังหักค่าคอมมิชชั่น", commission:"ค่าคอมมิชชั่น", notePlaceholder:"รายละเอียดเพิ่มเติม ความต้องการลูกค้า จำนวนผู้เข้าพัก อาหารเช้า หรือหมายเหตุพิเศษ", editSaved:"ซิงก์การแก้ไขเรียบร้อย", editFailed:"แก้ไขไม่สำเร็จ: ", actionDone:"เสร็จสิ้น", fieldUnset:"ยังไม่กรอก", rangeHint:"เลือกวันเช็กอินก่อน แล้วเลือกวันเช็กเอาต์", summary1:"จำนวนออเดอร์ทั้งหมด", summary2:"ออเดอร์ยืนยันแล้ว", summary3:"รอเจ้าของยืนยัน", summary4:"รายได้ประมาณการ 7 วัน", platformRequired:"กรุณาเลือกแหล่งที่มาอย่างน้อย 1 รายการ"
  }
};

let currentLang = localStorage.getItem("hotel_lang") || "zh";
let currentUser = JSON.parse(localStorage.getItem("hotel_current_user") || "null");
let orders = JSON.parse(localStorage.getItem("hotel_orders_cache") || "[]");
let lastPricing = JSON.parse(localStorage.getItem("hotel_last_pricing_v6") || "null");
let apiOnline = false;
let lastSavedOrder = JSON.parse(sessionStorage.getItem("hotel_last_saved_order") || "null");
let editingOrderId = null;
let rangeAnchor = startOfMonth(new Date());
let rangeDraft = { start: null, end: null };

const $ = (id) => document.getElementById(id);
const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || I18N.zh[key] || key;
const labelOf = (item) => item.label?.[currentLang] || item.label?.zh || item.value;
const money = (n) => "฿" + Number(n || 0).toLocaleString("en-US", { maximumFractionDigits: 0 });

async function api(path, options = {}) {
  const res = await fetch(path, { headers: { "Content-Type": "application/json", ...(options.headers || {}) }, ...options });
  const text = await res.text();
  let data = {};
  try { data = text ? JSON.parse(text) : {}; } catch (err) { data = { error: text || res.statusText || "Non-JSON response" }; }
  if (!res.ok || data.ok === false) {
    const detail = data.error || res.statusText || "API request failed";
    throw new Error(`HTTP ${res.status} ${options.method || "GET"} ${path} · ${detail}`);
  }
  return data;
}

function startOfMonth(d) { return new Date(d.getFullYear(), d.getMonth(), 1); }
function toISO(date) {
  if (!date) return "";
  if (typeof date === "string") return date;
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
function parseISO(value) {
  if (!value) return null;
  const [y, m, d] = String(value).split("-").map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
}
function sameDay(a, b) { return a && b && toISO(a) === toISO(b); }
function betweenDates(date, start, end) { return date && start && end && date > start && date < end; }
function nightsBetween(a, b) {
  const one = parseISO(a), two = parseISO(b);
  if (!one || !two) return 0;
  const diff = Math.ceil((two - one) / (1000 * 60 * 60 * 24));
  // v12: 用户反馈入住/退房日期显示少一天；这里改为包含入住日与退房日的计数。
  // 例如 1号入住、2号退房，显示/计费为 2 天；同一天选择则显示 1 天。
  return diff >= 0 ? diff + 1 : 0;
}
function formatRange(ci, co) {
  if (!ci && !co) return t("pickDateRange");
  if (ci && co) return `${ci} → ${co}`;
  return ci || co || t("pickDateRange");
}
function platformName(key, fallback) { return key === "referral" ? (currentLang === "th" ? "แนะนำต่อ" : currentLang === "en" ? "Referral" : "转介绍") : fallback; }
function escapeHtml(str) { return String(str ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[m])); }
function maybe(value) { return value ? escapeHtml(value) : t("fieldUnset"); }

function optionHtml(items, currentValue = "", includeFilter = false) {
  return items.filter(item => includeFilter || !item.filterOnly).map(item => `<option value="${escapeHtml(item.value)}" ${item.value === currentValue ? "selected" : ""}>${escapeHtml(labelOf(item))}</option>`).join("");
}
function renderSelect(selectId, items, currentValue = "", includeFilter = false) {
  const el = $(selectId); if (el) el.innerHTML = optionHtml(items, currentValue || el.value || "", includeFilter);
}
function renderRoomByProject(projectSelectId, roomSelectId, currentValue = "") {
  const project = $(projectSelectId).value;
  const rooms = ROOM_TYPES[project] || ROOM_TYPES["其他"];
  const valid = rooms.some(r => r.value === currentValue) ? currentValue : rooms[0].value;
  renderSelect(roomSelectId, rooms, valid);
}
function renderDynamicSelects() {
  renderSelect("projectName", PROJECT_OPTIONS, $("projectName")?.value || "LK CRYSTAL");
  renderRoomByProject("projectName", "roomType", $("roomType")?.value || "");
  renderSelect("platform", PLATFORM_OPTIONS, $("platform")?.value || "Facebook");
  renderSelect("paymentStatus", PAYMENT_OPTIONS, $("paymentStatus")?.value || "");
  renderSelect("orderStatus", STATUS_OPTIONS.filter(x => !x.filterOnly), $("orderStatus")?.value || "");
  renderSelect("filterStatus", STATUS_OPTIONS, $("filterStatus")?.value || "", true);
  if ($("note")) $("note").placeholder = t("notePlaceholder");
  if ($("searchOrder")) $("searchOrder").placeholder = t("searchPlaceholder");

  renderSelect("editProjectName", PROJECT_OPTIONS, $("editProjectName")?.value || "LK CRYSTAL");
  renderRoomByProject("editProjectName", "editRoomType", $("editRoomType")?.value || "");
  renderSelect("editPlatform", PLATFORM_OPTIONS, $("editPlatform")?.value || "Facebook");
  renderSelect("editPaymentStatus", PAYMENT_OPTIONS, $("editPaymentStatus")?.value || "");
  renderSelect("editOrderStatus", STATUS_OPTIONS.filter(x => !x.filterOnly), $("editOrderStatus")?.value || "");
}
function displayStatus(value) {
  const item = STATUS_OPTIONS.find(x => x.value === value && !x.filterOnly);
  return item ? labelOf(item) : (value || t("fieldUnset"));
}
function displayPayment(value) {
  const item = PAYMENT_OPTIONS.find(x => x.value === value);
  return item ? labelOf(item) : (value || t("fieldUnset"));
}
function displayPlatform(value) {
  const item = PLATFORM_OPTIONS.find(x => x.value === value);
  return item ? labelOf(item) : (value || t("fieldUnset"));
}
function displayRoom(project, value) {
  const item = (ROOM_TYPES[project] || []).find(x => x.value === value);
  return item ? labelOf(item) : (value || t("fieldUnset"));
}

function applyLang() {
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : currentLang === "th" ? "th" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll(".lang-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.lang === currentLang));
  renderDynamicSelects();
  $("loginError").textContent = "";
  $("stayRangeDisplay").textContent = formatRange($("checkIn").value, $("checkOut").value);
  if (currentUser) {
    $("userBadge").textContent = `${currentUser.name} · ${currentUser.role === "owner" ? (currentLang === "th" ? "ผู้ดูแล" : currentLang === "en" ? "Owner" : "管理员") : (currentLang === "th" ? "พนักงาน" : currentLang === "en" ? "Staff" : "员工")}`;
  }
  renderAll();
}
function setLang(lang) { currentLang = lang; localStorage.setItem("hotel_lang", lang); applyLang(); }
function setSync(status, textKeyOrText, raw = false) {
  const el = $("syncBadge"); if (!el) return;
  el.className = "sync-badge " + status; el.textContent = raw ? textKeyOrText : t(textKeyOrText);
}

async function checkApi() {
  try { await api("/api/health"); apiOnline = true; setSync("ok", "cloudOk"); return true; }
  catch (err) { apiOnline = false; setSync("bad", "cloudFail"); return false; }
}
function normalizeOrder(o) {
  return {
    ...o,
    projectName: o.projectName || o.project_name || (o.roomNo && ["LK CRYSTAL","POOLVILLA'J","其他"].includes(o.roomNo) ? o.roomNo : "LK CRYSTAL"),
    roomType: o.roomType || o.room_type || "",
    roomNo: o.roomNo || o.room_no || "",
    platform: o.platform || "",
    guestName: o.guestName || o.guest_name || "",
    guestContact: o.guestContact || o.guest_contact || "",
    checkIn: o.checkIn || o.check_in || "",
    checkOut: o.checkOut || o.check_out || "",
    paymentStatus: o.paymentStatus || o.payment_status || "",
    orderStatus: o.orderStatus || o.order_status || "",
    note: o.note || "",
    nightlyRate: Number(o.nightlyRate || o.nightly_rate || 0),
    deposit: Number(o.deposit || 0),
    createdAt: o.createdAt || o.created_at || new Date().toISOString(),
  };
}
async function loadOrders() {
  if (!currentUser) return;
  const ok = await checkApi();
  if (!ok) { orders = JSON.parse(localStorage.getItem("hotel_orders_cache") || "[]"); renderAll(); return; }
  try {
    const data = await api("/api/orders");
    orders = (data.orders || []).map(normalizeOrder);
    localStorage.setItem("hotel_orders_cache", JSON.stringify(orders));
    renderAll();
  } catch (err) {
    setSync("warn", "cloudReadFail");
    orders = JSON.parse(localStorage.getItem("hotel_orders_cache") || "[]");
    renderAll();
  }
}
async function createOrderCloud(order) { if (!apiOnline) throw new Error(t("cloudNotConnected")); const data = await api("/api/orders", { method: "POST", body: JSON.stringify(order) }); return normalizeOrder(data.order); }
async function deleteOrderCloud(id) { if (!apiOnline) throw new Error(t("cloudNotConnected")); return api(`/api/orders/${encodeURIComponent(id)}`, { method: "DELETE" }); }
async function updateOrderCloud(id, order) { if (!apiOnline) throw new Error(t("cloudNotConnected")); const data = await api(`/api/orders/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(order) }); return normalizeOrder(data.order); }
async function clearOrdersCloud() { if (!apiOnline) throw new Error(t("cloudNotConnected")); return api("/api/orders/clear", { method: "POST" }); }

function uid() { return "ORD-" + Date.now().toString(36).toUpperCase(); }
function login(user) {
  currentUser = { username: user.username, role: user.role, name: user.name };
  localStorage.setItem("hotel_current_user", JSON.stringify(currentUser));
  $("loginPage").classList.add("hidden");
  $("appPage").classList.remove("hidden");
  document.querySelectorAll(".owner-only").forEach(el => el.style.display = currentUser.role === "owner" ? "" : "none");
  switchPage(lastSavedOrder ? "confirm" : "home");
  applyLang();
  loadOrders();
}
function logout() {
  currentUser = null; localStorage.removeItem("hotel_current_user");
  $("appPage").classList.add("hidden"); $("loginPage").classList.remove("hidden");
}
function switchPage(page) {
  if (page === "admin" && currentUser?.role !== "owner") return;
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  $(page).classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.page === page));
}
function statusClass(s) {
  if (s === "已与房主确认") return "confirmed";
  if (s === "已入住") return "in";
  if (s === "已退房") return "out";
  if (s === "已取消") return "cancel";
  return "booked";
}
function projectClass(p) { if (p === "POOLVILLA'J") return "project-plj"; if (p === "其他") return "project-other"; return "project-lk"; }
function calcTotal(order) { return nightsBetween(order.checkIn, order.checkOut) * Number(order.nightlyRate || 0) + Number(order.deposit || 0); }

function renderDashboardMetrics() {
  const today = new Date().toISOString().slice(0, 10);
  const todayOrders = orders.filter(o => (o.createdAt || "").slice(0, 10) === today);
  if ($("statTodayOrders")) $("statTodayOrders").textContent = todayOrders.length;
  if ($("statTodayRevenue")) $("statTodayRevenue").textContent = money(todayOrders.reduce((s, o) => s + calcTotal(o), 0));
  if ($("statPending")) $("statPending").textContent = orders.filter(o => o.orderStatus === "待房主确认").length;
}
function renderRecentOrders() {
  const wrap = $("recentOrdersList"); if (!wrap) return;
  const list = orders.slice(0, 5);
  wrap.innerHTML = list.length ? list.map(o => `
    <div class="list-item">
      <strong>${escapeHtml(o.projectName)} · ${escapeHtml(displayPlatform(o.platform))}</strong>
      <div>${maybe(o.guestName)} · ${formatRange(o.checkIn, o.checkOut)}</div>
      <small class="muted">${displayStatus(o.orderStatus)} · ${money(calcTotal(o))}</small>
    </div>`).join("") : `<div class="empty-state">${t("noOrders")}</div>`;
}
function renderSummaryCards() {
  const wrap = $("summaryCards"); if (!wrap) return;
  const sevenAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const recent = orders.filter(o => new Date(o.createdAt).getTime() >= sevenAgo);
  const items = [
    [t("summary1"), orders.length],
    [t("summary2"), orders.filter(o => o.orderStatus === "已与房主确认").length],
    [t("summary3"), orders.filter(o => o.orderStatus === "待房主确认").length],
    [t("summary4"), money(recent.reduce((s, o) => s + calcTotal(o), 0))],
  ];
  wrap.innerHTML = items.map(([title, value]) => `<div class="summary-item"><small class="muted">${escapeHtml(title)}</small><strong>${escapeHtml(String(value))}</strong></div>`).join("");
}
function renderConfirmCard() {
  const wrap = $("confirmCard"); if (!wrap) return;
  if (!lastSavedOrder) { wrap.innerHTML = `<div class="empty-state">${t("noOrders")}</div>`; return; }
  const o = lastSavedOrder;
  wrap.innerHTML = `
    <div class="confirm-item"><span>${t("projectName")}</span><strong>${maybe(o.projectName)}</strong></div>
    <div class="confirm-item"><span>${t("unitType")}</span><strong>${maybe(displayRoom(o.projectName, o.roomType))}</strong></div>
    <div class="confirm-item"><span>${t("platform")}</span><strong>${maybe(displayPlatform(o.platform))}</strong></div>
    <div class="confirm-item"><span>${t("guestName")}</span><strong>${maybe(o.guestName)}</strong></div>
    <div class="confirm-item"><span>${t("stayDate")}</span><strong>${formatRange(o.checkIn, o.checkOut)}</strong></div>
    <div class="confirm-item"><span>${t("nightlyRate")}</span><strong>${money(o.nightlyRate)}</strong></div>
    <div class="confirm-item"><span>${t("depositPaid")}</span><strong>${money(o.deposit)}</strong></div>
    <div class="confirm-item"><span>${t("paymentStatus")}</span><strong>${maybe(displayPayment(o.paymentStatus))}</strong></div>
    <div class="confirm-item"><span>${t("ownerConfirm")}</span><strong>${maybe(displayStatus(o.orderStatus))}</strong></div>`;
}
function renderOrdersTable() {
  const q = ($("searchOrder")?.value || "").toLowerCase();
  const fs = $("filterStatus")?.value || "";
  const list = orders.filter(o => {
    const text = [o.id, o.projectName, o.guestName, o.guestContact, o.platform, o.roomType, o.orderStatus].join(" ").toLowerCase();
    return (!q || text.includes(q)) && (!fs || o.orderStatus === fs);
  });
  if (!$("ordersTable")) return;
  if (!list.length) { $("ordersTable").innerHTML = `<div class="empty-state">${t("noOrders")}</div>`; return; }
  $("ordersTable").innerHTML = `
    <table>
      <thead><tr>
        <th>${t("projectName")}</th><th>${t("guestName")}</th><th>${t("platform")}</th><th>${t("stayDate")}</th><th>${t("depositPaid")}</th><th>${t("ownerConfirm")}</th><th>${t("note")}</th><th>${t("action")}</th>
      </tr></thead>
      <tbody>
        ${list.map(o => `
          <tr>
            <td><span class="project-badge ${projectClass(o.projectName)}">${escapeHtml(o.projectName)}</span><br><strong>${maybe(displayRoom(o.projectName, o.roomType))}</strong><br><small class="muted">${escapeHtml(o.id)}</small></td>
            <td><strong>${maybe(o.guestName)}</strong><br><small>${maybe(o.guestContact)}</small></td>
            <td>${maybe(displayPlatform(o.platform))}<br><small>${new Date(o.createdAt).toLocaleString()}</small></td>
            <td>${formatRange(o.checkIn, o.checkOut)}<br><small>${nightsBetween(o.checkIn, o.checkOut)} ${t("nights")}</small></td>
            <td><strong>${money(calcTotal(o))}</strong><br><small>${t("nightlyRate")} ${money(o.nightlyRate)} / ${t("depositPaid")} ${money(o.deposit)}</small><br><span class="status confirmed">${escapeHtml(displayPayment(o.paymentStatus || ""))}</span></td>
            <td><span class="status ${statusClass(o.orderStatus)}">${escapeHtml(displayStatus(o.orderStatus || ""))}</span></td>
            <td>${maybe(o.note)}</td>
            <td>${currentUser?.role === "owner" ? `<div class="form-actions"><button class="btn small" onclick="openEdit('${o.id}')">${t("edit")}</button><button class="btn danger small" onclick="deleteOrder('${o.id}')">${t("delete")}</button></div>` : `<small class="muted">${t("staffReadOnly")}</small>`}</td>
          </tr>`).join("")}
      </tbody>
    </table>`;
}
function renderAccounts() {
  if (!$("accountList")) return;
  $("accountList").innerHTML = USERS.map(u => `
    <div class="account-row"><span>${u.username}</span><strong>${u.role === "owner" ? (currentLang === "th" ? "ผู้ดูแล" : currentLang === "en" ? "Owner" : "管理员") : (currentLang === "th" ? "พนักงาน" : currentLang === "en" ? "Staff" : "员工")}</strong></div>`).join("");
  $("rateList").innerHTML = PLATFORM_RULES.map(r => `<li><span>${platformName(r.key, r.name)}</span><strong>${Math.round(r.commission * 100)}%</strong></li>`).join("");
}
function generatePricing() {
  const targetNet = Number($("targetNet").value || 0);
  const results = PLATFORM_RULES.map(rule => {
    const gross = targetNet / (1 - rule.commission);
    const suggested = Math.ceil(gross / 10) * 10;
    const afterFee = suggested * (1 - rule.commission);
    return { ...rule, suggested, afterFee };
  }).sort((a, b) => b.suggested - a.suggested);
  $("pricingResult").innerHTML = results.map(r => `
    <div class="price-card">
      <h4>${platformName(r.key, r.name)}</h4>
      <small>${t("commission")}：${Math.round(r.commission * 100)}%</small>
      <strong>${money(r.suggested)}</strong>
      <small>${t("estimatedNet")}：${money(r.afterFee)}</small>
    </div>`).join("");
  lastPricing = { targetNet, results, createdAt: new Date().toISOString() };
  return lastPricing;
}
function renderPricingIfAny() {
  if (!$("pricingResult")) return;
  if (lastPricing?.results) {
    $("pricingResult").innerHTML = lastPricing.results.map(r => `
      <div class="price-card"><h4>${platformName(r.key, r.name)}</h4><small>${t("commission")}：${Math.round(r.commission * 100)}%</small><strong>${money(r.suggested)}</strong><small>${t("estimatedNet")}：${money(r.afterFee)}</small></div>`).join("");
  } else generatePricing();
}
function renderAll() {
  renderDashboardMetrics(); renderRecentOrders(); renderSummaryCards(); renderPricingIfAny(); renderOrdersTable(); renderAccounts(); renderConfirmCard(); updateStayDisplay();
}

function updateStayDisplay() {
  const ci = $("checkIn").value, co = $("checkOut").value;
  $("stayRangeDisplay").textContent = formatRange(ci, co);
  $("nightCount").textContent = nightsBetween(ci, co);
}
function openRangeDialog() {
  rangeDraft = { start: parseISO($("checkIn").value), end: parseISO($("checkOut").value) };
  if (rangeDraft.start) rangeAnchor = startOfMonth(rangeDraft.start);
  renderRangeDialog();
  $("dateRangeDialog").showModal();
}
function closeRangeDialog() { $("dateRangeDialog").close(); }
function selectRangeDate(date) {
  if (!rangeDraft.start || (rangeDraft.start && rangeDraft.end)) { rangeDraft = { start: date, end: null }; }
  else if (date < rangeDraft.start) { rangeDraft = { start: date, end: rangeDraft.start }; }
  else if (sameDay(date, rangeDraft.start)) { rangeDraft = { start: date, end: null }; }
  else { rangeDraft.end = date; }
  renderRangeDialog();
}
function renderRangeDialog() {
  const preview = !rangeDraft.start ? t("rangeHint") : formatRange(toISO(rangeDraft.start), toISO(rangeDraft.end));
  $("rangePreview").textContent = preview;
  $("rangeMonthLabel").textContent = `${rangeAnchor.getFullYear()}-${String(rangeAnchor.getMonth() + 1).padStart(2, "0")}`;
  const months = [new Date(rangeAnchor.getFullYear(), rangeAnchor.getMonth(), 1), new Date(rangeAnchor.getFullYear(), rangeAnchor.getMonth() + 1, 1)];
  const weekLabels = currentLang === "th" ? ["อา","จ","อ","พ","พฤ","ศ","ส"] : currentLang === "en" ? ["Su","Mo","Tu","We","Th","Fr","Sa"] : ["日","一","二","三","四","五","六"];
  $("calendarMonths").innerHTML = months.map(month => {
    const year = month.getFullYear(), mo = month.getMonth();
    const firstDay = new Date(year, mo, 1);
    const lastDate = new Date(year, mo + 1, 0).getDate();
    const startOffset = firstDay.getDay();
    const days = [];
    for (let i = 0; i < startOffset; i++) days.push('<div class="day-cell muted-day"></div>');
    for (let day = 1; day <= lastDate; day++) {
      const date = new Date(year, mo, day);
      const cls = ["day-cell"];
      if (sameDay(date, rangeDraft.start)) cls.push("active-start");
      if (sameDay(date, rangeDraft.end)) cls.push("active-end");
      if (betweenDates(date, rangeDraft.start, rangeDraft.end)) cls.push("in-range");
      days.push(`<button type="button" class="${cls.join(" ")}" data-date="${toISO(date)}">${day}</button>`);
    }
    const title = month.toLocaleString(currentLang === "zh" ? "zh-CN" : currentLang === "th" ? "th-TH" : "en-US", { year: "numeric", month: "long" });
    return `<div class="month-box"><div class="month-title">${title}</div><div class="weekdays">${weekLabels.map(w => `<span>${w}</span>`).join("")}</div><div class="day-grid">${days.join("")}</div></div>`;
  }).join("");
  $("calendarMonths").querySelectorAll("[data-date]").forEach(btn => btn.addEventListener("click", () => selectRangeDate(parseISO(btn.dataset.date))));
}
function applyRange() {
  $("checkIn").value = toISO(rangeDraft.start);
  $("checkOut").value = toISO(rangeDraft.end);
  updateStayDisplay();
  closeRangeDialog();
}
function clearRange() { rangeDraft = { start: null, end: null }; $("checkIn").value = ""; $("checkOut").value = ""; updateStayDisplay(); renderRangeDialog(); }

window.deleteOrder = async function(id) {
  if (currentUser?.role !== "owner") return alert(t("onlyOwnerDelete"));
  if (!confirm(t("confirmDelete"))) return;
  try { await deleteOrderCloud(id); orders = orders.filter(o => o.id !== id); localStorage.setItem("hotel_orders_cache", JSON.stringify(orders)); renderAll(); setSync("ok", "deleteOk"); }
  catch (err) { alert(t("syncFailed") + err.message); }
};
window.openEdit = function(id) {
  if (currentUser?.role !== "owner") return alert(t("onlyOwnerDelete"));
  const o = orders.find(x => x.id === id); if (!o) return;
  editingOrderId = id;
  $("editProjectName").value = o.projectName; renderRoomByProject("editProjectName", "editRoomType", o.roomType);
  $("editPlatform").value = o.platform || "Facebook"; $("editGuestName").value = o.guestName || ""; $("editGuestContact").value = o.guestContact || "";
  $("editNightlyRate").value = o.nightlyRate || 0; $("editDeposit").value = o.deposit || 0; $("editPaymentStatus").value = o.paymentStatus || ""; $("editOrderStatus").value = o.orderStatus || "";
  $("editCheckIn").value = o.checkIn || ""; $("editCheckOut").value = o.checkOut || ""; $("editNote").value = o.note || "";
  $("editDialog").showModal();
};
function closeEdit() { $("editDialog").close(); editingOrderId = null; }
async function saveEdit() {
  if (!editingOrderId) return;
  if (!$("editPlatform").value) return alert(t("platformRequired"));
  const payload = {
    projectName: $("editProjectName").value,
    roomType: $("editRoomType").value,
    roomNo: $("editProjectName").value,
    platform: $("editPlatform").value,
    guestName: $("editGuestName").value.trim(),
    guestContact: $("editGuestContact").value.trim(),
    nightlyRate: Number($("editNightlyRate").value || 0),
    deposit: Number($("editDeposit").value || 0),
    paymentStatus: $("editPaymentStatus").value,
    orderStatus: $("editOrderStatus").value,
    checkIn: $("editCheckIn").value,
    checkOut: $("editCheckOut").value,
    note: $("editNote").value.trim(),
  };
  try { const updated = await updateOrderCloud(editingOrderId, payload); orders = orders.map(o => o.id === editingOrderId ? { ...o, ...updated } : o); localStorage.setItem("hotel_orders_cache", JSON.stringify(orders)); renderAll(); closeEdit(); setSync("ok", "editSaved"); alert(t("editSaved")); }
  catch (err) { alert(t("editFailed") + err.message); }
}

document.querySelectorAll(".lang-btn").forEach(btn => btn.addEventListener("click", () => setLang(btn.dataset.lang)));
$("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const u = $("username").value.trim(), p = $("password").value.trim();
  const user = USERS.find(x => x.username === u && x.password === p);
  if (!user) { $("loginError").textContent = t("loginError"); return; }
  $("loginError").textContent = ""; login(user);
});
$("logoutBtn").addEventListener("click", logout);
document.querySelectorAll(".nav-btn").forEach(btn => btn.addEventListener("click", () => switchPage(btn.dataset.page)));
document.querySelectorAll(".admin-entry").forEach(btn => btn.addEventListener("click", () => switchPage(btn.dataset.page)));
$("projectName").addEventListener("change", () => renderRoomByProject("projectName", "roomType", ""));
$("editProjectName").addEventListener("change", () => renderRoomByProject("editProjectName", "editRoomType", ""));
$("openDateRangeBtn").addEventListener("click", openRangeDialog);
$("closeRangeBtn").addEventListener("click", closeRangeDialog);
$("clearRangeBtn").addEventListener("click", clearRange);
$("applyRangeBtn").addEventListener("click", applyRange);
$("prevMonthBtn").addEventListener("click", () => { rangeAnchor = new Date(rangeAnchor.getFullYear(), rangeAnchor.getMonth() - 1, 1); renderRangeDialog(); });
$("nextMonthBtn").addEventListener("click", () => { rangeAnchor = new Date(rangeAnchor.getFullYear(), rangeAnchor.getMonth() + 1, 1); renderRangeDialog(); });

$("orderForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!$("platform").value) return alert(t("platformRequired"));
  const order = {
    id: uid(),
    projectName: $("projectName").value,
    guestName: $("guestName").value.trim(),
    guestContact: $("guestContact").value.trim(),
    platform: $("platform").value,
    roomType: $("roomType").value,
    roomNo: $("projectName").value,
    checkIn: $("checkIn").value,
    checkOut: $("checkOut").value,
    nightlyRate: Number($("nightlyRate").value || 0),
    deposit: Number($("deposit").value || 0),
    paymentStatus: $("paymentStatus").value,
    orderStatus: $("orderStatus").value,
    note: $("note").value.trim(),
    createdBy: currentUser?.username || "unknown",
    createdAt: new Date().toISOString(),
  };
  try {
    const saved = await createOrderCloud(order);
    orders.unshift(saved); localStorage.setItem("hotel_orders_cache", JSON.stringify(orders));
    lastSavedOrder = saved; sessionStorage.setItem("hotel_last_saved_order", JSON.stringify(saved));
    renderAll(); $("orderForm").reset(); renderDynamicSelects(); clearRange(); setSync("ok", "saved"); switchPage("confirm");
  } catch (err) { alert(t("syncFailed") + err.message); setSync("warn", "saveApiFail"); }
});
$("resetFormBtn").addEventListener("click", () => { $("orderForm").reset(); renderDynamicSelects(); clearRange(); });
$("pricingForm").addEventListener("submit", (e) => { e.preventDefault(); generatePricing(); });
$("savePricingBtn").addEventListener("click", () => { const data = generatePricing(); localStorage.setItem("hotel_last_pricing_v6", JSON.stringify(data)); alert(t("savePlanOk")); });
$("refreshBtn").addEventListener("click", loadOrders);
$("searchOrder").addEventListener("input", renderOrdersTable);
$("filterStatus").addEventListener("change", renderOrdersTable);
$("exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify({ orders, exportedAt: new Date().toISOString() }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "999rod-hotel-villa-orders-v6.json"; a.click(); URL.revokeObjectURL(url);
});
$("clearDataBtn").addEventListener("click", async () => {
  if (currentUser?.role !== "owner") return alert(t("onlyOwnerDelete"));
  if (!confirm(t("clearConfirm"))) return;
  try { await clearOrdersCloud(); orders = []; localStorage.setItem("hotel_orders_cache", JSON.stringify(orders)); renderAll(); setSync("ok", "clearOk"); }
  catch (err) { alert(t("syncFailed") + err.message); }
});
$("goOrdersBtn").addEventListener("click", () => switchPage("orders"));
$("goRecordsBtn").addEventListener("click", () => switchPage("records"));
$("closeEditBtn").addEventListener("click", closeEdit);
$("cancelEditBtn").addEventListener("click", closeEdit);
$("saveEditBtn").addEventListener("click", saveEdit);

renderDynamicSelects();
applyLang();
if (currentUser) login(USERS.find(u => u.username === currentUser.username) || USERS[0]);
