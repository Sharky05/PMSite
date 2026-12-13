import { defineConfig } from 'vitepress'

const emojiList = {
  burn: { src: `/images/Burn.png`, alt: 'Burn', class: 'custom-emoji' },
}

function customEmojiPlugin(md) {
  md.core.ruler.after('inline', 'emoji_shortcodes', (state) => {
    for (const blockToken of state.tokens) {
      if (blockToken.type !== 'inline' || !blockToken.children) continue

      const nextChildren = []

      for (const token of blockToken.children) {
        if (token.type !== 'text' || !token.content.includes(':')) {
          nextChildren.push(token)
          continue
        }

        const regex = /:([A-Za-z0-9_]+):/g
        let lastIndex = 0
        let match

        while ((match = regex.exec(token.content)) !== null) {
          const [fullMatch, rawKey] = match
          const emoji = emojiList[rawKey.toLowerCase()]

          if (!emoji) continue

          if (match.index > lastIndex) {
            const textBefore = new state.Token('text', '', 0)
            textBefore.content = token.content.slice(lastIndex, match.index)
            nextChildren.push(textBefore)
          }

          const imgToken = new state.Token('image', 'img', 0)
          imgToken.attrs = [
            ['src', emoji.src],
            ['alt', emoji.alt],
            ['class', 'custom-emoji'],
          ]
          imgToken.children = []
          nextChildren.push(imgToken)

          lastIndex = match.index + fullMatch.length
        }

        if (lastIndex === 0) {
          nextChildren.push(token)
        } else if (lastIndex < token.content.length) {
          const textAfter = new state.Token('text', '', 0)
          textAfter.content = token.content.slice(lastIndex)
          nextChildren.push(textAfter)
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
  base: '/PMSite',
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
