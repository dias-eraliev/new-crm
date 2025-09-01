<template>
  <div
    class="kanban-item"
    :draggable="true"
    @dragstart="onDragStart"
    @dragend="onDragEnd"
  >
    <UCard
      :ui="{
        root: 'cursor-grab active:cursor-grabbing select-none transition',
        body: 'p-3'
      }"
      :class="[
        dragging ? 'opacity-50 ring-2 ring-primary/50' : 'hover:shadow-sm',
      ]"
    >
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0">
          <p class="font-medium text-sm truncate">{{ item.name }}</p>
          <p class="text-[11px] text-gray-500 dark:text-gray-400 truncate">{{ item.email }}</p>
        </div>
        <slot name="actions" :item="item">
          <!-- Можно вставить кнопки действий через слот -->
        </slot>
      </div>
    </UCard>
  </div>
</template>

<script setup lang="ts">
interface KanbanItemData {
  id: string
  name: string
  email: string
  status: string
  meta?: Record<string, unknown>
}

const props = defineProps<{
  item: KanbanItemData
  columnId: string
}>()

const emit = defineEmits<{
  dragstart: [payload: { id: string; from: string }]
  dragend: []
}>()

const dragging = ref(false)

function onDragStart(e: DragEvent) {
  dragging.value = true
  e.dataTransfer?.setData('text/plain', JSON.stringify({
    id: props.item.id,
    from: props.columnId
  }))
  e.dataTransfer?.setData('application/x-kanban-item', props.item.id)
  emit('dragstart', { id: props.item.id, from: props.columnId })
}

function onDragEnd() {
  dragging.value = false
  emit('dragend')
}
</script>

<style scoped>
.kanban-item + .kanban-item {
  margin-top: 0.5rem;
}
</style>
