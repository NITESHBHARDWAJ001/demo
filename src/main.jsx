import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import SiteLayout from './layouts/SiteLayout.jsx'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'
import ServiceDetail from './pages/ServiceDetail.jsx'
import ServiceDetailPage from './pages/ServiceDetailPage.jsx'
import Projects from './pages/Projects.jsx'
import Blog from './pages/Blog.jsx'
import BlogDetail from './pages/BlogDetail.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'  
import useLenis from './hooks/useLenis.js'
import Home1 from './pages/Home-new.jsx'
import Home2 from './pages/HomeStory.jsx'
import OurJourney from './pages/OurJourney.jsx'

function AppRouter() {
  useLenis()
  const router = createBrowserRouter([
    {
      path: '/',
      element: <SiteLayout />,
      children: [
        { index: true, element: <Home /> },
        { path: 'services', element: <Services /> },
        { path: 'home1', element: <Home1 /> },
        { path: 'home2', element: <Home2 /> },
        { path: 'our-journey', element: <OurJourney /> },
        { path: 'services/:serviceId', element: <ServiceDetailPage /> },
        { path: 'projects', element: <Projects /> },
        { path: 'blog', element: <Blog /> },
        { path: 'blog/:id', element: <BlogDetail /> },
        { path: 'about', element: <About /> },
        { path: 'contact', element: <Contact /> },
      ],
    },
  ])
  return <RouterProvider router={router} />
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppRouter />
  </React.StrictMode>
)
