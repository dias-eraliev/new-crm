import type { UsersService } from "../users/users.service";
import { compare } from "bcryptjs"

type Deps = {
    usersService: UsersService
}

export class AuthService {
    constructor(private deps: Deps) { }

    async login({ email, password }: { email: string, password: string }) {
        const user = await this.deps.usersService.getUserByEmail(email);
        if (!user) throw new Error("User not found");

        const isValid = await this.comparePasswords(password, user.password);
        if (!isValid) throw new Error("Invalid password");

        return user;
    }

    private comparePasswords(plain: string, hashed: string) {
        return compare(plain, hashed);
    }
}