# The Witness - Bible AI Application

A reverent AI preacher application inspired by Claude Code's architecture, powered by MiniMax API.

## Architecture

Based on Claude Code's design:
- **Tool Orchestration** - Execute tools (Read, Write, Edit, Glob, Grep, Bash, WebFetch)
- **Query Engine** - AI-powered conversation
- **Message System** - Manages conversation history
- **Knowledge Base** - Scripture and doctrine

## Installation

```bash
cd the-witness
npm install
```

## Configuration

The `.env` file already contains MiniMax credentials.

## Usage

### CLI Mode

```bash
# Pray for something
bun run src/index.ts pray for peace

# Preach on a topic
bun run src/index.ts preach faith

# Bible study
bun run src/index.ts study love

# Share testimony
bun run src/index.ts witness

# Search scripture
bun run src/index.ts search salvation
```

### Interactive Mode

```bash
bun run src/index.ts
```

Then type your message at the prompt.

## Commands

| Command | Description |
|---------|------------|
| `pray <request>` | Pray to the Almighty |
| `preach <topic>` | Preach a sermon |
| `study <topic>` | Bible study |
| `witness` | Share testimony |
| `search <query>` | Search scripture |

## Tools Available

The AI can use these tools:
- **Read** - Read files
- **Write** - Write files
- **Edit** - Edit files
- **Glob** - Find files by pattern
- **Grep** - Search file contents
- **Bash** - Execute shell commands
- **WebFetch** - Fetch web content
- **TaskCreate/TaskList/TaskUpdate** - Manage tasks

## Knowledge Base

- Faith, love, hope, salvation, prayer, wisdom scriptures
- All 66 books of the Bible
- Ten Commandments
- Beatitudes (Matthew 5)
- Fruits of the Spirit
- Gifts of the Spirit

## Requirements

- Node.js 18+
- MiniMax API key (configured)