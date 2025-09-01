<template>
  <div>
    <NuxtRouteAnnouncer />
    <UApp :locale="ru">
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </UApp>
  </div>
</template>

<script setup lang="ts">
import { ru } from "@nuxt/ui-pro/locale"
</script>