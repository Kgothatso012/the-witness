// TaskStorage - In-memory task store
// Shared state for tasks

export const tasks = new Map<number, { subject: string; description: string; status: string }>()
export let taskId = 1

export function createTask(subject: string, description: string = ''): number {
  const id = taskId++
  tasks.set(id, { subject, description, status: 'pending' })
  return id
}

export function getTask(id: number) {
  return tasks.get(id)
}

export function updateTask(id: number, updates: Partial<{ subject: string; description: string; status: string }>) {
  const task = tasks.get(id)
  if (task) {
    tasks.set(id, { ...task, ...updates })
  }
  return task
}

export function listTasks() {
  return Array.from(tasks.entries()).map(([id, task]) => ({ id, ...task }))
}