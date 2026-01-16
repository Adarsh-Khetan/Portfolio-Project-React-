import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './components/Layout/AppLayout'
import Home from './pages/Home'
import About from './pages/About'
import Skills from './pages/Skills'
import Project from './pages/Project'
import Contact from './pages/Contact'
import ErrorPage from './pages/ErrorPage'
import './App.css'


function App() {

  const router = createBrowserRouter([

    {
      path: '/',
      element: <AppLayout />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: '/',
          element: <Home />
        },
        {
          path: 'about',
          element: <About/>
        },
        {
          path: 'skill',
          element: <Skills />
        },
        {
          path: 'project',
          element: <Project />
        },
        {
          path: 'contact',
          element: <Contact />
        }
      ]
    }
  ])

  return (
    <>
    <RouterProvider router = {router}></RouterProvider>
    </>
  )
}

export default App
