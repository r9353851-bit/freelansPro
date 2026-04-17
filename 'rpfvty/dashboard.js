const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "login.html";
}

// 📦 загрузка заказов
async function loadOrders() {
  const res = await fetch("http://localhost:5000/api/my-orders", {
    headers: {
      "Authorization": "Bearer " + token
    }
  });

  const orders = await res.json();
  const container = document.getElementById("orders");

  container.innerHTML = "";

  orders.forEach(o => {
    const div = document.createElement("div");
    div.className = "order";

    div.innerHTML = `
      <h3>${o.title}</h3>
      <p>${o.desc}</p>
      <p>💰 ${o.budget}$</p>
      <button onclick="deleteOrder('${o.id}')">Удалить</button>
    `;

    container.appendChild(div);
  });
}

// ➕ создать заказ
document.getElementById("createOrder").addEventListener("click", async () => {
  const title = document.getElementById("title").value;
  const desc = document.getElementById("desc").value;
  const budget = document.getElementById("budget").value;

  await fetch("http://localhost:5000/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify({ title, desc, budget })
  });

  loadOrders();
});

// ❌ удалить заказ
async function deleteOrder(id) {
  await fetch(`http://localhost:5000/api/orders/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": "Bearer " + token
    }
  });

  loadOrders();
}

// 🚪 logout
document.getElementById("logout").addEventListener("click", () => {
  localStorage.removeItem("token");
  window.location.href = "login.html";
});

loadOrders();