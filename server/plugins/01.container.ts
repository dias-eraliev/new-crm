import { createContainer, InjectionMode, asValue, type AwilixContainer } from 'awilix'
import { PrismaClient } from '@@/generated/prisma'
import { registerUsersModule } from '@@/server/modules/users/users.module'
import { registerAuthModule } from '../modules/auth/auth.module'
import type { Cradle } from '../types/cradle'

declare global {
    // храним root-контейнер на процесс
    var __DI__: AwilixContainer | undefined
    var __PRISMA__: PrismaClient | undefined
}

export default defineNitroPlugin(() => {
    // создаём root-контейнер один раз на процесс
    const container = createContainer<Cradle>({ injectionMode: InjectionMode.PROXY })
    const prisma = global.__PRISMA__ ?? new PrismaClient()
    if (!global.__PRISMA__) global.__PRISMA__ = prisma

    container.register({
        prisma: asValue(prisma),       // singleton провайдер БД
    })

    // регистрируем доменные модули
    registerUsersModule(container);
    registerAuthModule(container);

    global.__DI__ = container
})
