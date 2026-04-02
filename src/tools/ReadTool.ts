// Read Tool - Read files from filesystem
// Similar to Claude Code's FileReadTool

import { readFileSync } from 'fs'
import { statSync } from 'fs'

export const ReadTool = {
  name: 'Read',
  description: 'Read a file from the local filesystem',

  async execute(args: { file_path: string; limit?: number; offset?: number }): Promise<string> {
    const { file_path, limit, offset } = args

    try {
      const stats = statSync(file_path)

      if (stats.isDirectory()) {
        return `Error: ${file_path} is a directory`
      }

      const content = readFileSync(file_path, 'utf-8')

      // Handle offset/limit
      let lines = content.split('\n')
      if (offset) {
        lines = lines.slice(offset)
      }
      if (limit) {
        lines = lines.slice(0, limit)
      }

      return lines.join('\n')
    } catch (err) {
      return `Error: ${err instanceof Error ? err.message : String(err)}`
    }
  },
}