const Todo = require("../models/todo.model");
//const { getUser } = require("./user.service");

const createTodo = async (todoData, userId) => {
  const todo = new Todo({
    ...todoData,
    user: userId,
  });

  return await todo.save();
};

const getTodos = async (filter = {}) => {
  // const user = await getUser(userId);
  return await Todo.find(filter).lean();
};

const deleteAllTodos = async (userId) => {
  return await Todo.deleteMany({ user: userId });
};

const updateTodo = async (id, updateData, userId) => {
  return await Todo.findOneAndUpdate({ _id: id, user: userId }, updateData, {
    new: true,
    runValidators: true,
  }).lean();
};

const deleteTodo = async (id, userId) => {
  const todo = await Todo.findOneAndDelete({ _id: id, user: userId });
  return todo;
};

module.exports = {
  createTodo,
  getTodos,
  updateTodo,
  deleteTodo,
  deleteAllTodos,
};
