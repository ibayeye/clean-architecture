import { DomainError } from "../domain/errors/DomainError.js";
import { User } from "../domain/User.js";

export class CreateUser {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    async execute(data) {
        const existingUser = await this.userRepository.findByEmail(data.email);
        if (existingUser) {
            throw new DomainError("Email already exists", 400);
        }
        // bikin entity baru
        const user = new User({
            name: data.name,
            email: data.email,
            password: data.password,
            role: "customer"
        });

        // simpan via repository (MySQL)
        return await this.userRepository.create(user);
    }
}