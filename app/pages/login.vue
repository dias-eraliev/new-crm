<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

const toast = useToast()

const fields = [{
    name: 'email',
    type: 'text' as const,
    label: 'Email',
    placeholder: 'Enter your email',
    required: true
}, {
    name: 'password',
    label: 'Password',
    type: 'password' as const,
    placeholder: 'Enter your password'
}, {
    name: 'remember',
    label: 'Remember me',
    type: 'checkbox' as const
}]

const schema = z.object({
    email: z.email('Invalid email'),
    password: z.string().min(8, 'Must be at least 8 characters')
})

type Schema = z.output<typeof schema>

const { fetch: refreshSession } = useUserSession()


function onSubmit(payload: FormSubmitEvent<Schema>) {
    $fetch('/api/auth/login', {
        method: 'POST',
        body: payload.data
    }).then(async () => {
        await refreshSession();
        await navigateTo('/');
    }).catch((error) => {
        toast.add({ title: 'Login failed', description: error.message })
    });
}
</script>

<template>
    <div class="flex flex-col items-center justify-center gap-4 p-4 h-dvh">
        <UPageCard class="w-full max-w-md">
            <UAuthForm :schema="schema" title="Login" description="Enter your credentials to access your account."
                icon="i-lucide-user" :fields="fields" @submit="onSubmit" />
        </UPageCard>
    </div>
</template>
