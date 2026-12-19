import '@fontsource-variable/inter'
import './style.css'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { App } from './App'
import { localizeEntryUrl } from './i18n'

localizeEntryUrl()
const container = document.getElementById('app')!
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
