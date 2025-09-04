import { Sequelize } from "sequelize";
import dotenv from 'dotenv';

dotenv.config();
const db = new Sequelize({
    host: process.env.DB_HOST,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    dialect: "mysql",
});

db.authenticate()
    .then(() => console.log("DB Connected"))
    .catch(err => console.log("DB Connection error:", err))

export default db;