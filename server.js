const express = require("express");
const app = express();

// autoriser Flutter à accéder (CORS)
const cors = require("cors");
app.use(cors());

// données
const users = [
  {
    id: 1,
    name: "kogoe maléki",
    email: "kogoemaleki@gmail.com",
  },
];

// route
app.get("/users", (req, res) => {
  res.json(users);
});

// ⚠️ IMPORTANT : écouter sur 0.0.0.0
app.listen(3000, "0.0.0.0", () => {
  console.log("Serveur lancé sur http://0.0.0.0:3000");
});