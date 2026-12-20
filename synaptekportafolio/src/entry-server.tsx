import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import App from './App.tsx'

export { buildHeadTags } from './seo/head'
export { ROUTES, PAGE_KEYS, LANGS } from './i18n/routes'

/** Renderiza una URL a HTML esperando a que carguen las páginas lazy (Suspense). */
export async function render(url: string): Promise<string> {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
  return new Response(prelude).text()
}
