import UserRepositoryMySQL from "../../db/UserRepositoryMySQL.js";
import { CreateUser } from "../../../usecases/CreateUser.js";
import { GetAllUsers } from "../../../usecases/GetAllUsers.js";
import { GetUserById } from "../../../usecases/GetUserById.js";
import { UpdateUser } from "../../../usecases/UpdateUser.js";
import { DeleteUser } from "../../../usecases/DeleteUser.js";
import { FindByEmail } from "../../../usecases/FindByEmail.js";
import { successResponse, errorResponse } from "../../../interfaces/http/response.js";
import { CreateAdmin } from "../../../usecases/CreateAdmin.js";

const userRepo = new UserRepositoryMySQL();

class UserController {

    // ME
    static async me(req, res) {
        try {
            const user = await userRepo.findById(req.user.id);
            return successResponse(res, {
                user: {
                    ...user,
                    password: undefined
                }
            }, 200);
        } catch (err) {
            return errorResponse(res, err.message, err.statusCode || 500);
        }
    }
    // GET ALL USERS
    static async index(req, res) {
        try {
            const getAllUsers = new GetAllUsers(userRepo);
            const users = await getAllUsers.execute();

            if (!users.length) {
                return errorResponse(res, "Users not found", 404);
            }
            return successResponse(res, {
                users: users.map(user => {
                    const { password, ...rest } = user;
                    return rest;
                })
            }, 200);
        } catch (err) {
            return errorResponse(res, err.message, err.statusCode || 500);
        }
    }

    // GET USER BY ID
    static async show(req, res) {
        try {
            const getUserById = new GetUserById(userRepo);
            const user = await getUserById.execute(req.params.id);
            if (!user) return errorResponse(res, "User not found", 404);
            return successResponse(res, {
                user: {
                    ...user,
                    password: undefined
                }
            }, 200);
        } catch (err) {
            return errorResponse(res, err.message, err.statusCode || 500);
        }
    }

    // CREATE NEW USER
    static async store(req, res) {
        try {
            const createUser = new CreateUser(userRepo);
            const user = await createUser.execute(req.body);
            return successResponse(res, {
                user: {
                    ...user,
                    password: undefined
                },
            }, 201);
        } catch (err) {
            return errorResponse(res, err.message, err.statusCode || 500);
        }
    }

    // UPDATE USER
    static async update(req, res) {
        try {
            const updateUser = new UpdateUser(userRepo);
            const user = await updateUser.execute(req.params.id, req.body);
            return successResponse(res, {
                user: {
                    ...user,
                    password: undefined
                },
            }, 200);
        } catch (err) {
            return errorResponse(res, err.message, err.statusCode || 500);
        }
    }

    // DELETE USER
    static async destroy(req, res) {
        try {
            const deleteUser = new DeleteUser(userRepo);
            await deleteUser.execute(req.params.id);
            return res.json({ message: "User deleted successfully" });
        } catch (err) {
            return errorResponse(res, err.message, err.statusCode || 500);
        }
    }

    // FIND USER BY EMAIL / LOGIN
    static async findByEmail(req, res) {
        try {
            const findByEmail = new FindByEmail(userRepo);
            const user = await findByEmail.execute(req.body.email, req.body.password);
            return successResponse(res, user, 200);
        } catch (err) {
            return errorResponse(res, err.message, err.statusCode || 500);
        }
    }

    // CREATE ADMIN
    static async storeAdmin(req, res) {
        try {
            const createAdmin = new CreateAdmin(userRepo);
            const user = await createAdmin.execute({ ...req.body, role: "admin" });

            return successResponse(res, {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }, 201);
        } catch (err) {
            return errorResponse(res, err.message, err.statusCode || 500);
        }
    }
}

export default UserController;