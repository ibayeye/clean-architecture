import { DataTypes } from "sequelize";
import db from "../db.js";
import UserModel from "./userModel.js";
import StoreModel from "./storeModel.js";

const ProductModel = db.define("Product", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    image: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    category: {
        type: DataTypes.ENUM("sembako", "rokok")
    },
    price: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    stock: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    freezeTableName: true,
    tableName: "products",
    timestamps: true
});

StoreModel.hasMany(ProductModel, {
    foreignKey: "storeId",
    as: "products"
});

ProductModel.belongsTo(StoreModel, {
    foreignKey: "storeId",
    as: "store"
});

export default ProductModel;