import { defineConfig } from 'vitepress'

const emojiList = {
  Burn: '<img src="/images/burn.png" alt="burn" class="game-icon" />',
}

function customEmojiPlugin(md) {
  md.core.ruler.after('inline', 'emoji_shortcodes', (state) => {
    for (const blockToken of state.tokens) {
      if (blockToken.type !== 'inline' || !blockToken.children) continue

      for (const token of blockToken.children) {
        if (token.type !== 'text') continue

      token.content = token.content.replace(
        /:([A-Za-z0-9_]+):/g,
        (match, key) => emojiList[key] ?? match
        )
      }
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
