const user = JSON.parse(localStorage.getItem("user"));

if (user) {
  document.getElementById("userName").textContent = "Имя: " + user.name;
  document.getElementById("userEmail").textContent = "Email: " + user.email;
}

document.getElementById("loadProfile").addEventListener("click", async () => {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:5000/api/profile", {
    headers: {
      "Authorization": "Bearer " + token
    }
  });

  const data = await res.json();
  alert(data.message);
});

document.getElementById("logout").addEventListener("click", () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "login.html";
});