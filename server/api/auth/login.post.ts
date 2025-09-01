import { LoginDto } from "~~/server/modules/auth/auth.dto";

export default defineEventHandler(async (e) => {
    try {
        const body = await readValidatedBody(e, LoginDto.parse);
        const user = await e.context.di.cradle.authController.login(body);
        await setUserSession(e, user);
        return user;
    } catch (error) {
        if (error instanceof Error) {
            throw createError({
                statusCode: 400,
                message: error.message
            })
        } else {
            throw createError({
                statusCode: 500
            })
        }
    }
})