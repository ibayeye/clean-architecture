export class DeleteUser {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    async execute(id) {
        const deleted = await this.userRepository.delete(id);
        if (!deleted) {
            throw new Error("User not found or already deleted");
        }
        return true;
    }
}