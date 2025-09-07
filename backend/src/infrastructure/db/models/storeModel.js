import { DataTypes } from "sequelize";
import db from "../db.js";
import UserModel from "./userModel.js";

const StoreModel = db.define("Store", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    address: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    phone: {
        type: DataTypes.STRING(10),
        allowNull: false,
        validate: {
            is: /^[0-9+\-() ]+$/i,
        }
    }
}, {
    freezeTableName: true,
    tableName: "store",
    timestamps: true
});

UserModel.hasOne(StoreModel, {
    foreignKey: "userId",
    as: "store"
});

StoreModel.belongsTo(UserModel, {
    foreignKey: "userId",
    as: "users"
});

export default StoreModel;