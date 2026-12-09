const express = require("express");
const app = express();
app.use(express.json());

let todos = [
  { id: 1, title: "Learn git", done: false },
  { id: 2, title: "Learn REST", done: false },
];
let nextId = 3;

// GET all todos
app.get("/todos", (req, res) => {
  res.json(todos);
});

// GET one todo
app.get("/todos/:id", (req, res) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));
  if (!todo) return res.status(404).json({ error: "Not found" });
  res.json(todo);
});

app.listen(3000, () => console.log("Running on http://localhost:3000"));