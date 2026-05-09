const express = require("express");
const app = express();

const login = "ayham";

function getCurrentDateDDMMYY() {
  const now = new Date();

  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yy = String(now.getFullYear()).slice(-2);

  return dd + mm + yy;
}

app.get("/" + getCurrentDateDDMMYY(), (req, res) => {
  res.type("text/plain");
  res.send(login);
});

app.get("/add/:x1/:x2", (req, res) => {
  const x1 = Number(req.params.x1);
  const x2 = Number(req.params.x2);

  res.type("text/plain");
  res.send(String(x1 + x2));
});

app.get("/mpy/:y1/:y2", (req, res) => {
  const y1 = Number(req.params.y1);
  const y2 = Number(req.params.y2);

  res.type("text/plain");
  res.send(String(y1 * y2));
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log("Server started");
});