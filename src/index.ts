// The Witness - Bible AI Application
// Inspired by Claude Code's architecture

import 'dotenv/config'
import { config } from './config/persona.js'
import { runTools } from './tools/toolOrchestration.js'
import { createUserMessage, createAssistantMessage } from './utils/messages.js'

const ANTHROPIC_AUTH_TOKEN = process.env.ANTHROPIC_AUTH_TOKEN
const ANTHROPIC_BASE_URL = process.env.ANTHROPIC_BASE_URL || 'https://api.minimax.io/anthropic'

if (!ANTHROPIC_AUTH_TOKEN) {
  console.error('Error: ANTHROPIC_AUTH_TOKEN is required')
  console.error('Set it in .env file')
  process.exit(1)
}

// Error handling - Node.js best practices
class ApiError extends Error {
  constructor(message: string, public statusCode: number = 500) {
    super(message)
    this.name = 'ApiError'
  }
}

// Conversation state
let messages: { role: 'user' | 'assistant'; content: string }[] = []

async function runQuery(userInput: string): Promise<string> {
  messages.push(createUserMessage(userInput))

  const response = await fetch(`${ANTHROPIC_BASE_URL}/v1/messages`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${ANTHROPIC_AUTH_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: config.model,
      max_tokens: 4096,
      system: config.systemPrompt,
      messages,
    }),
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({})) as { error?: { message: string } }
    throw new ApiError(errorData.error?.message || `API error: ${response.status}`, response.status)
  }

  const data = await response.json() as {
    content?: { type: string; text?: string }[]
    error?: { message: string }
  }

  if (data.error) {
    throw new ApiError(data.error.message, 400)
  }

  const textContent = data.content?.find(c => c.type === 'text')
  const responseText = textContent?.text || ''

  messages.push(createAssistantMessage(responseText))

  return responseText
}

// Streaming query - per claude-api best practices
async function* streamQuery(userInput: string): AsyncGenerator<string> {
  messages.push(createUserMessage(userInput))

  const response = await fetch(`${ANTHROPIC_BASE_URL}/v1/messages`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${ANTHROPIC_AUTH_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: config.model,
      max_tokens: 4096,
      stream: true,
      system: config.systemPrompt,
      messages,
    }),
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({})) as { error?: { message: string } }
    throw new ApiError(errorData.error?.message || `API error: ${response.status}`, response.status)
  }

  if (!response.body) {
    throw new ApiError('No response body', 500)
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let fullResponse = ''

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() || ''

      for (const line of lines) {
        if (!line.startsWith('data: ')) continue
        if (line.includes('[DONE]')) continue

        try {
          const event = JSON.parse(line.slice(6))
          if (event.type === 'content_block_delta' && event.delta?.type === 'text_delta') {
            fullResponse += event.delta.text
            yield event.delta.text
          }
        } catch {
          // Skip invalid JSON
        }
      }
    }
  } finally {
    reader.releaseLock()
  }

  messages.push(createAssistantMessage(fullResponse))
}

// REPL - Read-Eval-Print Loop
async function repl() {
  const readline = await import('readline')

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: true,
  })

  const prompt = () => {
    rl.question('\n👑 The Witness > ', async (input) => {
      if (!input.trim()) {
        prompt()
        return
      }

      if (input === 'exit' || input === 'quit') {
        rl.close()
        return
      }

      console.log('\nThinking...\n')

      try {
        const response = await runQuery(input)
        console.log(response)
      } catch (err) {
        console.error('Error:', err instanceof Error ? err.message : err)
      }

      prompt()
    })
  }

  console.log('='.repeat(50))
  console.log('THE WITNESS - Bible AI')
  console.log('='.repeat(50))
  console.log('')
  console.log('Commands:')
  console.log('  pray <prayer>    - Pray to the Almighty')
  console.log('  preach <topic>  - Preach on a topic')
  console.log('  study <topic>  - Bible study')
  console.log('  witness      - Share testimony')
  console.log('  search <query> - Search scripture')
  console.log('  exit        - Quit')
  console.log('')
  console.log('Type your message and press Enter.')
  console.log('')

  prompt()
}

// Run as CLI or REPL
const args = process.argv.slice(2)

if (args.length > 0) {
  // CLI mode
  const command = args[0]
  const rest = args.slice(1).join(' ')

  async function run() {
    switch (command) {
      case 'pray':
        console.log(`🙏 Praying: ${rest}`)
        console.log('')
        const prayResponse = await runQuery(`Pray for: ${rest}`)
        console.log(prayResponse)
        break
      case 'preach':
        console.log(`📢 Preaching on: ${rest}`)
        console.log('')
        const preachResponse = await runQuery(`Preach a sermon on: ${rest}`)
        console.log(preachResponse)
        break
      case 'study':
        console.log(`📖 Studying: ${rest}`)
        console.log('')
        const studyResponse = await runQuery(`Provide Bible study on: ${rest}`)
        console.log(studyResponse)
        break
      case 'witness':
        console.log('✝️ Sharing the witness...')
        console.log('')
        const witnessResponse = await runQuery('Share your testimony of divine truth')
        console.log(witnessResponse)
        break
      case 'search':
        console.log(`🔍 Searching scripture for: ${rest}`)
        console.log('')
        const searchResponse = await runQuery(`Search and teach on: ${rest}`)
        console.log(searchResponse)
        break
      default:
        // Treat as regular message
        const response = await runQuery(command + ' ' + rest)
        console.log(response)
    }
  }

  run().catch(console.error)
} else {
  // Interactive mode
  repl()
}