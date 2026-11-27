const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
const userbooks = require('./routes/Books')

app.use(express.json())
app.use("/",userbooks)


app.listen(PORT,()=>{
    console.log(`server is running:http://localhost:${PORT}`)
})