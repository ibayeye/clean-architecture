import { DataTypes } from "sequelize";
import db from "../db.js";
import ProductModel from "./productModel.js";
import UserModel from "./userModel.js";

const OrderModel = db.define("Order", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    total: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    status: {
        type: DataTypes.ENUM("pending", "success", "failed"),
        allowNull: false,
        defaultValue: "pending",
    }
}, {
    freezeTableName: true,
    tableName: "orders",
    timestamps: true
});

ProductModel.hasMany(OrderModel, {
    foreignKey: "productId",
    as: "orders"
});

OrderModel.belongsTo(ProductModel, {
    foreignKey: "productId",
    as: "products"
});

UserModel.hasMany(OrderModel, {
    foreignKey: "userId",
    as: "orders"
});

OrderModel.belongsTo(UserModel, {
    foreignKey: "userId",
    as: "users"
});

export default OrderModel;