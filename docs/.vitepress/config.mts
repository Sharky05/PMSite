import { defineConfig } from 'vitepress'

const emojiList = {
  Burn: '<img src="/images/burn.png" alt="burn" class="game-icon" />',
}

function customEmojiPlugin(md) {
  md.inline.ruler.before('text', 'emoji_shortcodes', (state, silent) => {
    const start = state.pos
    if (state.src.charCodeAt(start) !== 0x3a) return false

    const end = state.src.indexOf(':', start + 1)
    if (end === -1) return false

    const key = state.src.slice(start +1, end)
    const replacement = emojiList[Key]
    if (!replacement) return false

    if (!silent) {
      if (replacement.trim().startsWith('<')) {
        const token = state.push('html_inline', '', 0)
        token.content = replacement
      } else {
        const token = state.push('text', '', 0)
        token.content = replacement
      }
    }

    state.pos = end + 1
    return true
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
