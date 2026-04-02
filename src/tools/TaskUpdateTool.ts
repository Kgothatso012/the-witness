// TaskUpdate Tool - Update task status

import { getTask, updateTask } from '../services/tools/taskStorage.js'

export const TaskUpdateTool = {
  name: 'TaskUpdate',
  description: 'Update a task status',

  async execute(args: {
    taskId: string
    status?: 'pending' | 'in_progress' | 'completed'
    subject?: string
    description?: string
  }): Promise<string> {
    const { taskId, status = 'pending' } = args
    const id = parseInt(taskId)

    const task = getTask(id)
    if (!task) {
      return `Task #${id} not found`
    }

    updateTask(id, { status })

    return `Updated task #${id}: ${status}`
  },
}