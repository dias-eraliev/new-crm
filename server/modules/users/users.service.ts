import type { PrismaClient } from "@@/generated/prisma";

type Deps = {
    prisma: PrismaClient
}

export class UsersService {
    constructor(private deps: Deps) { }

    async getUserById(id: string) {
        return this.deps.prisma.user.findUnique({
            where: { id }
        });
    }

    async getUserByEmail(email: string) {
        return this.deps.prisma.user.findUnique({
            where: { email }
        });
    }
}