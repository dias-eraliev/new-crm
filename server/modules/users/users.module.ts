import type { AwilixContainer, NameAndRegistrationPair } from 'awilix'
import { asClass, Lifetime } from 'awilix'
import { UsersService } from './users.service'
import type { Cradle } from '~~/server/types/cradle'

export function registerUsersModule(container: AwilixContainer) {
    const regs = {
        usersService: asClass(UsersService, { lifetime: Lifetime.SCOPED }),     // на запрос
    } satisfies NameAndRegistrationPair<Cradle>

    container.register(regs)
}
