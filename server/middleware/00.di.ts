import type { AwilixContainer } from 'awilix'
import { asValue } from 'awilix'
import type { Cradle } from '../types/cradle'

declare module 'h3' {
    interface H3EventContext {
        di: AwilixContainer<Cradle>
        reqId: string
    }
}

export default defineEventHandler((event) => {
    const root = globalThis.__DI__
    if (!root) throw new Error('DI root container is not initialized')

    // создаём скопированный на запрос контейнер
    const scope = root.createScope()
    const reqId = crypto.randomUUID()

    scope.register({
        event: asValue(event),               // доступ к H3Event внутри сервисов
        headers: asValue(getHeaders(event)), // заголовки запроса (если нужно)
        reqId: asValue(reqId),               // корреляция логов и т.д.
    })

    event.context.di = scope
    event.context.reqId = reqId
})
