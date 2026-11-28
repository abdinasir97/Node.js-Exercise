const express = require('express');
const route = express.Router()
const {Books, createPost, UpdateBooks, deleteBooks}=require('../controllers/controlerBooks')

route.get("/",Books);
route.post('/post',createPost)
route.put('/update',UpdateBooks)
route.delete('/delete',deleteBooks)