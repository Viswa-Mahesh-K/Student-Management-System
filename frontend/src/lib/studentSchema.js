import { z } from "zod";

const clean = (text) => text.replace(/[<>]/g, "");

export const studentSchema = z.object({
  Name: z
    .string()
    .trim()
    .min(4, "Minimum character is 4")
    .max(20, "Maximum character is 20")
    .regex(/^[A-Za-z ]+$/, "Invalid Name")
    .transform(clean),

  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Enter valid email"),

  age: z
    .coerce.number("Age must be a number")
    .int("Age must be an Whole number")
    .min(18, "Minimum age should be 18!")
    .max(80, "Maximum age should not be more than 80!"),

   department: z.enum(["CSE","ECE", "MECH", "CSBS"],{
    message:"Select a valid department",
  })
});

export default studentSchema;