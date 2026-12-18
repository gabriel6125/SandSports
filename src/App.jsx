import { useEffect } from 'react'
import { createBrowserRouter, Outlet, RouterProvider, useLocation } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer/Footer'
import Navbar from './components/Navbar/Navbar'
import RegistrationPage from './routes/registration.jsx'
import ClimatePage from './routes/climate.jsx'
import Home from './routes/home.jsx'

function ScrollToHash() {
  const { hash, pathname } = useLocation()

  useEffect(() => {
    if (!hash) return

    document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
  }, [hash, pathname])

  return null
}

function RootLayout() {
  return (
    <div className="home-page">
      <ScrollToHash />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'cadastro', element: <RegistrationPage /> },
      { path: 'clima', element: <ClimatePage /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
