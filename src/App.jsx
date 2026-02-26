import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Cart from './pages/Cart'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import RootLayout from './components/RootLayout'
import NotFound from './components/NotFound'


const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home />},
      { path: 'shop', element: <Shop /> },
      { path: 'cart', element: <Cart /> }
    ]
  }

]);

function App() {
  
  return <RouterProvider router={router} />
}

export default App
