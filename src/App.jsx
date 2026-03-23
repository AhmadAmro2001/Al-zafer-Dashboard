import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import LoginForm from './components/LoginForm/LoginForm'
import AuthPage from './components/AuthPage/AuthPage'
import SignupForm from './components/SignupForm/SignupForm'
import DashboardHome from './components/DashboardHome/DashboardHome'
import UserTokenContextProvider from './Context/UserTokenContext'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import ProtectedRoutesAuth from './components/ProtectedRoutesAuth/ProtectedRoutesAuth'
import ProtectedRoutes from './components/ProtectedRoutes/ProtectedRoutes'
import ContactInfo from './components/ContactInfo/ContactInfo'
import NewsInfo from './components/NewsInfo/NewsInfo'
import AnalysisPage from './components/AnalysisPage/AnalysisPage'

function App() {


  let query = new QueryClient()

  let routes = createBrowserRouter([{
    path: "", element:<Layout/>, children:[
      {index:true,element:<ProtectedRoutes><DashboardHome/></ProtectedRoutes>},
      {path:"login",element:<ProtectedRoutesAuth><LoginForm/></ProtectedRoutesAuth>},
      {path:"signup",element:<ProtectedRoutesAuth><SignupForm/></ProtectedRoutesAuth>},
      {path:"dashboard",element:<ProtectedRoutes><DashboardHome/></ProtectedRoutes>},
      {path:"contact-info",element:<ProtectedRoutes><ContactInfo/></ProtectedRoutes>},
      {path:"news-info",element:<ProtectedRoutes><NewsInfo/></ProtectedRoutes>},
      {path:"analysis",element:<AnalysisPage/>}
    ]
  
  }
  ])

  return (
    <>
      <QueryClientProvider client={query}>
        <UserTokenContextProvider>
          <RouterProvider router={routes}></RouterProvider>
        </UserTokenContextProvider>
      </QueryClientProvider>
    </>
  )
}

export default App
