import express from "express";
import db from "../db/db.js";
import userRoutes from "./routes/UserRoutes.js";
import morgan from "morgan";

import UserModel from "../db/models/userModel.js";
import StoreModel from "../db/models/storeModel.js";
import ProductModel from "../db/models/productModel.js";
import OrderModel from "../db/models/orderModel.js";
import { seedSuperAdmin } from "../db/seeders/seedSuperAdmin.js";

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
    // await seedSuperAdmin();
})();

export default app;