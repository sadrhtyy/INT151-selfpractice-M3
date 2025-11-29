/* ข้อ 7 — Events + DOM + Date/Time: นาฬิกาเรียลไทม์

HTML

<p id="clock"></p>

❓ โจทย์:

ให้ทำ real-time clock แสดงเวลา HH:MM:SS
อัปเดตทุก 1 วินาที */

function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, "0");
  const m = String(now.getMinutes()).padStart(2, "0");
  const s = String(now.getSeconds()).padStart(2, "0");

  document.getElementById("clock").textContent = `${h}:${m}:${s}`;
}

setInterval(updateClock, 1000);
updateClock();
