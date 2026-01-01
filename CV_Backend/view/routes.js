import express from "express";
import { addUser, getAllUsers } from "../controller/userController.js";
import { addEducation, getAllEducation } from "../controller/educationController.js";
import { addImage, getAllImages } from "../controller/imageController.js";
import { addPoriject, getAllProject } from "../controller/projectController.js";
import { addMessage, getAllMessages } from "../controller/messageController.js";
import { addService, getAllServices } from "../controller/serviceController.js";
import { getAllSkills } from "../controller/skillController.js";
import { addWorkExprience, getAllworkExpriences } from "../controller/workExpreianceController.js";

const router = express.Router();

router.get("/getAllUsers",getAllUsers);
router.post("/addUser", addUser);

router.get("/getAllEducation",getAllEducation);
router.post("/addEducation", addEducation);

router.get("/getAllImage",getAllImages);
router.post("/addImage", addImage);

router.get("/getAllMessages",getAllMessages);
router.post("/addMessage", addMessage);

router.get("getAllProjects",getAllProject);
router.post("/addProject", addPoriject);

router.get("/getAllServices",getAllServices);
router.post("/addService", addService);

router.get("/getAllSkills",getAllSkills);
router.post("/addSkill", addService);

router.get("/getAllWorkErperices",getAllworkExpriences);
router.post("/addworkExperience", addWorkExprience);

export default router;