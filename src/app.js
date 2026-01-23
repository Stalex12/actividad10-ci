const express = require("express");
const { crearItem, listarItems, eliminarItem } = require("./logic");

const app = express();
app.use(express.json());

app.post("/items", (req, res) => {
  const { nombre, stock } = req.body;
  const item = crearItem(nombre, stock);
  res.status(201).json(item);
});

app.get("/items", (req, res) => {
  res.json(listarItems());
});

app.delete("/items/:id", (req, res) => {
  eliminarItem(parseInt(req.params.id));
  res.status(204).end();
});

module.exports = app;
