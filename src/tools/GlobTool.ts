// Glob Tool - Find files by pattern
// Similar to Claude Code's GlobTool

import { globSync } from 'glob'

export const GlobTool = {
  name: 'Glob',
  description: 'Find files matching a glob pattern',

  async execute(args: { pattern: string; path?: string }): Promise<string> {
    const { pattern, path = '.' } = args

    try {
      const files = globSync(pattern, { cwd: path })
      if (files.length === 0) {
        return 'No files found'
      }
      return files.sort().join('\n')
    } catch (err) {
      return `Error: ${err instanceof Error ? err.message : String(err)}`
    }
  },
}