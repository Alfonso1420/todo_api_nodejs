let todos = [];
let id = 1;

// Crear todo
const createTodo = (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const newTodo = {
    id: id++,
    title,
    completed: false
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
};

// Obtener todos
const getTodos = (req, res) => {
  res.json(todos);
};

// Actualizar
const updateTodo = (req, res) => {
  const todo = todos.find(t => t.id == req.params.id);

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  todo.title = req.body.title ?? todo.title;
  todo.completed = req.body.completed ?? todo.completed;

  res.json(todo);
};

// Eliminar
const deleteTodo = (req, res) => {
  todos = todos.filter(t => t.id != req.params.id);
  res.json({ message: "Deleted" });
};

module.exports = {
  createTodo,
  getTodos,
  updateTodo,
  deleteTodo
};
