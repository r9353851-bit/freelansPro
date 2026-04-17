AOS.init({
  once: true,
  duration: 900,
  offset: 80
});

const burger = document.getElementById("burger");
const navMenu = document.getElementById("navMenu");

burger.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

document.querySelectorAll(".nav-menu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
  });
});

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const ratingFilter = document.getElementById("ratingFilter");
const applyFilter = document.getElementById("applyFilter");
const freelancerCards = document.querySelectorAll(".freelancer-card");
const emptyMessage = document.getElementById("emptyMessage");

function filterFreelancers() {
  const searchValue = searchInput.value.trim().toLowerCase();
  const categoryValue = categoryFilter.value;
  const ratingValue = ratingFilter.value;

  let visibleCount = 0;

  freelancerCards.forEach(card => {
    const skills = card.dataset.skills.toLowerCase();
    const category = card.dataset.category.toLowerCase();
    const rating = parseFloat(card.dataset.rating);

    const matchesSearch = skills.includes(searchValue);
    const matchesCategory = categoryValue === "all" || category === categoryValue;
    const matchesRating =
      ratingValue === "all" || rating >= parseFloat(ratingValue);

    if (matchesSearch && matchesCategory && matchesRating) {
      card.style.display = "block";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });

  emptyMessage.style.display = visibleCount === 0 ? "block" : "none";
}

applyFilter.addEventListener("click", filterFreelancers);
searchInput.addEventListener("input", filterFreelancers);
categoryFilter.addEventListener("change", filterFreelancers);
ratingFilter.addEventListener("change", filterFreelancers);

const modal = document.getElementById("profileModal");
const closeModal = document.getElementById("closeModal");
const modalName = document.getElementById("modalName");
const modalRole = document.getElementById("modalRole");
const modalRate = document.getElementById("modalRate");
const modalRating = document.getElementById("modalRating");
const hireBtn = document.getElementById("hireBtn");
const toast = document.getElementById("toast");

let selectedFreelancer = "";

document.querySelectorAll(".open-modal").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const role = button.dataset.role;
    const rate = button.dataset.rate;
    const rating = button.dataset.rating;

    selectedFreelancer = name;

    modalName.textContent = name;
    modalRole.textContent = role;
    modalRate.textContent = rate;
    modalRating.textContent = rating;

    modal.classList.add("show");
    document.body.style.overflow = "hidden";
  });
});

closeModal.addEventListener("click", () => {
  modal.classList.remove("show");
  document.body.style.overflow = "auto";
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("show");
    document.body.style.overflow = "auto";
  }
});

hireBtn.addEventListener("click", () => {
  modal.classList.remove("show");
  document.body.style.overflow = "auto";
  showToast(`Запрос отправлен для ${selectedFreelancer} 🚀`);
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

document.querySelectorAll(".fav-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn.textContent === "♡") {
      btn.textContent = "♥";
      btn.style.color = "#ff6b9e";
      showToast("Добавлено в избранное 💖");
    } else {
      btn.textContent = "♡";
      btn.style.color = "#d7e4f6";
      showToast("Удалено из избранного");
    }
  });
});

document.querySelectorAll(".main-btn, .glass-btn, .ghost-btn").forEach(btn => {
  if (
    btn.textContent.includes("Начать") ||
    btn.textContent.includes("Найти исполнителя") ||
    btn.textContent.includes("Разместить заказ") ||
    btn.textContent.includes("Создать заказ") ||
    btn.textContent.includes("Войти")
  ) {
    btn.addEventListener("click", () => {
      showToast("Кнопка работает. Дальше можно подключить backend ⚡");
    });
  }
});

const orderModal = document.getElementById("orderModal");
const closeOrderModal = document.getElementById("closeOrderModal");
const createOrderBtn = document.getElementById("createOrderBtn");

const orderTitle = document.getElementById("orderTitle");
const orderDesc = document.getElementById("orderDesc");
const orderBudget = document.getElementById("orderBudget");

// открыть модалку
document.querySelectorAll(".glass-btn, .cta-box .main-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    orderModal.classList.add("show");
    document.body.style.overflow = "hidden";
  });
});

// закрыть
closeOrderModal.addEventListener("click", () => {
  orderModal.classList.remove("show");
  document.body.style.overflow = "auto";
});

