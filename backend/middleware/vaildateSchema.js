function validateSchema(req, res, next) {
    const { name, email, department, age } = req.body;
    const parsedAge = typeof age === "number" ? age : Number(age);
    const valid =
        typeof name === "string" && name.trim() !== "" &&
        typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) &&
        typeof department === "string" && department.trim() !== "" &&
        Number.isInteger(parsedAge) && parsedAge >= 18 && parsedAge <= 50;

    if (!valid) {
        return res.status(400).json({
            message: "Invalid student data",
            success: false
        });
    }

    req.body.name = name.trim();
    req.body.email = email.trim().toLowerCase();
    req.body.department = department.trim();
    req.body.age = parsedAge;
    next();
}

export default validateSchema