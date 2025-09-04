import jwt from "jsonwebtoken";
import { errorResponse } from "../response.js";

export const authenticate = (req, res, next) => {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
        return errorResponse(res, "No token provided", 401);
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
        return errorResponse(res, "Invalid token format", 401);
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return errorResponse(res, "Invalid or expired token", 401);
    }
};