// создать заказ
createOrderBtn.addEventListener("click", () => {
  const title = orderTitle.value.trim();
  const desc = orderDesc.value.trim();
  const budget = orderBudget.value.trim();

  if (!title || !desc || !budget) {
    showToast("Заполни все поля ❗");
    return;
  }

  const newOrder = {
    id: Date.now(),
    title,
    desc,
    budget
  };

  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push(newOrder);
  localStorage.setItem("orders", JSON.stringify(orders));

  showToast("Заказ создан 🚀");

  orderModal.classList.remove("show");
  document.body.style.overflow = "auto";

  orderTitle.value = "";
  orderDesc.value = "";
  orderBudget.value = "";

  renderOrders();
});


const projectsGrid = document.getElementById("projectsGrid");

function renderOrders() {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  projectsGrid.innerHTML = "";

  orders.forEach(order => {
    const div = document.createElement("div");
    div.className = "project-card";

    div.innerHTML = `
      <span class="project-tag">Custom</span>
      <h3>${order.title}</h3>
      <p>${order.desc}</p>
      <div class="project-info">
        <span>Бюджет: $${order.budget}</span>
        <span>ID: ${order.id}</span>
      </div>
    `;

    projectsGrid.appendChild(div);
  });
}

// при загрузке
renderOrders(); 
function findBestFreelancers(text) {
  const words = text.toLowerCase().split(" ");

  let results = [];

  freelancerCards.forEach(card => {
    const skills = card.dataset.skills.toLowerCase();

    let score = 0;

    words.forEach(word => {
      if (skills.includes(word)) {
        score += 10;
      }
    });

    if (score > 0) {
      results.push({
        element: card.cloneNode(true),
        score
      });
    }
  });

  results.sort((a, b) => b.score - a.score);

  return results.slice(0, 3);
}

const chatModal = document.getElementById("chatModal");
const closeChat = document.getElementById("closeChat");

const chatUsers = document.getElementById("chatUsers");
const chatMessages = document.getElementById("chatMessages");
const chatInput = document.getElementById("chatInput");
const sendMessage = document.getElementById("sendMessage");

let currentChat = null;

// открыть чат при "Нанять"
document.querySelectorAll(".hire-btn, .open-modal").forEach(btn => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;

    openChat(name);
  });
});

function openChat(name) {
  chatModal.classList.add("show");
  currentChat = name;

  loadUsers();
  loadMessages();
}

// закрыть
closeChat.addEventListener("click", () => {
  chatModal.classList.remove("show");
});

// загрузка пользователей
function loadUsers() {
  const chats = JSON.parse(localStorage.getItem("chats")) || {};

  chatUsers.innerHTML = "<h3>Диалоги</h3>";

  Object.keys(chats).forEach(user => {
    const div = document.createElement("div");
    div.className = "chat-user";
    div.textContent = user;

    if (user === currentChat) div.classList.add("active");

    div.onclick = () => {
      currentChat = user;
      loadMessages();
      loadUsers();
    };

    chatUsers.appendChild(div);
  });
}

// загрузка сообщений
function loadMessages() {
  const chats = JSON.parse(localStorage.getItem("chats")) || {};
  const messages = chats[currentChat] || [];

  chatMessages.innerHTML = "";

  messages.forEach(msg => {
    const div = document.createElement("div");
    div.className = "message " + msg.type;
    div.textContent = msg.text;

    chatMessages.appendChild(div);
  });

  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// отправка сообщения
sendMessage.addEventListener("click", sendMsg);
chatInput.addEventListener("keypress", e => {
  if (e.key === "Enter") sendMsg();
});

function sendMsg() {
  const text = chatInput.value.trim();
  if (!text) return;

  let chats = JSON.parse(localStorage.getItem("chats")) || {};

  if (!chats[currentChat]) chats[currentChat] = [];

  chats[currentChat].push({
    text,
    type: "user"
  });

  // авто ответ (типо фрилансер)
  setTimeout(() => {
    chats[currentChat].push({
      text: "Ок, понял 👍",
      type: "freelancer"
    });

    localStorage.setItem("chats", JSON.stringify(chats));
    loadMessages();
  }, 800);

  localStorage.setItem("chats", JSON.stringify(chats));

  chatInput.value = "";
  loadMessages();
}