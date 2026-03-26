require('dotenv').config()
require('./config/database')
require('./model/user')
const express = require('express');

const PORT = process.env.PORT
const userRouter = require('./routes/pickerRouter')
const router = require('./routes/pickerRouter')
const multer = require('multer')

const app = express();
app.use(express.json());
app.use(userRouter)

app.listen(PORT, ()=>{
    console.log(`server is listening to port ${PORT}`);
})