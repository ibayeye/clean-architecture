import bcrypt from "bcryptjs";
import UserModel from "../models/userModel.js";

export const seedSuperAdmin = async () => {
    try {
        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;

        const existingAdmin = await UserModel.findOne({ where: { email } });
        if (existingAdmin) {
            console.log("Super Admin sudah ada, skip seeding.");
            return;
        }

        const hash = await bcrypt.hash(password, 10);

        await UserModel.create({
            name: "Super Admin",
            email,
            password: hash,
            role: "superadmin"
        });

        console.log("Super Admin berhasil dibuat:", email);
    } catch (err) {
        console.error("Gagal seeding super admin:", err.message);
    }
};
