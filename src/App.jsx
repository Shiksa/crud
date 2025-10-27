import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './Login'
import Details from './Details'
import Update from './Update'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />
  },
  {
    path: "/details",
    element: <Details />
  },
  {
    path: "/update/:id",
    element: <Update />
  }
])

const App = () => {
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
