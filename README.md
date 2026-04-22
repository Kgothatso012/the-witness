# The Witness ✝️

> Bible AI Application — a reverent AI preacher powered by MiniMax API. Scripture study and theological Q&A grounded in Scripture.

The Witness is an AI-powered Bible study companion built with reverence and theological care. It draws from Scripture to answer questions, offer devotionals, and guide reflective study — never replacing the Spirit, always pointing back to the Word.

## Features

- **Scripture-Grounded Answers** — Every response rooted in Bible references
- **Topic Study** — Search Scripture by theme (grace, faith, salvation, etc.)
- **Devotional Generator** — Daily devotional based on calendar context
- **Chapter Summaries** — Long chapter breakdown with key themes
- **Cross-References** — Links between related Scripture passages
- **Prayer Prompts** — Scripture-based prayer starters

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + Vite |
| AI | MiniMax API (chat completions) |
| Bible Data | Local JSON scripture database |
| Styling | Tailwind CSS |
| Deploy | Vercel / Static hosting |

## Getting Started

```bash
# Clone
git clone https://github.com/Kgothatso012/the-witness.git
cd the-witness

# Install
npm install

# Add API key
cp .env.example .env
# Add VITE_MINIMAX_API_KEY=your_key to .env

# Run
npm run dev
```

## Design Principles

1. **Reverence** — No casual or flippant language; Christ's name always honored
2. **Clarity** — Scripture before commentary; answer what is asked
3. **Humility** — AI is a tool, not a pastor; always point to community and prayer
4. **Accessibility** — Works for new believer and theologian alike

## License

MIT
