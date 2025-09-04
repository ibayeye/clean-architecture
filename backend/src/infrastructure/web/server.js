import express from "express";
import db from "../db/db.js";
import userRoutes from "./routes/UserRoutes.js";
import UserModel from "../db/models/userModel.js";
import morgan from "morgan";
import { seedAdmin } from "../db/seeders/seedAdmin.js";
const app = express();

// Middleware
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", userRoutes);

(async () => {
    await db.sync({ alter: false });

    console.log("Database synced");
    // await seedAdmin();
})();

export default app;