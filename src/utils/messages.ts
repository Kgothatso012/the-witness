// Message utilities - from Claude Code architecture

export function createUserMessage(content: string): { role: 'user'; content: string } {
  return { role: 'user', content }
}

export function createAssistantMessage(content: string): { role: 'assistant'; content: string } {
  return { role: 'assistant', content }
}

export function normalizeMessagesForAPI(messages: { role: 'user' | 'assistant'; content: string }[]) {
  return messages.map(m => ({
    role: m.role,
    content: m.content,
  }))
}