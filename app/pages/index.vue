<template>
    <UPage>
        <UPageHeader>
            <template #title>
                <UBreadcrumb :items="items" />
                Добро пожаловать
            </template>
            <template #description>
                Управляйте своей панелью инструментов здесь.
            </template>
        </UPageHeader>
        <UPageBody>
            <p>This is the main content area.</p>
        </UPageBody>
    </UPage>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'

definePageMeta({
    layout: "dashboard"
})

const items = ref<BreadcrumbItem[]>([
    { label: 'Главная', href: '/' },
])

const { user } = useUserSession()
</script>