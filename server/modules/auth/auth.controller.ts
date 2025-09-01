import type { LoginDto } from "./auth.dto";
import type { z } from "zod";
import type { AuthService } from "./auth.service";

type Deps = { authService: AuthService }


export class AuthController {
    constructor(private deps: Deps) { }

    async login(body: z.infer<typeof LoginDto>) {
        const user = await this.deps.authService.login(body);
        if (!user) throw new Error("Invalid credentials");

        return user;
    }
}