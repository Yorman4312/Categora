import { Route, Routes } from "react-router-dom"

import { Login } from "../feature/auth/pages/Login"
import { Register } from "../feature/auth/pages/Register"

import { Layaout } from "../feature/dashboard/Layaout"
import { Home } from "../feature/dashboard/pages/home/Home"
import { UsersComponent } from "../feature/dashboard/pages/users/Users"
import { Orders } from "../feature/dashboard/pages/orders/Orders"
import { FormOrders } from "../feature/dashboard/pages/orders/components/FormOrders"
import { Products } from "../feature/dashboard/pages/products/Products"
import { FormProduct } from "../feature/dashboard/pages/products/components/FormProduct"
import { OrderDetails } from "../feature/dashboard/pages/orders/components/OrderDetails"


export const RouterApp = () => {
  return (
    <Routes>
      <Route path="/" element={ <Login /> } />
      <Route path="/register" element={ <Register /> } />
      <Route path="dashboard" element= { <Layaout /> }>
        <Route path="home" element={ <Home /> } />
        <Route path="users" element={ <UsersComponent />  } />
        <Route path="orders" element={ <Orders /> } /> // Listado de pedidos
        <Route path="orders/orderDetail/:id" element={ <OrderDetails /> } /> // Detalles del pedido
        <Route path="orders/create" element={ <FormOrders /> } /> // Crear pedido (Aun no está implementado)
        <Route path="orders/create/:id" element={ <FormOrders /> } /> // Editar pedido (Aun no está implementado)
        <Route path="products" element={ <Products /> } /> // Listado de productos
        <Route path="products/create/" element={ <FormProduct /> } /> // Crear producto
        <Route path="products/create/:id" element={ <FormProduct /> } /> // Editar producto
      </Route>
    </Routes>
  )
}