// Write Tool - Write files to filesystem
// Similar to Claude Code's FileWriteTool

import { writeFileSync } from 'fs'
import { mkdirSync, existsSync } from 'fs'
import { dirname } from 'path'

export const WriteTool = {
  name: 'Write',
  description: 'Write content to a file',

  async execute(args: { file_path: string; content: string }): Promise<string> {
    const { file_path, content } = args

    try {
      // Ensure directory exists
      const dir = dirname(file_path)
      if (!existsSync(dir)) {
        mkdirSync(dir, { recursive: true })
      }

      writeFileSync(file_path, content, 'utf-8')
      return `Wrote to ${file_path}`
    } catch (err) {
      return `Error: ${err instanceof Error ? err.message : String(err)}`
    }
  },
}