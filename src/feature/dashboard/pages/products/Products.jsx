"use client"

import { useEffect, useState } from "react"
import { Plus, Edit3, Trash2, Package, DollarSign, Hash, FileText, Tag, Settings } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { ProductServices } from "./services/products.services"

export const Products = () => {
  const navigate = useNavigate()

  useEffect(() => {
    fetchProducts()
  }, [])

  const [listProducts, setListProducts] = useState([])

  const fetchProducts = async () => {
    try {
      const response = await ProductServices.getAllProducts()
      console.log("Respuesta completa:", response)

      if (Array.isArray(response)) {
        setListProducts(response)
      } else if (response?.data && Array.isArray(response.data)) {
        setListProducts(response.data)
      } else if (response?.products && Array.isArray(response.products)) {
        setListProducts(response.products)
      } else {
        console.error("Formato de respuesta inesperado:", response)
        setListProducts([])
      }
    } catch (error) {
      console.error("Error:", error)
      setListProducts([])
    }
  }

  const handdleEdit = async (id) => {
    navigate(`create/${id}`)
  }

  const handleDelete = async (id) => {
    const confirmar = window.confirm("⚠️ ¿Estás seguro de eliminar este producto? ⚠️")
    if (!confirmar) return

    try {
      const response = await ProductServices.deleteProduct(id)
      if (response) {
        fetchProducts()
      }
    } catch (error) {
      console.error("Error:", error)
    }
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
    }).format(price)
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl">
            <Package className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Productos
            </h1>
            <p className="text-sm sm:text-base text-gray-500 font-medium">Gestiona tu inventario de productos</p>
          </div>
        </div>

        <Link
          to="create"
          className="flex items-center justify-center space-x-2 bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 cursor-pointer w-full sm:w-auto"
        >
          <Plus className="w-5 h-5" />
          <span className="sm:inline">Nuevo Producto</span>
        </Link>
      </div>

      <div className="bg-white/95 backdrop-blur-lg rounded-2xl border border-gray-200/50 shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50/50">
              <tr>
                <th className="hidden md:table-cell px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <Hash className="w-4 h-4" />
                  </div>
                </th>
                <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <FileText className="w-4 h-4" />
                    <span>Nombre</span>
                  </div>
                </th>
                <th className="hidden lg:table-cell px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <FileText className="w-4 h-4" />
                    <span>Descripción</span>
                  </div>
                </th>
                <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <DollarSign className="w-4 h-4" />
                    <span className="hidden sm:inline">Precio</span>
                  </div>
                </th>
                <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <Package className="w-4 h-4" />
                    <span className="hidden sm:inline">Stock</span>
                  </div>
                </th>
                <th className="hidden md:table-cell px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <Tag className="w-4 h-4" />
                    <span>Categoría</span>
                  </div>
                </th>
                <th className="px-3 md:px-6 py-3 md:py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <div className="flex items-center justify-center space-x-1">
                    <Settings className="w-4 h-4" />
                    <span className="hidden sm:inline">Gestión</span>
                  </div>
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {listProducts && listProducts.length > 0 ? (
                listProducts.map((producto, index) => (
                  <tr key={producto.id || index} className="hover:bg-gray-50/50 transition-colors duration-200">
                    <td className="hidden md:table-cell px-3 md:px-6 py-3 md:py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-gray-800">{index + 1}</span>
                    </td>
                    <td className="px-3 md:px-6 py-3 md:py-4">
                      <div className="text-sm font-semibold text-gray-800 truncate max-w-32 sm:max-w-48">
                        {producto.name}
                      </div>
                    </td>
                    <td className="hidden lg:table-cell px-3 md:px-6 py-3 md:py-4">
                      <div className="text-sm text-gray-600 truncate max-w-60">{producto.description}</div>
                    </td>
                    <td className="px-3 md:px-6 py-3 md:py-4 whitespace-nowrap">
                      <span className="text-xs sm:text-sm font-bold text-gray-800">{formatPrice(producto.price)}</span>
                    </td>
                    <td className="px-3 md:px-6 py-3 md:py-4 whitespace-nowrap">
                      <span className="inline-flex px-2 sm:px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">
                        {producto.stock}
                      </span>
                    </td>
                    <td className="hidden md:table-cell px-3 md:px-6 py-3 md:py-4 whitespace-nowrap">
                      <span className="inline-flex px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                        {producto.category}
                      </span>
                    </td>
                    <td className="px-3 md:px-6 py-3 md:py-4 whitespace-nowrap text-center">
                      <div className="flex items-center justify-center gap-1.5 sm:gap-2">
                        <button
                          onClick={() => handdleEdit(producto._id || producto.id)}
                          className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-lg transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(producto._id || producto.id)}
                          className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="px-3 md:px-6 py-6 md:py-8 text-center text-sm text-gray-500">
                    No hay productos disponibles
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
