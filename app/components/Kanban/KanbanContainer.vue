<template>
  <div class="grid gap-4" :class="gridClass">
    <KanbanColumn v-for="col in columns" :key="col.id" :column="col" @item-drop="onItemDrop"
      @create-item="onCreateItem" />
  </div>
</template>

<script setup lang="ts">
import KanbanColumn from './KanbanColumn.vue'

interface Lead {
  id: string
  name: string
  email: string
  status?: string
}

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
  leads: Lead[] | null
  statuses?: { id: string; title: string }[]
  initialStatus?: string
  columnsPerRow?: number
}>()

const emit = defineEmits<{
  update: [payload: { id: string; status: string }]
  create: [payload: { status: string }]
}>()

const fallbackStatuses = [
  { id: 'inbox', title: 'Новые' },
  { id: 'in_progress', title: 'В работе' },
  { id: 'qualified', title: 'Квалифиц.' },
  { id: 'won', title: 'Сделка' }
]

const statuses = computed(() => props.statuses?.length ? props.statuses : fallbackStatuses)
const initialStatus = computed(() => props.initialStatus ?? statuses.value[0]?.id ?? '')

const columns = ref<KanbanColumnData[]>([])

watch(() => props.leads, (val) => {
  buildColumns(val || [])
}, { immediate: true })

function buildColumns(leads: Lead[]) {
  const map: Record<string, KanbanItemData[]> = {}
  if (!statuses.value.length) {
    columns.value = []
    return
  }
  for (const s of statuses.value) {
    map[s.id] = []
  }
  for (const l of leads) {
    const existing = l.status
    const st = existing && statuses.value.some(s => s.id === existing) ? existing : initialStatus.value
    if (!st) continue
    const bucket = map[st]
    if (bucket) {
      bucket.push({
        id: l.id,
        name: l.name,
        email: l.email,
        status: st
      })
    }
  }
  columns.value = statuses.value.map(s => ({
    id: s.id,
    title: s.title,
    items: map[s.id] || []
  }))
}

function onItemDrop(payload: { itemId: string; from: string; to: string }) {
  if (payload.from === payload.to) return
  const fromCol = columns.value.find(c => c.id === payload.from)
  const toCol = columns.value.find(c => c.id === payload.to)
  if (!fromCol || !toCol) return
  const idx = fromCol.items.findIndex(i => i.id === payload.itemId)
  if (idx === -1) return
  const item = fromCol.items.splice(idx, 1)[0]
  if (!item) return
  item.status = payload.to
  toCol.items.unshift(item)
  emit('update', { id: item.id, status: item.status })
}

function onCreateItem(columnId: string) {
  // Простое локальное добавление (на реальном проекте - модалка + POST)
  const name = prompt('Название лида')?.trim()
  if (!name) return
  const email = prompt('Email лида')?.trim() || 'no-email@example.com'
  const newItem: KanbanItemData = {
    id: crypto.randomUUID(),
    name,
    email,
    status: columnId
  }
  const col = columns.value.find(c => c.id === columnId)
  if (col) col.items.unshift(newItem)
  emit('create', { status: columnId })
}

const gridClass = computed(() => {
  const n = props.columnsPerRow || statuses.value.length
  return {
    'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4': n >= 4,
    'grid-cols-1 sm:grid-cols-2 md:grid-cols-3': n === 3,
    'grid-cols-1 sm:grid-cols-2': n === 2,
    'grid-cols-1': n <= 1
  }
})
</script>
