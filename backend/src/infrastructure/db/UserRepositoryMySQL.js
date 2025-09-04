import { UserRepository } from "../../interfaces/UserRepository.js";
import { User } from "../../domain/User.js";
import UserModel from "./models/userModel.js";
import bcrypt from "bcryptjs";

class UserRepositoryMySQL extends UserRepository {
    async create(userData) {
        userData.password = await bcrypt.hash(userData.password, 10);
        const user = await UserModel.create(userData);
        return new User(user.toJSON());
    }

    async findAll() {
        const users = await UserModel.findAll();
        return users.map(u => new User(u.toJSON()));
    }

    async findById(id) {
        const user = await UserModel.findByPk(id);
        return user ? new User(user.toJSON()) : null;
    }

    async findByEmail(email) {
        const user = await UserModel.findOne({ where: { email } });
        return user ? new User(user.toJSON()) : null;
    }

    async update(id, updateData) {
        const user = await UserModel.findByPk(id);
        if (!user) return null;
        if (updateData.password) {
            updateData.password = await bcrypt.hash(updateData.password, 10);
        }
        await user.update(updateData);
        return new User(user.toJSON());
    }

    async delete(id) {
        const deleted = await UserModel.destroy({ where: { id } });
        return deleted > 0;
    }
}

export default UserRepositoryMySQL;

