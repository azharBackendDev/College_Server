const bcrypt = require('bcrypt');
const User = require('../models/user.model');
const { where } = require('sequelize');

//--------------USER MANAGEMENT CONTROLLER---------------------
//add new facutly
const addFaculty = async(req,res)=>{
  console.log("hello");
  
    const {name,email,address,contactNo,password} = req.body;
    if(!(name && email && address && contactNo && password)){
     return   res.status(204).json({message:"No data recice"});
    }

   try {

    console.log(name,email,address,contactNo,password);
    
    // check if faculty already exists
    const existingFaculty = await User.findOne({ where: { email, role: "faculty" } });
    if (existingFaculty) {
      return res.status(400).json({ message: "Duplicate entry User already exists" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create faculty user
    const faculty = await User.create({
      name,
      email,
      address,
      contactNo,
      password: hashedPassword,
      role: "faculty"
    });

    res.status(201).json({
      message: "Faculty registered successfully",
      faculty: {
        id: faculty.id,
        name: faculty.name,
        email: faculty.email,
        address: faculty.address,
        contactNo: faculty.contactNo,
        role: faculty.role,
      },
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
}

//update user role
const updateUser =async (req,res)=>{
  const paramsObj = req.params;
  if(!(id && role)){
    res.status(204).json({message:"No data recieve"});
  }

  try {
     
   


    
  } catch (error) {
    
  }

}

//Delete user account
const deleteUser = async (req,res)=>{
  const {id} = req.params;
   if(!id){
    res.status(204).json({message:"No data recieve"});
   }
   try {
     const  deletedUser = await User.destroy({where:id});

     if (deleteUser) {

      return res.status(200).json({message:"User deletd successfully",deleteUser});
      
     }
   } catch (error) {
    
   }
}

module.exports = {addFaculty,updateUser,deleteUser};