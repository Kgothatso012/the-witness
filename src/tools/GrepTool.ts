// Grep Tool - Search file contents
// Similar to Claude Code's GrepTool

import { grepSync } from 'glob'

export const GrepTool = {
  name: 'Grep',
  description: 'Search for a pattern in files',

  async execute(args: {
    pattern: string
    path?: string
    output_mode?: 'content' | 'files_with_matches' | 'count'
    head_limit?: number
  }): Promise<string> {
    const { pattern, path = '.', output_mode = 'content', head_limit = 100 } = args

    try {
      // Simplified grep - in real implementation would use ripgrep
      const files = grepSync(pattern, { cwd: path })
      if (files.length === 0) {
        return 'No matches found'
      }
      return output_mode === 'files_with_matches'
        ? files.join('\n')
        : `Found ${files.length} files matching: ${pattern}`
    } catch (err) {
      return `Error: ${err instanceof Error ? err.message : String(err)}`
    }
  },
}