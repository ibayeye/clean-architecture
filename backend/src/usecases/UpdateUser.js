import { DomainError } from "../domain/errors/DomainError.js";
import { User } from "../domain/User.js";

export class UpdateUser {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute(id, updateData) {
    // ambil user lama
    const existing = await this.userRepository.findById(id);
    if (!existing) {
      throw new DomainError("User not found", 404);
    }
    const existingUser = await this.userRepository.findByEmail(updateData.email);
    if (existingUser) {
      throw new DomainError("Email already exists", 400);
    }

    // gabung data lama + baru
    const updatedUser = new User({ ...existing, ...updateData });

    return await this.userRepository.update(id, updatedUser);
  }
}