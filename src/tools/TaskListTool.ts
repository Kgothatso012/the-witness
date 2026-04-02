// TaskList Tool - List tasks

import { listTasks } from '../services/tools/taskStorage.js'

export const TaskListTool = {
  name: 'TaskList',
  description: 'List all tasks',

  async execute(): Promise<string> {
    const all = listTasks()
    if (all.length === 0) {
      return 'No tasks'
    }

    let output = ''
    for (const task of all) {
      output += `#${task.id}. [${task.status}] ${task.subject}\n`
    }
    return output
  },
}