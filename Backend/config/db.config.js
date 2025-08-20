require('dotenv').config();
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(process.env.DB_NAME,process.env.DB_USER , process.env.DB_PASSWORD, {
  host: process.env.DB_HOST,
  dialect: "mysql"
});

// Models


// const Semester = sequelize.define("Semester", {
//   semester_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//   semester_name: { type: DataTypes.STRING, allowNull: false }
// });

// const Subject = sequelize.define("Subject", {
//   subject_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//   subject_name: { type: DataTypes.STRING, allowNull: false }
// });

// const FacultySubject = sequelize.define("FacultySubject", {
//   id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }
// });

// const Note = sequelize.define("Note", {
//   note_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//   title: { type: DataTypes.STRING },
//   file_path: { type: DataTypes.STRING }
// });


// // Relations
// Subject.belongsTo(Semester, { foreignKey: "semester_id" });
// Semester.hasMany(Subject, { foreignKey: "semester_id" });

// FacultySubject.belongsTo(User, { foreignKey: "faculty_id" });
// FacultySubject.belongsTo(Subject, { foreignKey: "subject_id" });

// Note.belongsTo(User, { foreignKey: "uploaded_by" });
// Note.belongsTo(Subject, { foreignKey: "subject_id" });
// Note.belongsTo(Semester, { foreignKey: "semester_id" });

sequelize.sync({ alter: true})
  .then(() => {
    console.log(" Database synced successfully!");
  })
  .catch(err => {
    console.error(" Error syncing database:", err);
  });


// Export
module.exports =  sequelize ;
