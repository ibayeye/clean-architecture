import { errorResponse } from "../response.js";

export const authorize = (roles = []) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return errorResponse(res, "Forbidden: You don't have access", 403);
        }
        next();
    };
};
