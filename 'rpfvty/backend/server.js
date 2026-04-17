
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const SECRET = "SUPER_SECRET_KEY_123";

const express = require("express");
const cors = require("cors");
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(cors());
app.use(express.json());

const DB_PATH = "./server/db.json";

// читаем базу
function readDB() {
  return JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
}

// записываем базу
function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

// ================= USERS =================
app.get("/api/users", (req, res) => {
  const db = readDB();
  res.json(db.users);
});

// ================= ORDERS =================
app.post("/api/orders", (req, res) => {
  const db = readDB();

  const newOrder = {
    id: uuidv4(),
    ...req.body,
    createdAt: new Date()
  };

  db.orders.push(newOrder);
  writeDB(db);

  res.json(newOrder);
});

app.get("/api/orders", (req, res) => {
  const db = readDB();
  res.json(db.orders);
});

// ================= CHAT =================
app.post("/api/messages", auth, (req, res) => {
  const db = readDB();

  const { to, text } = req.body;

  const message = {
    id: uuidv4(),
    from: req.user.id,
    to,
    text,
    createdAt: new Date()
  };

  db.messages.push(message);
  writeDB(db);

  res.json(message);
});

app.get("/api/messages/:user", (req, res) => {
  const db = readDB();

  const messages = db.messages.filter(
    m => m.user === req.params.user
  );

  res.json(messages);
});

// ================= ADMIN =================
app.delete("/api/order/:id", (req, res) => {
  const db = readDB();

  db.orders = db.orders.filter(o => o.id !== req.params.id);

  writeDB(db);

  res.json({ success: true });
});

app.listen(5000, () => {
  console.log("🚀 Server started on http://localhost:5000");
});


app.get("/api/messages/:userId", auth, (req, res) => {
  const db = readDB();

  const myId = req.user.id;
  const otherId = req.params.userId;

  const chat = db.messages.filter(m =>
    (m.from === myId && m.to === otherId) ||
    (m.from === otherId && m.to === myId)
  );

  res.json(chat);
});