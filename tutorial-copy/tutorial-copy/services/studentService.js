// import { createStudent, getStudentByID, updateStudent } from "../controllers/studentControllers.js";
// import { StudentModel } from "../models/studentModel.js";

// export const StudentService={
//     getAllStudents: ()=> StudentModel.getAll(),
//     getStudentByID:(id)=> StudentModel.getById(id),
//     createStudent:(data)=>StudentModel.create(data),
//     updateStudent: (id,data)=>StudentModel.update(id,data),
// };

// services/studentService.js
import { Student } from "../models/studentModel.js";

export const StudentService = {
  getAllStudents: () => Student.findAll(),

  getStudentById: (id) => Student.findByPk(id),

  createStudent: (data) =>
    Student.create({ name: data.name, course: data.course }),

  updateStudent: async (id, data) => {
    const student = await Student.findByPk(id);
    if (!student) return null;

    if (data.name !== undefined) student.name = data.name;
    if (data.course !== undefined) student.course = data.course;

    await student.save();
    return student;
  },

  deleteStudent: async (id) => {
    const student = await Student.findByPk(id);
    if (!student) return null;
    await student.destroy();
    return student;
  },
};