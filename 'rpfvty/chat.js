const token = localStorage.getItem("token");
let currentUser = null;

// загрузка пользователей
async function loadUsers() {
  const res = await fetch("http://localhost:5000/api/users");
  const users = await res.json();

  const container = document.getElementById("users");
  container.innerHTML = "";

  users.forEach(u => {
    const div = document.createElement("div");
    div.className = "user";
    div.textContent = u.name;

    div.onclick = () => {
      currentUser = u.id;
      loadMessages();
    };

    container.appendChild(div);
  });
}

// загрузка сообщений
async function loadMessages() {
  if (!currentUser) return;

  const res = await fetch(`http://localhost:5000/api/messages/${currentUser}`, {
    headers: {
      "Authorization": "Bearer " + token
    }
  });

  const messages = await res.json();
  const container = document.getElementById("messages");

  container.innerHTML = "";

  messages.forEach(m => {
    const div = document.createElement("div");
    div.className = "msg " + (m.from === getMyId() ? "me" : "other");
    div.textContent = m.text;
    container.appendChild(div);
  });
}

// отправка сообщения
document.getElementById("sendBtn").addEventListener("click", async () => {
  const text = document.getElementById("msgInput").value;

  await fetch("http://localhost:5000/api/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify({
      to: currentUser,
      text
    })
  });

  document.getElementById("msgInput").value = "";
  loadMessages();
});

// получить свой id из токена
function getMyId() {
  const payload = JSON.parse(atob(token.split(".")[1]));
  return payload.id;
}

loadUsers();