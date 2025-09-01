<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const items: NavigationMenuItem[][] = [[{
    label: 'Главная',
    icon: 'i-lucide-house',
    to: '/',
}, {
    label: 'Лиды',
    icon: 'i-lucide-inbox',
    badge: '4',
    to: '/leads',
}, {
    label: 'Открытая линия',
    icon: 'i-lucide-phone',
    to: '/open-line'
}, {
    label: 'Настройки',
    icon: 'i-lucide-settings',
    defaultOpen: true,
    children: [{
        label: 'Общие'
    }, {
        label: 'Участники'
    }, {
        label: 'Уведомления'
    }]
}], [{
    label: 'Feedback',
    icon: 'i-lucide-message-circle',
    to: 'https://github.com/nuxt-ui-pro/dashboard',
    target: '_blank'
}, {
    label: 'Help & Support',
    icon: 'i-lucide-info',
    to: 'https://github.com/nuxt/ui-pro',
    target: '_blank'
}]]
</script>

<template>
    <UDashboardGroup>
        <UDashboardSidebar collapsible resizable :ui="{ footer: 'border-t border-default' }">
            <template #header="{ collapsed }">
                <NuxtLink to="/" class="flex flex-row flex-nowrap items-center justify-center gap-1.5">
                    <NuxtImg src="/imgs/logo.png" :width="30" />
                    <span v-show="!collapsed">LOGO</span>
                </NuxtLink>
            </template>

            <template #default="{ collapsed }">
                <UButton :label="collapsed ? undefined : 'Search...'" icon="i-lucide-search" color="neutral"
                    variant="outline" block :square="collapsed">
                    <template v-if="!collapsed" #trailing>
                        <div class="flex items-center gap-0.5 ms-auto">
                            <UKbd value="meta" variant="subtle" />
                            <UKbd value="K" variant="subtle" />
                        </div>
                    </template>
                </UButton>

                <UNavigationMenu :collapsed="collapsed" :items="items[0]" orientation="vertical" />

                <UNavigationMenu :collapsed="collapsed" :items="items[1]" orientation="vertical" class="mt-auto" />
            </template>

            <template #footer="{ collapsed }">
                <UButton :avatar="{
                    src: 'https://github.com/benjamincanac.png'
                }" :label="collapsed ? undefined : 'Benjamin'" color="neutral" variant="ghost" class="w-full"
                    :block="collapsed" />
            </template>
        </UDashboardSidebar>
        <div class="w-full p-5">
            <slot />
        </div>
    </UDashboardGroup>
</template>
