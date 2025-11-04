require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
//const morgan = require('morgan');

const authRoutes = require('./routes/auth.route');
const todoRoutes = require('./routes/todo.route');


const app = express();
const port = process.env.PORT || 8080;

app.use(express.json());
app.use(cors());
//app.use(morgan('dev'));


app.use('/api/v1/', authRoutes);
app.use('/api/v1/', todoRoutes);


mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true, // without this, deprecation warnings may occur
  useUnifiedTopology: true, //server discovery and monitoring engine
})
  .then(() => {
    console.log('MongoDB Connected Successfully');
    app.listen(port, () => {
      console.log(`server running on: ${port}`);
    });
  })
  .catch(err => {
    console.error('mongoDB connection error:', err);
    process.exit(1);
  });

module.exports = app;