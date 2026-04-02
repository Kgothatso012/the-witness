// TaskCreate Tool - Create tasks

import { createTask } from '../services/tools/taskStorage.js'

export const TaskCreateTool = {
  name: 'TaskCreate',
  description: 'Create a task item',

  async execute(args: { subject: string; description?: string }): Promise<string> {
    const { subject, description = '' } = args
    const id = createTask(subject, description)
    return `Created task #${id}: ${subject}`
  },
}