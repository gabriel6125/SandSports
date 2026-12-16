// Ativa recursos auxiliares de desenvolvimento do React.
import { StrictMode } from 'react'
// Importa a função que conecta o componente React ao DOM do navegador.
import { createRoot } from 'react-dom/client'
// Importa os estilos globais da aplicação.
import './index.css'
// Importa o componente principal da aplicação.
import App from './App.jsx'

// Localiza o elemento HTML que receberá a aplicação React.
createRoot(document.getElementById('root')).render(
  // Executa verificações adicionais durante o desenvolvimento.
  <StrictMode>
    {/* Renderiza o componente raiz da aplicação. */}
    <App />
  </StrictMode>,
)
