import db from '../config/database.js';

const getAllTodos = async () => {
  const [rows] = await db.query('SELECT * FROM todos');
  return rows;
};

const createTodo = async (newTodo) => {
  const [result] = await db.query('INSERT INTO todos SET ?', [newTodo]);
  return result;
};

export { getAllTodos, createTodo };