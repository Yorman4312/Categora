import { ShoppingBag, Package, ShoppingCart, Users, ArrowRight } from "lucide-react"
import { Link as RouterLink } from "react-router-dom"

export const Home = () => {
  return (
    <div className="space-y-6 md:space-y-8">
      {/* Card Principal - Bienvenida */}
      <div className="bg-white/95 backdrop-blur-lg rounded-xl md:rounded-2xl border border-gray-200/50 shadow-lg p-6 md:p-8">
        <div className="flex flex-col items-center text-center space-y-3 md:space-y-4">
          <div className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl md:rounded-2xl transform rotate-3">
            <ShoppingBag className="w-8 h-8 md:w-10 md:h-10 text-white" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2 md:mb-3">
              Bienvenido a Categora
            </h1>
            <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-4 md:px-0">
              Tu solución completa para la gestión de productos y pedidos. Administra tu inventario, realiza seguimiento
              de pedidos y optimiza tu negocio desde una sola plataforma.
            </p>
          </div>
        </div>
      </div>

      {/* Cards de Navegación */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {/* Card Productos */}
        <div className="bg-white/95 backdrop-blur-lg rounded-xl md:rounded-2xl border border-gray-200/50 shadow-lg p-6 md:p-8 hover:shadow-xl transition-all duration-300">
          <div className="flex flex-col h-full">
            <div className="flex items-center space-x-3 mb-3 md:mb-4">
              <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-blue-100 rounded-lg md:rounded-xl">
                <Package className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800">Productos</h2>
            </div>
            <p className="text-gray-600 text-sm md:text-base mb-4 md:mb-6 flex-grow">
              Gestiona tu inventario completo. Agrega nuevos productos, actualiza precios, controla el stock de manera
              eficiente.
            </p>
            <RouterLink
              to="/dashboard/products"
              className="flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold px-4 py-2.5 md:px-6 md:py-3 rounded-lg md:rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer w-full text-sm md:text-base"
            >
              <span>Ir a Productos</span>
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
            </RouterLink>
          </div>
        </div>

        {/* Card Pedidos */}
        <div className="bg-white/95 backdrop-blur-lg rounded-xl md:rounded-2xl border border-gray-200/50 shadow-lg p-6 md:p-8 hover:shadow-xl transition-all duration-300">
          <div className="flex flex-col h-full">
            <div className="flex items-center space-x-3 mb-3 md:mb-4">
              <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-green-100 rounded-lg md:rounded-xl">
                <ShoppingCart className="w-5 h-5 md:w-6 md:h-6 text-green-600" />
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800">Pedidos</h2>
            </div>
            <p className="text-gray-600 text-sm md:text-base mb-4 md:mb-6 flex-grow">
              Administra todos los pedidos de tus clientes. Visualiza el estado de cada pedido y mantén un control total
              sobre las ventas de tu negocio.
            </p>
            <RouterLink
              to="/dashboard/orders"
              className="flex items-center justify-center space-x-2 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold px-4 py-2.5 md:px-6 md:py-3 rounded-lg md:rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 cursor-pointer w-full text-sm md:text-base"
            >
              <span>Ir a Pedidos</span>
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
            </RouterLink>
          </div>
        </div>

        {/* Card Usuarios */}
        <div className="bg-white/95 backdrop-blur-lg rounded-xl md:rounded-2xl border border-gray-200/50 shadow-lg p-6 md:p-8 hover:shadow-xl transition-all duration-300">
          <div className="flex flex-col h-full">
            <div className="flex items-center space-x-3 mb-3 md:mb-4">
              <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-purple-100 rounded-lg md:rounded-xl">
                <Users className="w-5 h-5 md:w-6 md:h-6 text-purple-600" />
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800">Usuarios</h2>
            </div>
            <p className="text-gray-600 text-sm md:text-base mb-4 md:mb-6 flex-grow">
              Visualiza la información de cada usuario registrado y mantén el control de los mismos de una manera
              eficiente.
            </p>
            <RouterLink
              to="/dashboard/users"
              className="flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold px-4 py-2.5 md:px-6 md:py-3 rounded-lg md:rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 cursor-pointer w-full text-sm md:text-base"
            >
              <span>Ir a Usuarios</span>
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  )
}
