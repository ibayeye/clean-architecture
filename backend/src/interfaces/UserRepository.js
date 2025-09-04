export class UserRepository {
    /**
     * @param {Object} userData
     * @returns {Promise<Object>}
     */
    async create(userData) {
        throw new Error("Method not implemented");
    }

    /**
     * @returns {Promise<Array>}
     */
    async findAll() {
        throw new Error("Method not implemented");
    }

    /**
     * @param {string} id
     * @returns {Promise<Object|null>}
     */
    async findById(id) {
        throw new Error("Method not implemented");
    }

    /**
     * @param {string} id
     * @param {Object} updateData
     * @returns {Promise<Object>}
     */
    async update(id, updateData) {
        throw new Error("Method not implemented");
    }

    /**
     * @param {string} id
     * @returns {Promise<boolean>}
     */
    async delete(id) {
        throw new Error("Method not implemented");
    }
}