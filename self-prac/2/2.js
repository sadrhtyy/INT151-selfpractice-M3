/*ข้อ 2 — Events: ปุ่มสลับสีพื้นหลัง

HTML:

<button id="toggle">Toggle Color</button>
<div id="box" style="width:120px;height:120px;background:gray"></div>

❓ โจทย์:

เมื่อกดปุ่ม

ถ้ากล่องเป็นสีเทา → เปลี่ยนเป็นสีเขียว

ถ้าเป็นสีเขียว → เปลี่ยนกลับเป็นสีเทา */


const box = document.getElementById("box");
document.getElementById("toggle").onclick = () => {
  box.style.background = box.style.background === "green" ? "gray" : "green";
};
