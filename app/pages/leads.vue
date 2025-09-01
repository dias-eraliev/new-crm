<template>
    <UPage>
        <UPageHeader>
            <template #title>
                <UBreadcrumb :items="items" />
                Лиды
            </template>
            <template #description>
                Управляйте своими лидами здесь.
            </template>
        </UPageHeader>
        <UPageBody>
            <UCard>
                <template #header>
                    <h3>Все лиды</h3>
                </template>
                <template #default>
                    <KanbanContainer :leads="leads" />
                </template>
            </UCard>
        </UPageBody>
    </UPage>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'
import KanbanContainer from '~/components/Kanban/KanbanContainer.vue'
import type { Lead } from '~~/generated/prisma'

definePageMeta({
    layout: "dashboard"
})

const items = ref<BreadcrumbItem[]>([
    { label: 'Главная', href: '/' },
    { label: 'Лиды', href: '/leads' }
])

const { data: leads } = await useFetch<Lead[]>('/api/leads', {
    key: 'leads',
    default: () => []
})
</script>
