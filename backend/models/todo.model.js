const mongoose = require("mongoose")

const todoSchema = new mongoose.Schema({

    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: {
        type: String,
    },
    description: {
        type: String,
    },
    recordDate: {
        type: String,
    },
    targetDate: {
        type: String,
    },
});

const Todo = mongoose.model("Todo", todoSchema);

module.exports = Todo;