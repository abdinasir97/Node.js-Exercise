const express = require("express");
const app = express()
require('dotenv').config();
const morgan = require('morgan')
const cors = require('cors');
const PORT = process.env.MONGO_URI
const mongoose = require('mongoose');
const getBooks = require('./routes/books')


app.use(express.json())
app.use('/',getBooks)
app.use(morgan('dev'));

app.use(cors({
    origin:["http://localhost:5000"]
}));

mongoose.connect(process.env.MONGO_URI)
 .then(() => console.log('✅ MongoDB connected locally'))
  .catch(err => console.error('❌ Connection error:', err));

app.listen(PORT,()=>{
    console.log(`server is running on http;//localhost:${PORT}`)
})