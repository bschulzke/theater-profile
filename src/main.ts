import { ViteSSG } from 'vite-ssg'
import '@fontsource-variable/cormorant-garamond/wght.css'
import '@fontsource-variable/cormorant-garamond/wght-italic.css'
import '@fontsource-variable/source-sans-3/wght.css'
import './styles/main.css'
import App from './App.vue'
import { routes } from './router/routes'

export const createApp = ViteSSG(
  App,
  {
    routes,
    scrollBehavior(to, _from, saved) {
      if (saved) return saved
      if (to.hash) return { el: to.hash }
      return { top: 0 }
    },
  },
  ({ router }) => {
    if (import.meta.env.SSR) return
    // After client-side navigation, move focus to the main content so screen
    // readers announce the new page (skipped on the first load).
    let first = true
    router.afterEach((to, from) => {
      if (first) {
        first = false
        return
      }
      if (to.path === from.path) return
      requestAnimationFrame(() => document.getElementById('main')?.focus({ preventScroll: true }))
    })
  },
)
