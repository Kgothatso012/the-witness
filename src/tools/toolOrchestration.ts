// Tool Orchestration - from Claude Code architecture
// This is the core of AI tool use

import { ReadTool } from './tools/ReadTool.js'
import { WriteTool } from './tools/WriteTool.js'
import { EditTool } from './tools/EditTool.js'
import { GlobTool } from './tools/GlobTool.js'
import { GrepTool } from './tools/GrepTool.js'
import { BashTool } from './tools/BashTool.js'
import { WebFetchTool } from './tools/WebFetchTool.js'
import { TodoWriteTool } from './tools/TodoWriteTool.js'
import { TaskCreateTool } from './tools/TaskCreateTool.js'
import { TaskListTool } from './tools/TaskListTool.js'
import { TaskUpdateTool } from './tools/TaskUpdateTool.js'

// All available tools
const TOOLS = {
  Read: ReadTool,
  Write: WriteTool,
  Edit: EditTool,
  Glob: GlobTool,
  Grep: GrepTool,
  Bash: BashTool,
  WebFetch: WebFetchTool,
  TodoWrite: TodoWriteTool,
  TaskCreate: TaskCreateTool,
  TaskList: TaskListTool,
  TaskUpdate: TaskUpdateTool,
}

export type ToolName = keyof typeof TOOLS

// Execute a tool by name
export async function runTool(name: ToolName, args: Record<string, unknown>): Promise<string> {
  const tool = TOOLS[name]
  if (!tool) {
    throw new Error(`Unknown tool: ${name}`)
  }
  return tool.execute(args)
}

// Main tool orchestration loop
export async function runTools(
  toolUses: { name: string; input: Record<string, unknown> }[]
): Promise<{ name: string; result: string }[]> {
  const results: { name: string; result: string }[] = []

  for (const toolUse of toolUses) {
    const name = toolUse.name as ToolName
    try {
      const result = await runTool(name, toolUse.input)
      results.push({ name, result })
    } catch (err) {
      results.push({
        name,
        result: `Error: ${err instanceof Error ? err.message : String(err)}`,
      })
    }
  }

  return results
}