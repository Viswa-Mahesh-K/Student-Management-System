import request from "supertest";
import app from "../app.js";
//  import connectDB from "../config/db.js";
// import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config({ quiet: true });

import { connectTestDB, clearTestDB, closeTestDB } from "./setup.js";
import Student from "../model/Students.js";
import bcrypt from "bcrypt";

const agent = request.agent(app);

beforeAll(async () => {
  await connectTestDB();
}, 30000);

beforeEach(async () => {
  await clearTestDB();
  const hashedPassword = await bcrypt.hash("password123", 10);
  await Student.create({
    name: "Test Admin",
    email: "admin@test.com",
    department: "IT",
    age: 25,
    password: hashedPassword,
    role: "admin",
  });
  await agent.post("/api/students/login").send({
    email: "admin@test.com",
    password: "password123",
  });
}, 30000);

afterAll(async () => {
  await closeTestDB();
}, 30000);

describe("Student API Testing", () => {
  test("GET students", async () => {
    const response = await request(app).get("/api/student");
    expect(response.statusCode).toBe(200);
  });
});

test("POST student", async () => {
  const newStudent = {
    name: "godwin",
    email: "godwin@gmail.com",
    department: "Computer Science",
    age: 22,
    password: "godwin123456",
  };
  const response = await agent.post("/api/students").send(newStudent);

  expect(response.statusCode).toBe(201);
  expect(response.body.message).toBe("Student created successfully");
});

test("PUT student", async () => {
  const newStudent = {
    name: "god",
    email: `god_${Date.now()}@gmail.com`,
    department: "Computer Science",
    age: 22,
    password: "god123456",
  };
  const response = await agent.post("/api/students").send(newStudent);

  expect(response.statusCode).toBe(201);
  let studentId = response.body.student._id;

  const updateStudent = {
    name: "messi",
    email: `messi_${Date.now()}@gmail.com`,
    department: "Computer Science",
    age: 22,
  };
  const respons = await agent
    .put(`/api/students/${studentId}`)
    .send(updateStudent);

  expect(respons.statusCode).toBe(200);
});



// beforeAll(async () => {
//     await connectDB();
// });

// afterAll(async () => {
//     await mongoose.disconnect();
// },15000);

// describe("Student API Testing",()=>{
//     test("GET /api/student should return success",async()=>{
//         const response=await request(app).get("/api/student");
//         expect(response.status).toBe(200);
//         expect(response.body.message).toBe("student api");
//     });

//     test("GET /api/student should return success 401",async()=>{
//         const response=await request(app).get("/api/students");
//         expect(response.status).toBe(401);
//     });
// });

// const agent = request.agent(app);
// let studentId;

// const testStudent={
//     name:"Test Student",
//     email:"test@gmail.com",
//     department:"Computer Science",
//     age:22,
//     password:"test123456",
//     imageUrl:"imageUrl",
//     imagePublicId:"imagePublicId"
// };

// beforeAll(async()=>{
//     const login=await agent
//     .post("/api/students/login")
//     .set("Content-Type","application/json; charset=utf-8")
//     .send({
//         email:process.env.TEST_EMAIL,
//         password:process.env.TEST_PASSWORD
//     });

//     console.log("Login status:",login.status);
//     console.log("Login response:", login.body);

//     expect(login.status).toBe(200);
// },30000);

// afterAll(async()=>{
//     await mongoose.disconnect();
// },10000);

// describe("Student CRUD Testing",()=>{

//     test("POST - Add student",async()=>{
//         const response=await agent
//          .post("/api/students")
//          .send(testStudent);

//         expect(response.status).toBe(201);
//         expect(response.body.message).toBe("Student created successfully")

//         studentId=response.body.student_id;
//     });
// });