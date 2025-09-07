export class User {
    constructor({ id, name, email, password, role = "customer" }) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;

        this.validate();
    }

    validate() {
        if (!this.name || this.name.length < 3) {
            throw new Error("Name must be at least 3 characters long");
        }

        if (!this.email || !this.email.includes("@")) {
            throw new Error("Invalid email format");
        }

        if (!this.password || this.password.length < 6) {
            throw new Error("Password must be at least 6 characters long");
        }

        if (!["user", "admin"].includes(this.role)) {
            throw new Error("Role must be either 'user' or 'admin'");
        }
    }
}