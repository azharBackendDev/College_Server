const express = require('express');
const {} = require('../controller/student.controller');
const router = express.Router();

router.get('/notes',(req,res)=>{

    const {semester} = req.query;
   
   
});



module.exports= router;