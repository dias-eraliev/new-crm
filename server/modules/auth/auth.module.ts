import type { AwilixContainer, NameAndRegistrationPair } from "awilix";
import { asClass, Lifetime } from "awilix";
import { AuthService } from "./auth.service";
import { AuthController } from "./auth.controller";
import type { Cradle } from "~~/server/types/cradle";

export const registerAuthModule = (container: AwilixContainer) => {
    const regs = {
        authService: asClass(AuthService, { lifetime: Lifetime.SCOPED }),
        authController: asClass(AuthController, { lifetime: Lifetime.SCOPED })
    } satisfies NameAndRegistrationPair<Cradle>

    container.register(regs)
};
