const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
    name:String,
    outhor:String,
    publishedYear:Number
})
module.exports = mongoose.models('Book',BookSchema);