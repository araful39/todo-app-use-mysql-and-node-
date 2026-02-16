import * as Todo from '../models/todo.js';

const getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.getAllTodos();
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


const createTodo = async (req, res) => {
  try {
    const newTodo = {
      title: req.body.title,
      completed: req.body.completed || 0
    };

    const result = await Todo.createTodo(newTodo);
    res.status(201).json({
      message: 'Todo Created Successfully',
      id: result.insertId
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export { getAllTodos, createTodo };