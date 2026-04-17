const freelancers = [
  {
    id: 1,
    name: "Anna UI Designer",
    category: "design",
    price: 50,
    rating: 4.9,
    img: "https://picsum.photos/300/200?1"
  },
  {
    id: 2,
    name: "Frontend React Dev",
    category: "frontend",
    price: 40,
    rating: 4.8,
    img: "https://picsum.photos/300/200?2"
  },
  {
    id: 3,
    name: "UX Expert",
    category: "design",
    price: 70,
    rating: 5.0,
    img: "https://picsum.photos/300/200?3"
  }
];

const container = document.getElementById("cards");

function render(data) {
  container.innerHTML = "";

  data.forEach(f => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img src="${f.img}">
      <div class="card-body">
        <h3>${f.name}</h3>
        <p class="rating">⭐ ${f.rating}</p>
        <p class="price">$${f.price}</p>
        <button onclick="hire(${f.id})">Нанять</button>
      </div>
    `;

    container.appendChild(div);
  });
}

function hire(id) {
  alert("Переход в чат/заказ");
}

document.getElementById("apply").addEventListener("click", () => {
  const category = document.getElementById("category").value;
  const price = document.getElementById("price").value;

  let filtered = freelancers;

  if (category !== "all") {
    filtered = filtered.filter(f => f.category === category);
  }

  if (price) {
    filtered = filtered.filter(f => f.price <= price);
  }

  render(filtered);
});

render(freelancers);    