const express = require('express');
require('dotenv').config();
const connectDB = require('./model/db');
const cors = require('cors');

const Port = process.env.PORT

const app = express();
app.use(cors());
app.use(express.json());

connectDB().then(() => {
    app.listen(Port,(req, res)=>{
    console.log(`App is running on Port ${Port}`)
});
});

app.get('/',(req,res)=>{
    res.send('hi')
});


app.use('/api/auth', require('./routes/userroutes'));

// app.listen(Port,(req, res)=>{
//     console.log(`App is running on Port ${Port}`)
// });