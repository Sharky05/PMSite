import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "PM RPG Docs",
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
