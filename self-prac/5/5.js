/* ข้อ 5 — Fetch + Events: โหลดข้อมูลเมื่อกดปุ่ม

HTML

<button id="load">Load Post</button>
<p id="title"></p>

❓ โจทย์:

เมื่อกดปุ่มให้ fetch title ของ post id = 1 จาก
https://jsonplaceholder.typicode.com/posts/1
แล้วแสดงใน <p id="title"> */

document.getElementById("load").onclick = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
  const data = await res.json();
  document.getElementById("title").textContent = data.title;
};
