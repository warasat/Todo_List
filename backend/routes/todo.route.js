const express = require("express");
const router = express.Router();
const {
  createTodo,
  getTodos,
  updateTodo,
  deleteTodo,
  deleteAllTodos,
} = require("../services/todo.service");

const { authenticate } = require("../middleware/todo.middleware");
const { getUser } = require("../services/user.service");

router.post("/create-todo", authenticate, async (req, res) => {
  try {
    const userId = req.user.userId;
    const user = await getUser(userId);
    let todo;
    if (user) {
      todo = await createTodo(req.body, userId);
    } else {
      return res.status(400).json({ message: "user does not exist in DB" }); //user does not
    }
    return res.status(201).json(todo);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

router.get("/all-todo", authenticate, async (req, res) => {
  try {
    const userId = req.user.userId;
    const user = await getUser(userId);
    let todos;
    if (user) {
      todos = await getTodos({ user: userId });
    } else {
      return res.status(400).json({ message: "user does not exist in DB" });
    }

    return res.status(200).json(todos);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.delete("/delete-all-todo", authenticate, async (req, res) => {
  try {
    const userId = req.user.userId;
    const user = await getUser(userId);
    let result;
    if (user) {
      result = await deleteAllTodos(userId);
    } else {
      return res.status(400).json({ message: "user does not exist in DB" });
    }

    res.status(200).json({ message: "All todos have been deleted", result });
  } catch (error) {
    res.status(500).json({ error: "Error deleting todos" });
  }
});

router.delete("/delete-todo", authenticate, async (req, res) => {
  try {
    const { id } = req.query;
    const userId = req.user.userId;
    const user = await getUser(userId);
    let deletedTodo;
    if (user) {
      deletedTodo = await deleteTodo(id, userId);
    } else {
      return res.status(400).json({ message: "user does not exist in DB" });
    }
    if (!id) {
      return res.status(400).json({ error: "Todo ID is required" });
    }

    if (!deletedTodo) {
      return res.status(404).json({ error: "Todo not found" });
    }

    return res.status(200).json({ message: "Todo deleted successfully" });
  } catch (error) {
    return res.status(500).json({ error: "Error deleting todo" });
  }
});

router.patch("/update-todo", authenticate, async (req, res) => {
  try {
    const { id } = req.query;
    const updateData = req.body;
    const userId = req.user.userId;
    const user = await getUser(userId);
    let updatedTodo;
    if (user) {
      updatedTodo = await updateTodo(id, updateData, userId); // Pass userId to ensure updating only the user's todo
    } else {
      return res.status(400).json({ message: "user does not exist in DB" });
    }

    if (!id) {
      return res.status(400).json({ error: "Todo ID is required" });
    }

    if (!updateData || Object.keys(updateData).length === 0) {
      return res.status(400).json({ error: "No data to update" });
    }

    if (!updatedTodo) {
      return res.status(404).json({ error: "Todo not found" });
    }

    return res.status(200).json(updatedTodo);
  } catch (err) {
    return res.status(500).json({ error: "Error updating todo" });
  }
});

module.exports = router;
