import React from 'react'
import 'flowbite';
import 'flowbite/dist/flowbite.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from "./Components/Home/Home"
import About from "./Components/About/About"
import Layout from "./Components/Layout/Layout"
import ContactUs from './Components/ContactUs/ContactUs'

export default function App() {
  let routers = createBrowserRouter([
    {path: '', element: <Layout />, children:[
      {index: true, element: <Home />},
      {path: 'home', element: <Home />},
      {path: 'about', element: <About />},
      {path: 'contactus', element: <ContactUs />}
    ]}
  ])

  return (
    <div className='App'>
      <RouterProvider router={routers}/>
    </div>
  )
}
