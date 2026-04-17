document.getElementById("sendRequest").addEventListener("click", async () => {
  const title = document.getElementById("projectTitle").value;
  const desc = document.getElementById("projectDesc").value;
  const budget = document.getElementById("budget").value;

  const res = await fetch("http://localhost:5000/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      freelancer: name,
      title,
      desc,
      budget
    })
  });

  const data = await res.json();
  alert("Заказ отправлен 🚀");
});