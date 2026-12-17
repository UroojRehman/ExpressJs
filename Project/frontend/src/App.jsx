import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Register from './Pages/Register/Register'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Layout from './Pages/Layout'
import Home from './Pages/Home/Home'
import Login from './Pages/Login/Login'
import Dashboard from './AdminPages/Dashboard/Dashboard'
import AddProduct from './AdminPages/Product/AddProduct'
import Products from './AdminPages/Product/Products'
import Contact from './Pages/Contact/Contact'

function App() {
  const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children:[
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/contact",
        Component: Contact
      }
    ],
    

  },
  {
    path: "/register",
    Component: Register 
  },
  {
    path: "/login",
    Component: Login
  },
  {
    path: "/dashboard",
    Component: Dashboard
  },
  {
path: "/addproduct",
Component: AddProduct
  },
  {
    path: "/getproduct",
    Component: Products
  }
  
]);
  return  <RouterProvider router={router} />;
}

export default App
