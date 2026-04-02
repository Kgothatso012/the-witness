// Grep Tool - Search file contents
// Using simple text search instead of ripgrep

import { readFileSync, readdirSync } from 'fs'
import { join, relative } from 'path'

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

    const results: string[] = []
    const matches: { file: string; line: string }[] = []

    function searchDir(dir: string) {
      try {
        const files = readdirSync(dir)
        for (const file of files) {
          if (file === 'node_modules' || file === '.git') continue
          const fullPath = join(dir, file)

          try {
            const stat = require('fs').statSync(fullPath)
            if (stat.isDirectory()) {
              searchDir(fullPath)
            } else if (file.endsWith('.ts') || file.endsWith('.js') || file.endsWith('.txt')) {
              const content = readFileSync(fullPath, 'utf-8')
              const lines = content.split('\n')
              lines.forEach((line, i) => {
                if (line.toLowerCase().includes(pattern.toLowerCase())) {
                  matches.push({
                    file: relative(path, fullPath),
                    line: `${i + 1}: ${line.slice(0, 100)}`
                  })
                }
              })
            }
          } catch {
            // Skip inaccessible files
          }
        }
      } catch {
        // Skip inaccessible directories
      }
    }

    searchDir(path)

    if (matches.length === 0) {
      return 'No matches found'
    }

    if (output_mode === 'files_with_matches') {
      const files = [...new Set(matches.map(m => m.file))]
      return files.slice(0, head_limit).join('\n')
    }

    if (output_mode === 'count') {
      return `Found ${matches.length} matches`
    }

    return matches.slice(0, head_limit).map(m => `${m.file}:${m.line}`).join('\n')
  },
}