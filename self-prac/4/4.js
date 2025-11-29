/*ข้อ 4 — Fetch: ดึงข้อมูล user จาก API

ให้ดึงข้อมูลจาก URL (mock):
https://jsonplaceholder.typicode.com/users/1

❓ โจทย์:

ดึงข้อมูลผู้ใช้และแสดงชื่อใน <p id="username"> */

async function loadUser() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
  const data = await res.json();
  document.getElementById("username").textContent = data.name;
}

loadUser();
