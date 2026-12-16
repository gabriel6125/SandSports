// Importa o hook usado para responder a mudanças de endereço e hash da página.
import { useEffect } from 'react'
// Importa os recursos necessários para configurar as rotas e compartilhar o layout.
import { createBrowserRouter, Outlet, RouterProvider, useLocation } from 'react-router-dom'
// Importa os estilos gerais da aplicação.
import './App.css'
// Importa o rodapé exibido em todas as páginas.
import Footer from './components/Footer/Footer'
// Importa a barra de navegação exibida em todas as páginas.
import Navbar from './components/Navbar/Navbar'
// Importa a página de cadastro.
import RegistrationPage from './pages/registration.jsx'
// Importa a página de clima.
import ClimatePage from './pages/climate.jsx'
// Importa a página inicial.
import Home from './pages/home.jsx'

// Componente responsável por deslocar a tela até uma seção indicada pelo hash da URL.
function ScrollToHash() {
  // Obtém o hash atual e o caminho da página.
  const { hash, pathname } = useLocation()

  // Executa o efeito sempre que o caminho ou o hash mudar.
  useEffect(() => {
    // Interrompe a execução quando não existe uma seção indicada na URL.
    if (!hash) return

    // Busca o elemento pelo ID e realiza a rolagem até ele.
    document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
  }, [hash, pathname])

  // Este componente não precisa renderizar HTML visível.
  return null
}

// Define o layout compartilhado pelas diferentes páginas da aplicação.
function RootLayout() {
  return (
    <div className="home-page">
      {/* Executa o controle de rolagem para links com hash. */}
      <ScrollToHash />
      {/* Exibe a barra de navegação acima do conteúdo. */}
      <Navbar />
      <main>
        {/* Renderiza o conteúdo da rota filha correspondente à página atual. */}
        <Outlet />
      </main>
      {/* Exibe o rodapé abaixo do conteúdo. */}
      <Footer />
    </div>
  )
}

// Cria o roteador principal da aplicação.
const router = createBrowserRouter([
  {
    // Define o layout usado na raiz do endereço da aplicação.
    path: '/',
    element: <RootLayout />,
    children: [
      // Mostra a página inicial no endereço principal.
      { index: true, element: <Home /> },
      // Mostra a página de cadastro em /cadastro.
      { path: 'cadastro', element: <RegistrationPage /> },
      // Mostra a página de clima em /clima.
      { path: 'clima', element: <ClimatePage /> },
    ],
  },
])

// Componente raiz que disponibiliza o roteador para toda a aplicação.
export default function App() {
  // Conecta o roteador ao React.
  return <RouterProvider router={router} />
}
