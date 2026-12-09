import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {

    // Accept the browser cookie or an Authorization Bearer token (for API clients).
    const authorization = req.get("authorization");
    const bearerToken = authorization?.match(/^Bearer\s+(\S+)$/i)?.[1];
    const token = bearerToken || req.cookies?.token;

    if (!token) {
        return res.status(401).json({
            message: "Please login first"
        });
    }

    try {
        // Verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET || process.env.jwt_secret
        );

        // Store student information
        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid token"
        });
    }
};

export default authMiddleware;