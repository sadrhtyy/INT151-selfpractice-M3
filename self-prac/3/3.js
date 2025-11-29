/*ข้อ 3 — Events + DOM: นับจำนวนตัวอักษรใน input

HTML

<input id="text" type="text" />
<p id="count"></p>

❓ โจทย์:

ทุกครั้งที่ผู้ใช้พิมพ์ในช่อง input ให้แสดงจำนวนตัวอักษรใน <p id="count"> */

document.getElementById("text").addEventListener("input", () => {
  const val = document.getElementById("text").value;
  document.getElementById("count").textContent = `Length: ${val.length}`;
});
