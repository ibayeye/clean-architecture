import express from "express";
import UserController from "../controllers/UserController.js";
import { authorize } from "../../../interfaces/http/middlewares/roleMiddlewares.js";
import { authenticate } from "../../../interfaces/http/middlewares/authMiddleware.js";
import { successResponse } from "../../../interfaces/http/response.js";

const router = express.Router();

router.get("/me", authenticate, UserController.me);
router.get("/users", authenticate, authorize(["admin"]), UserController.index);       // GET all users
router.get("/user/:id", authenticate, UserController.show);     // GET user by id
router.post("/user", UserController.store);      // CREATE new user
router.post("/user/login", UserController.findByEmail); // GET user by email
router.put("/user/:id", authenticate, UserController.update);   // UPDATE user
router.delete("/user/:id", authenticate, authorize(["admin"]), UserController.destroy); // DELETE user
router.post("/register-admin", authenticate, authorize(["admin"]), UserController.storeAdmin);

export default router;
