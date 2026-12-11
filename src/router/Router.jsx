import React from 'react'
import { BrowserRouter, createBrowserRouter, Route, RouterProvider, Routes } from 'react-router-dom'
import Navbar from '../components/Navbar'
import ContactList from '../components/ContactList'
import AddContact from '../components/AddContact'
import EditContact from '../components/EditContact'
import ViewContact from '../components/ViewContact'
import PageNotFound from '../pages/PageNotFound'


let router=createBrowserRouter([
    {
        path:"/",
        element:<Navbar/>,
        children:[
            {
                index:true,
                element:<ContactList/>
            },
            {
                path:"/addcontact",
                element:<AddContact/>
            },
            {
                path:"/editcontact/:id",
                element:<EditContact/>
            },
            {
                path:"/viewcontact/:id",
                element:<ViewContact/>
            }
        ]
    },
    {
        path:"*",
        element:<PageNotFound/>
    }
])

function Router() {
  return (
    // <BrowserRouter>
    //    <Routes>
    //       <Route path='/' element={<h1>Home Page</h1>}/>
    //    </Routes>
    // </BrowserRouter>
    <RouterProvider router={router}/>
  )
}

export default Router