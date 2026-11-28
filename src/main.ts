import './style.css'
import { iniciarApp } from './ui/app.ts'

const root = document.querySelector('#app')
if (!root) {
  throw new Error('Elemento #app não encontrado no HTML')
}
iniciarApp(root as HTMLElement)