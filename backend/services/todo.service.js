const Todo = require('../models/todo.model');

const createTodo = async (todoData) => {
    const todo = new Todo(todoData);
    return await todo.save();
};

const getTodos = async (filter = {}) => {
    return await Todo.find(filter).lean();
};

const deleteAllTodos = async () => {
    return await Todo.deleteMany({});
};
const updateTodo = async (id, updateData) => {
    return await Todo.findByIdAndUpdate(id, updateData, { new: true, runValidators: true }).lean();
};

const deleteTodo = async (id) => {
  return await Todo.findByIdAndDelete(id);
};

module.exports = {
    createTodo,
    getTodos,
    updateTodo,
    deleteTodo,
    deleteAllTodos,
};