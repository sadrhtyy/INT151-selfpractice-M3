/* ข้อ 1 — DOM: สร้างรายการ Todo แบบง่าย

HTML ให้:

<ul id="todo-list"></ul>

❓ โจทย์:

ให้ใช้ JavaScript เพื่อเพิ่ม <li> 3 อันลงไปใน list ด้านบน
รายการคือ: "Wake up", "Study", "Sleep" */

const todos = ["Wake up", "Study", "Sleep"];
const list = document.getElementById("todo-list");

todos.forEach(t => {
  const li = document.createElement("li");
  li.textContent = t;
  list.appendChild(li);
});

