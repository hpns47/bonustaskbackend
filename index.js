const express = require("express");
const usersRouter = require("./routes/users");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello user");
});

app.get("/json", (req, res) => {
  res.json({ text: "hi", numbers: [1, 2, 3] });
});

app.get("/profile/:username", (req, res) => {
  res.send(`Profile page of ${req.params.username}`);
});

app.get("/letters", (req, res) => {
  const input = req.query.text || "";
  res.json({
    normal: input,
    caps: input.toUpperCase(),
    count: input.length,
    backwards: input.split("").reverse().join(""),
  });
});

app.use("/users", usersRouter);

app.listen(3000);
