const express = require('express')
const {addFaculty,updateUser} = require('../controller/admin.controller');

const router = express.Router();

//-----------------------USER MANAGEMENT--------------------


//add faculty
router.post('/add-faculty',addFaculty);
//update user role
router.patch('/update-user',updateUser)//Not completed

//Delete user
// router.delete('/delete-user:id',deleteUser)


module.exports = router;