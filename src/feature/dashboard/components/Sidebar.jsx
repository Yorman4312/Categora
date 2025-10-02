"use client"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { ShoppingBag, Home, Package, ShoppingCart, LogOut, Users } from "lucide-react"

export const Sidebar = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const logOut = () => {
    localStorage.removeItem("tokenCategora")
    localStorage.removeItem("usersCategora")
    navigate("/")
  }

  const menuItems = [
    { id: "inicio", label: "Inicio", icon: Home, to: "/dashboard/home" },
    { id: "usuarios", label: "Usuarios", icon: Users, to: "/dashboard/users" },
    { id: "productos", label: "Productos", icon: Package, to: "/dashboard/products" },
    { id: "pedidos", label: "Pedidos", icon: ShoppingCart, to: "/dashboard/orders" },
  ]

  const storedData = localStorage.getItem("tokenCategora")
  const userInfo = JSON.parse(storedData)
  const userName = userInfo.userData.name
  const rol = userInfo.userData.rol
  console.log(userName, rol)

  return (
    <div className="h-screen w-20 md:w-72 bg-white/95 backdrop-blur-lg border-r border-gray-200/50 shadow-xl flex flex-col transition-all duration-300">
      {/* Header */}
      <div className="p-3 md:p-6 border-b border-gray-200/50">
        <Link
          to="/dashboard/home"
          className="flex items-center justify-center md:justify-start md:space-x-3 cursor-pointer"
        >
          <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
            <ShoppingBag className="w-5 h-5 md:w-6 md:h-6 text-white" />
          </div>
          <div className="hidden md:block">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Categora
            </h1>
            <p className="text-xs text-gray-500 font-medium">Gestión de productos</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 md:px-4 py-6">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const IconComponent = item.icon
            const isActive = location.pathname === item.to

            return (
              <li key={item.id}>
                <Link
                  to={item.to}
                  className={`w-full flex items-center justify-center md:justify-start md:space-x-3 px-2 md:px-4 py-4 rounded-xl text-left transition-all duration-200 group ${
                    isActive
                      ? "bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-800"
                  }`}
                >
                  <IconComponent
                    className={`w-5 h-5 transition-transform duration-200 ${
                      isActive ? "text-white" : "text-gray-400 group-hover:text-orange-500"
                    } ${isActive ? "scale-110" : "group-hover:scale-110"}`}
                  />
                  <span
                    className={`hidden md:inline font-semibold transition-colors duration-200 ${
                      isActive ? "text-white" : "text-gray-700 group-hover:text-gray-900"
                    }`}
                  >
                    {item.label}
                  </span>
                  {isActive && (
                    <div className="hidden md:block ml-auto w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* User Section & Logout */}
      <div className="p-2 md:p-4 border-t border-gray-200/50">
        {/* User Info */}
        <div className="mb-4 p-2 md:p-4 bg-gray-50/50 rounded-xl">
          <div className="flex items-center justify-center md:justify-start md:space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">{userName.slice(0, 2)}</span>
            </div>
            <div className="hidden md:block flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-800 truncate">{userName}</p>
              <p className="text-xs text-gray-500">{rol}</p>
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={logOut}
          className="w-full flex items-center justify-center md:justify-start md:space-x-3 px-2 md:px-4 py-4 rounded-xl text-left transition-all duration-200 group text-gray-600 hover:bg-red-50 hover:text-red-600 cursor-pointer"
        >
          <LogOut className="w-5 h-5 text-gray-400 group-hover:text-red-500 transition-all duration-200 group-hover:scale-110" />
          <span className="hidden md:inline font-semibold transition-colors duration-200 text-gray-700 group-hover:text-red-700">
            Salir
          </span>
        </button>
      </div>
    </div>
  )
}
