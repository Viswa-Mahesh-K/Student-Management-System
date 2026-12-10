import Student from "../model/Students.js";
import uploadToCloudinary from "../utils/uploadToCloudinary.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";

const authCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
};

// GET all students
export const getStudents = async (req, res, next) => {
  try {
    const students = await Student.find();

    logger.info("All students fetched successfully", {
      count: students.length
    });

    res.status(200).json(students);

  } catch (err) {
    logger.error("Error fetching students", {
      error: err.message
    });
    next(err);
  }
};


// POST - Add student
export const addStudent = async (req, res, next) => {
  try {
    let imageUrl = "";
    let imagePublicId = "";

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);

      imageUrl = result.secure_url;
      imagePublicId = result.public_id;
    }

    const student = await Student.create({
      name: req.body.name,
      email: req.body.email,
      department: req.body.department,
      age: req.body.age,
      imageUrl,
      imagePublicId
    });

    logger.info("Student created successfully", {
      studentId: student._id
    });

    return res.status(201).json({
      message: "Student created successfully",
      student
    });

  } catch (err) {
    logger.error("Error creating student", {
      error: err.message
    });
    next(err);
  }
};


// GET one student
export const getStudent = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      logger.warn("Student not found", {
        studentId: req.params.id
      });

      return res.status(404).json({
        message: "Student not found"
      });
    }

    logger.info("Student fetched successfully", {
      studentId: student._id
    });

    res.status(200).json(student);

  } catch (err) {
    logger.error("Error fetching student", {
      error: err.message
    });
    next(err);
  }
};


// PUT - Update student
export const updateStudent = async (req, res, next) => {
  try {
    const updates = {
      name: req.body.name,
      email: req.body.email,
      department: req.body.department,
      age: req.body.age
    };

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);

      updates.imageUrl = result.secure_url;
      updates.imagePublicId = result.public_id;
    }

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      updates,
      { runValidators: true, returnDocument: "after" }
    );

    if (!student) {
      logger.warn("Student update failed: Student not found", {
        studentId: req.params.id
      });

      return res.status(404).json({
        message: "Student not found"
      });
    }

    logger.info("Student updated successfully", {
      studentId: student._id
    });

    res.status(200).json(student);

  } catch (err) {
    logger.error("Error updating student", {
      error: err.message
    });
    next(err);
  }
};


// DELETE student
export const deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      logger.warn("Student deletion failed: Student not found", {
        studentId: req.params.id
      });

      return res.status(404).json({
        message: "Student not found"
      });
    }

    logger.info("Student deleted successfully", {
      studentId: student._id
    });

    res.status(200).json({
      message: "Deleted successfully"
    });

  } catch (err) {
    logger.error("Error deleting student", {
      error: err.message
    });
    next(err);
  }
};


// REGISTER Student
export const registerStudent = async (req, res) => {
  try {
    if (!req.body.password || req.body.password.length < 6) {

      logger.warn("Student registration failed: Invalid password length");

      return res.status(400).json({
        message: "Password must be at least 6 characters"
      });
    }

    const hashedPassword = await bcrypt.hash(
      req.body.password,
      10
    );

    const student = await Student.create({
      name: req.body.name,
      email: req.body.email,
      department: req.body.department,
      age: req.body.age,
      password: hashedPassword,
      role: "student"
    });

    logger.info("Student registered successfully", {
      studentId: student._id
    });

    res.status(201).json({
      message: "Registration Successful"
    });

  } catch (error) {

    if (error.code === 11000) {

      logger.warn("Registration failed: Duplicate email");

      return res.status(409).json({
        message: "An account with this email already exists"
      });
    }

    if (error.name === "ValidationError") {

      logger.warn("Registration failed: Validation error", {
        error: error.message
      });

      return res.status(400).json({
        message: error.message
      });
    }

    logger.error("Student registration error", {
      error: error.message
    });

    res.status(500).json({
      message: "Unable to register student"
    });
  }
};


// STUDENT LOGIN
export const loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {

      logger.warn("Login failed: Missing email or password");

      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const student = await Student.findOne({
      email: email.trim().toLowerCase()
    }).select("+password");

    if (!student) {

      logger.warn("Login failed: Student not found");

      return res.status(404).json({
        message: "Student not found"
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      student.password
    );

    if (!isMatch) {

      logger.warn("Login failed: Invalid password", {
        studentId: student._id
      });

      return res.status(401).json({
        message: "Invalid password"
      });
    }

    // Create JWT token
    const token = jwt.sign(
      {
        id: student._id,
        role: student.role
      },
      process.env.JWT_SECRET || process.env.jwt_secret,
      {
        expiresIn: "1d"
      }
    );

    // Store token in HttpOnly cookie
    res.cookie("token", token, authCookieOptions);

    res.json({
      success: true,
      message: "Login successful",
      token
    });

  } catch (error) {

    logger.error("Student login error", {
      error: error.message
    });

    return res.status(500).json({
      message: "Unable to login"
    });
  }
};


// STUDENT LOGOUT
export const logoutStudent = (req, res) => {

  res.clearCookie("token", authCookieOptions);

  logger.info("Student logged out successfully", {
    studentId: req.user?.id
  });

  return res.json({
    success: true,
    message: "Logout successful"
  });
};


// GET STUDENT PROFILE
export const getProfile = async (req, res) => {
  try {
    const student = await Student.findById(
      req.user.id
    ).select("-password");

    if (!student) {

      logger.warn("Profile retrieval failed: Student not found", {
        studentId: req.user.id
      });

      return res.status(404).json({
        message: "Student not found"
      });
    }

    logger.info("Student profile fetched successfully", {
      studentId: student._id
    });

    res.json({
      success: true,
      student
    });

  } catch (error) {

    logger.error("Error fetching student profile", {
      error: error.message
    });

    return res.status(500).json({
      message: "Unable to get profile"
    });
  }
};
