// Bash Tool - Execute shell commands
// Similar to Claude Code's BashTool

import { execSync } from 'child_process'

export const BashTool = {
  name: 'Bash',
  description: 'Execute a shell command',

  async execute(args: { command: string; timeout?: number }): Promise<string> {
    const { command, timeout = 30000 } = args

    try {
      const result = execSync(command, {
        encoding: 'utf-8',
        timeout: timeout / 1000,
        maxBuffer: 10 * 1024 * 1024,
      })
      return result || 'Command executed successfully'
    } catch (err) {
      if (err instanceof Error) {
        return `Error: ${err.message}`
      }
      return String(err)
    }
  },
}