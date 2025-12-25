const express = require("express");
const router = express.Router();

let users = [
  { id: 1, name: "Adam" },
  { id: 2, name: "Eve" },
];

let nextId = 3;

router.get("/", (req, res) => {
  res.json(users);
});

router.post("/", (req, res) => {
  const user = {
    id: nextId++,
    name: req.body.name,
  };
  users.push(user);
  res.status(201).json(user);
});

router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).send("User not found");
  }

  user.name = req.body.name;
  res.json(user);
});

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).send("User not found");
  }

  const deleted = users.splice(index, 1);
  res.json(deleted[0]);
});

module.exports = router;
