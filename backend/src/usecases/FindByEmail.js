import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { DomainError } from "../domain/errors/DomainError.js";

export class FindByEmail {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    async execute(email, plainPassword) {

        const user = await this.userRepository.findByEmail(email);
        if (!user) {
            throw new DomainError("User not found", 404);
        }

        const isMatch = await bcrypt.compare(plainPassword, user.password);
        if (!isMatch) {
            throw new DomainError("Invalid password", 400);
        }

        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            token
        };
    }
}