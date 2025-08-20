const express = require('express');

const {student_login,faculty_login,admin_login,student_signup,logout} = require('../controller/userAuth.Controller');

const router = express.Router();

//------------------------User login--------------------//

//Student login
router.post('/student-login',student_login);

//faculty login 
router.post('/faculty-login',faculty_login);

//Admin login
router.post('/admin-login',admin_login);



//----------------------------USER SIGNUP------------------------------//

//only studetn can signup 
router.post('/student-signup',student_signup);


//    ---------------------USER LOGOUT---------------------
//only student and faculty can logout
router.delete('/logout',logout)


module.exports = router;