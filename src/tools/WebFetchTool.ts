// WebFetch Tool - Fetch web pages
// Similar to Claude Code's WebFetchTool

export const WebFetchTool = {
  name: 'WebFetch',
  description: 'Fetch content from a URL',

  async execute(args: { url: string; prompt?: string }): Promise<string> {
    const { url, prompt = 'Extract the main content' } = args

    try {
      const response = await fetch(url)
      const html = await response.text()

      // Simple HTML stripping
      const text = html
        .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
        .replace(/<[^>]+>/g, '\n')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/\n\s*\n/g, '\n')
        .trim()
        .slice(0, 10000)

      return text
    } catch (err) {
      return `Error: ${err instanceof Error ? err.message : String(err)}`
    }
  },
}