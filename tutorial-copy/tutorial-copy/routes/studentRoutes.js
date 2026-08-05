import { Router } from "express";
import { createStudent, deleteStudent, getStudentByID, getStudents, updateStudent } from "../controllers/studentControllers.js";
import { validate } from "../middlewares/validate.js";
import {
  createStudentValidator,
  updateStudentValidator,
  idParamValidator,
} from "../validators/studentValidator.js";

const router= Router();

router.get("/",getStudents);
router.get("/:id",idParamValidator,validate,getStudentByID);
router.post("/", createStudentValidator, validate,createStudent)
router.put("/:id", updateStudentValidator, validate,updateStudent)
//router.delete("/:id",deleteStudent)
router.delete("/:id", idParamValidator, validate, deleteStudent);
export default router;