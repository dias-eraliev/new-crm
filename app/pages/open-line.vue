<template>
    <UPage>
        <UPageHeader>
            <template #title>
                <UBreadcrumb :items="items" />
                Открытая линия
            </template>
            <template #description>
                Управляйте своей открытой линией здесь.
            </template>
        </UPageHeader>
        <UPageBody>
            <UCard>
                <template #header>
                    <h3>Все сообщения</h3>
                </template>
                <template #default>
                    <p>Здесь будет список всех сообщений.</p>
                </template>
            </UCard>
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
    { label: 'Открытая линия', href: '/open-line' }
])

</script>
