import type { PrismaClient } from "~~/generated/prisma"
import type { UsersService } from "../modules/users/users.service";
import type { AuthController } from "../modules/auth/auth.controller";
import type { AuthService } from "../modules/auth/auth.service";

export type Cradle = {
    prisma: PrismaClient;
    usersService: UsersService;
    userService: UsersService;
    authController: AuthController;
    authService: AuthService;
}