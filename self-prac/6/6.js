/*ข้อ 6 — Date/Time: แสดงวันที่ปัจจุบัน
❓ โจทย์:

ให้แสดงวันที่ปัจจุบันในรูปแบบ
YYYY-MM-DD

HTML

<p id="today"></p> */

const now = new Date();
const yyyy = now.getFullYear();
const mm = String(now.getMonth() + 1).padStart(2, "0");
const dd = String(now.getDate()).padStart(2, "0");

document.getElementById("today").textContent = `${yyyy}-${mm}-${dd}`;
