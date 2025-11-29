      // ปุ่ม Manage -> ไป keycloak.html
      document.getElementById("manageBtn").addEventListener("click", () => {
        window.location.href = "./keycloak.html";
      });

      // base URL ของ backend
      const baseUrl = ["localhost", "127.0.0.1"].includes(
        window.location.hostname
      )
        ? "http://localhost:3000/api"
        : "https://bscit.sit.kmutt.ac.th/intproj25/kp2/itb-ecors/api";

      async function fetchStudyPlans() {
        try {
          const tableBody = document.getElementById("PlansTableBody");
          const response = await fetch(`${baseUrl}/v1/study-plans`);

          if (!response.ok)
            throw new Error(`HTTP error! status: ${response.status}`);

          const data = await response.json();
          tableBody.innerHTML = "";

          if (!data || data.length === 0) {
            tableBody.innerHTML = `
          <tr><td colspan="4" style="text-align:center; padding:10px;">No data found</td></tr>
        `;
            console.log("✅ Fetched study plans: []");
            return;
          }

          data.forEach((plan) => {
            const row = document.createElement("tr");
            row.classList.add("ecors-row");
            row.innerHTML = `
          <td class="ecors-id">${plan.id}</td>
          <td class="ecors-planCode">${plan.planCode}</td>
          <td class="ecors-nameEng">${plan.nameEng}</td>
          <td class="ecors-nameTh">${plan.nameTh}</td>
        `;
            tableBody.appendChild(row);
          });

          console.log("✅ Fetched study plans:", data);
        } catch (error) {
          console.error("❌ Fetch error:", error);
          ErrorPopup("There is a problem. Please try again later.");
        }
      }

      function ErrorPopup(message) {
        const dialog = document.createElement("dialog");
        dialog.className = "ecors-dialog";
        dialog.innerHTML = `<p class="ecors-dialog-message">${message}</p>`;
        document.body.appendChild(dialog);
        dialog.setAttribute("closedby", "none");
        dialog.showModal();
      }

      window.onload = fetchStudyPlans;