const express = require("express");
const app = express();

const todosRoutes = require("./routes/todos");

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API funcionando 🚀");
});

// 👇 aquí conectas las rutas
app.use("/todos", todosRoutes);

app.listen(3000, () => {
  console.log("Servidor en http://localhost:3000");
});