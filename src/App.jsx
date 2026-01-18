import { createBrowserRouter, RouterProvider} from "react-router-dom"
import { AppLayout } from '../../react-orbital-2/src/Components/App-layout/AppLayout'
import { ErrorPage } from './Pages/ErrorPage'
import './App.css'
import { Navbar } from './Components/Ui/Navbar'
import { Contact } from './Pages/Contact'
import { About } from './Pages/AboutUs'
import { Service } from './Pages/Service'
import { Home } from './Pages/Home'
import { Project } from './Pages/Project'
import { View } from "./Components/Ui/View"
import { Details } from "./Components/Ui/Details";

function App() {
  
  const router = createBrowserRouter([
    {
      path:'/',
      element: <AppLayout />,
      errorElement: <ErrorPage />,
      children:[
        {
          path:"/",
          element: <Home />
        },
        {
          path:"about",
          element: <About />
        },
        {
          path:"Contact-us",
          element:<Contact />
        },
        {
          path:"Services",
          element:<Service />
        },
        {
          path: "Project",
          element:<Project />
        },
        {
          path:"view",
          element:<View />
        },
        {
          path:"details",
          element:<Details />
        }
      ]
    }
  ])

 {
   return <RouterProvider router={router}>
   </RouterProvider>
 }
}

export default App
