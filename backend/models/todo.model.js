const mongoose = require("mongoose")

const todoSchema = new mongoose.Schema ({
    title :{
        type: String,
    },
    description :{
        type: String,
    },
    recordDate :{
        type: String,
    }, 
    targetDate :{
        type: String,
    },
});

const Todo = mongoose.model("Todo", todoSchema);

module.exports = Todo;