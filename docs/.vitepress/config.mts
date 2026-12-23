import { defineConfig } from 'vitepress'

const emojiList = {
  ammo: { src: `/images/Ammo.png`, alt: 'Ammo', class: 'custom-emoji' },
  bind: { src: `/images/Bind.png`, alt: 'Bind', class: 'custom-emoji' },
  bleed: { src: `/images/Bleed.png`, alt: 'Bleed', class: 'custom-emoji' },
  blunt: { src: `/images/Blunt.png`, alt: 'Blunt', class: 'custom-emoji' },
  burn: { src: `/images/Burn.png`, alt: 'Burn', class: 'custom-emoji' },
  charge: { src: `/images/Charge.png`, alt: 'Charge', class: 'custom-emoji' },
  counter: { src: `/images/Counter.png`, alt: 'Counter', class: 'custom-emoji' },
  disarm: { src: `/images/Disarm.png`, alt: 'Disarm', class: 'custom-emoji' },
  endurance: { src: `/images/Endurance.png`, alt: 'Endurance', class: 'custom-emoji' },
  envy: { src: `/images/Envy.png`, alt: 'Envy', class: 'custom-emoji' },
  evade: { src: `/images/Evade.png`, alt: 'Evade', class: 'custom-emoji' },
  feeble: { src: `/images/Feeble.png`, alt: 'Feeble', class: 'custom-emoji' },
  fragile: { src: `/images/Fragile.png`, alt: 'Fragile', class: 'custom-emoji' },
  gloom: { src: `/images/Gloom.png`, alt: 'Gloom', class: 'custom-emoji' },
  gluttony: { src: `/images/Gluttony.png`, alt: 'Gluttony', class: 'custom-emoji' },
  guard: { src: `/images/Guard.png`, alt: 'Guard', class: 'custom-emoji' },
  haste: { src: `/images/Haste.png`, alt: 'Haste', class: 'custom-emoji' },
  light: { src: `/images/Light.png`, alt: 'Light', class: 'custom-emoji' },
  lust: { src: `/images/Lust.png`, alt: 'Lust', class: 'custom-emoji' },
  pierce: { src: `/images/Pierce.png`, alt: 'Pierce', class: 'custom-emoji' },
  poise: { src: `/images/Poise.png`, alt: 'Poise', class: 'custom-emoji' },
  pride: { src: `/images/Pride.png`, alt: 'Pride', class: 'custom-emoji' },
  protection: { src: `/images/Protection.png`, alt: 'Protection', class: 'custom-emoji' },
  rupture: { src: `/images/Rupture.png`, alt: 'Rupture', class: 'custom-emoji' },
  sinking: { src: `/images/Sinking.png`, alt: 'Sinking', class: 'custom-emoji' },
  slash: { src: `/images/Slash.png`, alt: 'Slash', class: 'custom-emoji' },
  sloth: { src: `/images/Sloth.png`, alt: 'Sloth', class: 'custom-emoji' },
  strength: { src: `/images/Strength.png`, alt: 'Strength', class: 'custom-emoji' },
  tremor: { src: `/images/Tremor.png`, alt: 'Tremor', class: 'custom-emoji' },
  warning_1: { src: `/images/Warning_1.png`, alt: 'Warning_1', class: 'custom-emoji' },
  warning_2: { src: `/images/Warning_2.png`, alt: 'Warning_2', class: 'custom-emoji' },
  warning_3: { src: `/images/Warning_3.png`, alt: 'Warning_3', class: 'custom-emoji' },
  wrath: { src: `/images/Wrath.png`, alt: 'Wrath', class: 'custom-emoji' },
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
  title: "PM RPG Docs (ver 3.0.1)",
  appearance: 'force-dark',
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
