import express from "express";

import {
    registerStudent,
    loginStudent,
    logoutStudent,
    getProfile,
    getStudents,
    addStudent,
    getStudent,
    updateStudent,
    deleteStudent
} from "../controller/studentController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import validateSchema from "../middleware/vaildateSchema.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// Register and login
router.post("/register", registerStudent);
router.post("/login", loginStudent);
router.post("/logout", logoutStudent);

// Student profile
router.get("/profile", authMiddleware, getProfile);

// Admin routes
router.get("/", authMiddleware, roleMiddleware("admin"), getStudents);

router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    upload.single("file"),
    validateSchema,
    addStudent
);
    
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    upload.single("file"),
    validateSchema,
    updateStudent
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    deleteStudent
);

// Get student by ID
router.get("/:id", authMiddleware, getStudent);

export default router;