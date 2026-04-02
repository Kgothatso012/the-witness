// Edit Tool - Edit files
// Similar to Claude Code's FileEditTool

import { readFileSync, writeFileSync } from 'fs'

export const EditTool = {
  name: 'Edit',
  description: 'Make exact string replacements in a file',

  async execute(args: {
    file_path: string
    old_string: string
    new_string: string
    replace_all?: boolean
  }): Promise<string> {
    const { file_path, old_string, new_string, replace_all } = args

    try {
      const content = readFileSync(file_path, 'utf-8')

      let newContent: string
      if (replace_all) {
        newContent = content.split(old_string).join(new_string)
      } else {
        if (!content.includes(old_string)) {
          return `Error: old_string not found in file`
        }
        newContent = content.replace(old_string, new_string)
      }

      writeFileSync(file_path, newContent, 'utf-8')
      return `Edited ${file_path}`
    } catch (err) {
      return `Error: ${err instanceof Error ? err.message : String(err)}`
    }
  },
}