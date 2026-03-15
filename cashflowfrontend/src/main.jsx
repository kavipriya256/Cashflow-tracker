import {createBrowserRouter, RouterProvider} from "react-router-dom"
import { createRoot } from 'react-dom/client'
import Home from './Home.jsx'
import Transhistory from './Transhistory.jsx'
import AnalysisPage from './AnalysisPage.jsx'
import Layout from "./Layout.jsx";
import AddTrans from "./AddTrans.jsx";
import EditTrans from "./EditTrans.jsx"; 
import Login from "./Login.jsx";
import Register from "./Register.jsx";
import Profile from "./Profile.jsx";

const router= createBrowserRouter([
  {
    path:"/",
    element:<Home/>
  },
  {
    path:"/login",
    element:<Login/>
  },
  {
    path:"/register",
    element:<Register/>
  },
  { 
    path: "/layout",
    element: <Layout />,
    children:[
      {
        index:true,
        element:<Profile/>
      },
      {
        path:"history",
        element:<Transhistory/>
      },
      {
        path:"analysis",
        element:<AnalysisPage/>
      },
      {
        path:"add",
        element:<AddTrans/>
      },
      {
        path:"edit/:tid",
        element:<EditTrans/>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)
