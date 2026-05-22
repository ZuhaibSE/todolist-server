const Todo = require("../models/Todo");


// GET TODOS
const getTodos = async (req, res) => {
  const todos = await Todo.find({
    user: req.user,
  });

  res.json(todos);
};


// CREATE TODO
const createTodo = async (req, res) => {
  const todo = await Todo.create({
    user: req.user,
    text: req.body.text,
  });

  res.json(todo);
};


// UPDATE TODO
const updateTodo = async (req, res) => {
  const todo = await Todo.findById(req.params.id);

  if (!todo) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  todo.text = req.body.text;

  const updated = await todo.save();

  res.json(updated);
};


// DELETE TODO
const deleteTodo = async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);

  res.json({
    message: "Todo deleted",
  });
};

module.exports = {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
};