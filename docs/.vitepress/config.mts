import { defineConfig } from 'vitepress'

const emojiList = {
  Burn: '<img src="/images/Burn.png" alt="Burn" class="game-icon" />',
}

function customEmojiPlugin(md) {
  md.core.ruler.after('inline', 'emoji_shortcodes', (state) => {
    for (const blockToken of state.tokens) {
      if (blockToken.type !== 'inline' || !blockToken.children) continue

      const nextChildren = []

      for (const token of blockToken.children) {
        if (token.type !== 'text') || !token.content.includes(':') {
          nextChildren.push(token)
          continue
        }

        const parts = token.content.split(/(:[A-Za-z0-9_]+:)/g)
        for (const part of parts) {
          if (!part) continue

          const match= /^:([A-Za-z0-9_]+):$/.exec(part)
          const replacement = match ? emojiList[match[1]] : undefined

          if (!replacement) {
            const textTok = new state.Token('text', '', 0)
            textTok.content = part
            nextChildren.push(textTok)
          } else if (replacement.trim().startsWith('<')) {
            const htmlTok = new state.Token('html_inline', '', 0)
            htmlTok.content = replacement
            nextChildren.push(htmlTok)
          } else {
            const textTok = new state.Token('text', '', 0)
            textTok.content = replacement
            nextChildren.push(textTok)
          }
        }
      }
      blockToken.children = nextChildren
    }
  })
}

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "PM RPG Docs",
  markdown: {
    config(md) {
      md.use(customEmojiPlugin)
    },
  },
  description: "Documentation for my Project Moon inspired RPGs.",
  base: '/PMSite/',
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'How to Play', link: '/howtoplay' },
      { text: 'Creating Your Character', link: '/characters' },
      { text: 'Skill Forge', link: '/skillforge' },
      { text: 'Compendium', link: '/compendium' },
      { text: 'Roster', link: '/roster' },
      { text: 'Passives', link: '/passives' }
    ],
  }
})
