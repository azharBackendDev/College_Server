require('dotenv').config();
const User = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');



//--------------------USER LOGIN CONTROLLER-----------------------------/

const student_login = async (req, res) => {
  const { email, enrollNo } = req.body;
     //checking how user wants to login (with:name OR email)
  

  if (!(email && enrollNo)) {
    return res.status(204).json({ massage: "NO data recieve" });
  }

  try {
      // 1. Check user in DB
    const user = await User.findOne({ where: {email,  enrollNo } });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // 2. Generate JWT Token
    const token = jwt.sign(
      { id: user.user_id, role: user.role },   // payload
      process.env.JWT_SECRET,                 // secret key
      { expiresIn: "30d" }                     // token expiry
    );

    // 3. Send token in httpOnly cookie
    res.cookie("token", token, {
      httpOnly: true,       // cannot be accessed by JS
      // sameSite: "strict",   // CSRF protection
      maxAge: 30*24 * 60 * 60 * 1000 // 30 days
    });

    // 4. Send response
    res.status(200).json({
      message: "Login successful",
      user: {token}
    });
    
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Internal Server Error" });
    
  }

};

const faculty_login = async(req, res) => {
  const {  email, password } = req.body;
     //checking how user wants to login (with:name OR email)

    

        if (!(email && password)) {
    return res.status(204).json({ massage: "NO data recieve" });
  }
      
  try {
    

    // find faculty by email and role
    const faculty = await User.findOne({ where: { email, role: "faculty" } });

    if (!faculty) {
      return res.status(404).json({ message: "Faculty not found" });
    }

    // check password
    const isMatch = await bcrypt.compare(password, faculty.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // create JWT token (or send cookie)
    const token = jwt.sign(
      { id: faculty.id, role: faculty.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }   // expires in 15 days
    );

    // send as cookie
    res.cookie("faculty_token", token, {
      httpOnly: true,
      maxAge: 1 * 24 * 60 * 60 * 1000 // 1 days
    });

    res.json({ message: "Login successful", faculty: { id: faculty.id, name: faculty.name, email: faculty.email } });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const admin_login = (req, res) => {
  const { name,  password } = req.body;
  if(!(name && password)){
    return res.status(204).json({ massage: "NO data recieve" });

  }

  try {
     if (name === process.env.ADMIN_NAME && password === process.env.ADMIN_PASSWORD) {
      res.status(200).json({msg:"login sucessfull"});
      
     }
  } catch (error) {
    
  }
  

  res.send(values);
};

//-------------------------------USER SIGNUP CONTROLLER---------------------------//


//only student can signup
const student_signup = async (req, res) => {
  const { name, email, enrollNo, semester, address, contactNo } = req.body;

  if (!(name && email && enrollNo && semester && address && contactNo)) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {

    
    const user = await User.create({
      name,
      email,
      enrollNo,     
      semester,    
      address,
      contactNo,    
    
    });

    res.status(201).json({ message: "User created successfully", user });

  } catch (err) {
    console.error("Error creating user:", err);

    if (err.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({ error: "Email, contact no, or enroll no must be unique" });
    }

    if (err.name === "SequelizeValidationError") {
      return res.status(400).json({ error: err.errors.map(e => e.message) });
    }

    res.status(500).json({ error: "Failed to create user" });
  }
};

//----------------------USER LOGOUT CONTROLLER---------
const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "strict"
  });
  res.status(200).json({ message: "Logged out successfully" });
};




module.exports = { student_login, faculty_login, admin_login, student_signup,logout};
