const express = require('express');
const router = express.Router();
const {
    createTodo,
    getTodos,
    updateTodo,
    deleteTodo,
    deleteAllTodos,
} = require('../services/todo.service');

router.post('/create-todo', async (req, res) => {
    try {
        console.log('Request Body:', req.body);
        const todo = await createTodo(req.body);
        return res.status(201).json(todo);
    } catch (err) {
        return res.status(400).json({ error: err.message });
    }
});

router.get('/all-todo', async (req, res) => {
    try {
        const todos = await getTodos();
        return res.json(todos);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

router.delete('/delete-all-todo', async (req, res) => {
    try {
        const result = await deleteAllTodos();
        res.status(200).json({ message: 'All todos have been deleted', result });
    } catch (error) {
        res.status(500).json({ error: 'Error deleting todos' });
    }
});
router.delete('/delete-todo', async (req, res) => {
    try {
       
        const { id } = req.query;

        if (!id) {
            return res.status(400).json({ error: 'Todo ID is required' });
        }

        const deletedTodo = await deleteTodo(id);
        
        if (!deletedTodo) {
            return res.status(404).json({ error: 'Todo not found' });
        }

        return res.status(200).json({ message: 'Todo deleted successfully' });
    } catch (error) {
        return res.status(500).json({ error: 'Error deleting todo' });
    }
});


router.patch('/update-todo', async (req, res) => {
    try {
        const { id } = req.query;
        const updateData = req.body;

        if (!id) {
            return res.status(400).json({ error: 'Todo ID is required' });
        }

        if (!updateData || Object.keys(updateData).length === 0) {
            return res.status(400).json({ error: 'No data to update' });
        }
        const updatedTodo = await updateTodo(id, updateData);

        if (!updatedTodo) {
            return res.status(404).json({ error: 'Todo not found' });
        }

        return res.status(200).json(updatedTodo);
    } catch (err) {
        return res.status(500).json({ error: 'Error updating todo' });
    }
});


module.exports = router;