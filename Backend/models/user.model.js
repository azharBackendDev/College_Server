const {DataTypes} = require('sequelize');
const  sequelize = require('../config/db.config');

const User = sequelize.define("User", {
  user_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, unique: true, allowNull: false },
  semester:{type:DataTypes.STRING,unique:false,allowNull:true},
  enrollNo:{type:DataTypes.STRING,unique:true,allowNull:true},
  password:{type:DataTypes.STRING,allowNull:true},
  address:{type:DataTypes.STRING,allowNull:true},
  contactNo:{type:DataTypes.STRING,allowNull:false,unique:true},
  role: { type: DataTypes.ENUM("admin", "faculty", "student"), allowNull: false,defaultValue:'student' }
});

module.exports = User;

