import { DataTypes } from 'sequelize';
import db from '../db.js';

const UserModel = db.define("User", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    role: {
        type: DataTypes.ENUM("customer", "admin", "superadmin"),
        allowNull: false,
        defaultValue: "customer",
    }
}, {
    freezeTableName: true,
    tableName: "users",
    timestamps: true
});

export default UserModel;
