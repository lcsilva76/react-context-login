import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import Home from './routes/Home.tsx'
import Signin from './routes/Signin.tsx'
import Signinup from './routes/Signup.tsx'


type PrivateProps = {  Item: React.ComponentType }

import useAuth from './hooks/useAuth.ts'
import { AuthProvider } from './context/auth.tsx'

const Private = ({Item}:PrivateProps) => {
  const signed = useAuth().signed;
  return signed ? <Item/> : <Navigate to="/signin" />;
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {path: '/', element: <Signin />},
      {path: '/home', element: <Private Item={Home} />},
      {path: '/signin', element: <Signin />},
      {path: '/signup', element: <Signinup />},
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
     <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
