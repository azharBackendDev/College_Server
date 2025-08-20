require('./config/db.config')
const express = require('express');
const cookieParser = require('cookie-parser')
const fs = require('fs');
const adminRoutse = require('./router/admin.router');

const userAuth = require('./router/userAuth.router');
const studentRoutse = require('./router/student.router');

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser())
app.get('/',(req,res)=>{
    res.send("hello azhar");
})
app.use('/user-auth',userAuth);
app.use('/admin',adminRoutse);
app.use('/student',studentRoutse);

app.listen(5000,()=>{
    console.log("server is listening on port:5000");
    
})