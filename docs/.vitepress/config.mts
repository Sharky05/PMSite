import { defineConfig } from 'vitepress'

const emojiList = {
  ammo: { src: `/images/Ammo.png`, alt: 'Ammo', class: 'custom-emoji' },
  bind: { src: `/images/bind.png`, alt: 'Bind', class: 'custom-emoji' },
  bleed: { src: `/images/bleed.png`, alt: 'Bleed', class: 'custom-emoji' },
  blunt: { src: `/images/blunt.png`, alt: 'Blunt', class: 'custom-emoji' },
  burn: { src: `/images/burn.png`, alt: 'Burn', class: 'custom-emoji' },
  charge: { src: `/images/charge.png`, alt: 'Charge', class: 'custom-emoji' },
  counter: { src: `/images/counter.png`, alt: 'Counter', class: 'custom-emoji' },
  disarm: { src: `/images/disarm.png`, alt: 'Disarm', class: 'custom-emoji' },
  endurance: { src: `/images/endurance.png`, alt: 'Endurance', class: 'custom-emoji' },
  envy: { src: `/images/envy.png`, alt: 'Envy', class: 'custom-emoji' },
  evade: { src: `/images/evade.png`, alt: 'Evade', class: 'custom-emoji' },
  feeble: { src: `/images/feeble.png`, alt: 'Feeble', class: 'custom-emoji' },
  fragile: { src: `/images/fragile.png`, alt: 'Fragile', class: 'custom-emoji' },
  gloom: { src: `/images/gloom.png`, alt: 'Gloom', class: 'custom-emoji' },
  gluttony: { src: `/images/gluttony.png`, alt: 'Gluttony', class: 'custom-emoji' },
  guard: { src: `/images/guard.png`, alt: 'Guard', class: 'custom-emoji' },
  haste: { src: `/images/haste.png`, alt: 'Haste', class: 'custom-emoji' },
  light: { src: `/images/light.png`, alt: 'Light', class: 'custom-emoji' },
  lust: { src: `/images/lust.png`, alt: 'Lust', class: 'custom-emoji' },
  pierce: { src: `/images/pierce.png`, alt: 'Pierce', class: 'custom-emoji' },
  poise: { src: `/images/poise.png`, alt: 'Poise', class: 'custom-emoji' },
  pride: { src: `/images/pride.png`, alt: 'Pride', class: 'custom-emoji' },
  protection: { src: `/images/protection.png`, alt: 'Protection', class: 'custom-emoji' },
  rupture: { src: `/images/rupture.png`, alt: 'Rupture', class: 'custom-emoji' },
  sinking: { src: `/images/sinking.png`, alt: 'Sinking', class: 'custom-emoji' },
  slash: { src: `/images/slash.png`, alt: 'Slash', class: 'custom-emoji' },
  sloth: { src: `/images/sloth.png`, alt: 'Sloth', class: 'custom-emoji' },
  strength: { src: `/images/strength.png`, alt: 'Strength', class: 'custom-emoji' },
  tremor: { src: `/images/tremor.png`, alt: 'Tremor', class: 'custom-emoji' },
  warning_1: { src: `/images/warning_1.png`, alt: 'Warning_1', class: 'custom-emoji' },
  warning_2: { src: `/images/warning_2.png`, alt: 'Warning_2', class: 'custom-emoji' },
  warning_3: { src: `/images/warning_3.png`, alt: 'Warning_3', class: 'custom-emoji' },
  wrath: { src: `/images/wrath.png`, alt: 'Wrath', class: 'custom-emoji' },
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
