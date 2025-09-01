<template>
  <div
    class="flex flex-col h-full rounded-md border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/40"
    @dragenter.prevent="onDragEnter" @dragleave="onDragLeave" @dragover.prevent @drop="onDrop">
    <div class="flex items-center justify-between px-3 py-2 border-b border-gray-200 dark:border-gray-800">
      <div class="flex items-center gap-2">
        <span class="font-medium text-sm">{{ column.title }}</span>
        <UBadge size="xs" color="neutral" variant="subtle">{{ column.items.length }}</UBadge>
      </div>
      <slot name="column-actions" :column="column">
        <UButton size="xs" color="neutral" variant="ghost" icon="i-lucide-plus"
          @click="emit('createItem', column.id)" />
      </slot>
    </div>

    <div class="p-3 flex-1 overflow-y-auto">
      <transition-group name="kanban-fade" tag="div">
        <KanBanItem v-for="it in column.items" :key="it.id" :item="it" :column-id="column.id"
          @dragstart="draggingItemId = it.id" @dragend="draggingItemId = null" />
      </transition-group>

      <div v-if="isDragOver"
        class="mt-2 text-center text-xs border-2 border-dashed border-primary/50 rounded p-3 text-primary/70">
        Перетащите сюда
      </div>
      <div v-else-if="!column.items.length" class="mt-2 text-center text-xs text-gray-500 dark:text-gray-400">
        Пусто
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import KanBanItem from './KanBanItem.vue'

interface KanbanItemData {
  id: string
  name: string
  email: string
  status: string
  meta?: Record<string, unknown>
}

interface KanbanColumnData {
  id: string
  title: string
  items: KanbanItemData[]
}

const props = defineProps<{
  column: KanbanColumnData
}>()

const emit = defineEmits<{
  itemDrop: [payload: { itemId: string; from: string; to: string }]
  createItem: [columnId: string]
}>()

const isDragOver = ref(false)
const draggingItemId = ref<string | null>(null)

function onDragEnter(e: DragEvent) {
  e.preventDefault()
  isDragOver.value = true
}

function onDragLeave(e: DragEvent) {
  if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node)) {
    isDragOver.value = false
  }
}

function onDrop(e: DragEvent) {
  e.preventDefault()
  isDragOver.value = false
  const raw = e.dataTransfer?.getData('text/plain')
  if (!raw) return
  try {
    const data = JSON.parse(raw) as { id: string; from: string }
    if (data.from !== props.column.id) {
      emit('itemDrop', { itemId: data.id, from: data.from, to: props.column.id })
    }
  } catch {
    // ignore
  }
}
</script>

<style scoped>
.kanban-fade-move,
.kanban-fade-enter-active,
.kanban-fade-leave-active {
  transition: all .15s ease;
}

.kanban-fade-enter-from,
.kanban-fade-leave-to {
  opacity: 0;
  transform: translateY(4px);
}
</style>
