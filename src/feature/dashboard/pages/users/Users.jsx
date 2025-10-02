"use client"

import { useEffect, useState } from "react"
import { Users, Mail, Lock, Shield, Hash, User } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { UserServices } from "../users/services/users.services"

export const UsersComponent = () => {
  const navigate = useNavigate()

  useEffect(() => {
    fetchUsers()
  }, [])

  const [listUsers, setListUsers] = useState([])

  const fetchUsers = async () => {
    try {
      const response = await UserServices.getAllUsers()
      console.log("Respuesta completa:", response)

      if (Array.isArray(response)) {
        setListUsers(response)
      } else if (response?.data && Array.isArray(response.data)) {
        setListUsers(response.data)
      } else if (response?.users && Array.isArraw(response.users)) {
        setListUsers(response.users)
      } else {
        console.error("Formato de respuesta inesperado:", response)
        setListUsers([])
      }
    } catch (error) {
      console.error("Error:", error)
      setListUsers([])
    }
  }

  return (
    <div className="space-y-4 md:space-y-6 p-4 md:p-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 md:space-x-3">
          <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl">
            <Users className="w-5 h-5 md:w-6 md:h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl md:text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Usuarios
            </h1>
            <p className="text-xs md:text-sm text-gray-500 font-medium">Nuestros usuarios registrados</p>
          </div>
        </div>
      </div>

      <div className="bg-white/95 backdrop-blur-lg rounded-xl md:rounded-2xl border border-gray-200/50 shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50/50">
              <tr>
                <th className="hidden md:table-cell px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <Hash className="w-3 h-3 md:w-4 md:h-4" />
                  </div>
                </th>
                <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <User className="w-3 h-3 md:w-4 md:h-4" />
                    <span className="hidden sm:inline">Nombre</span>
                  </div>
                </th>
                <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <Mail className="w-3 h-3 md:w-4 md:h-4" />
                    <span className="hidden sm:inline">Email</span>
                  </div>
                </th>
                <th className="hidden lg:table-cell px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <Lock className="w-3 h-3 md:w-4 md:h-4" />
                    <span>Contraseña</span>
                  </div>
                </th>
                <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <Shield className="w-3 h-3 md:w-4 md:h-4" />
                    <span className="hidden sm:inline">Rol</span>
                  </div>
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {listUsers.map((user, index) => (
                <tr key={user.id || user._id} className="hover:bg-gray-50/50 transition-colors duration-200">
                  <td className="hidden md:table-cell px-3 md:px-6 py-3 md:py-4 whitespace-nowrap">
                    <span className="text-xs md:text-sm font-medium text-gray-800">{index + 1}</span>
                  </td>
                  <td className="px-3 md:px-6 py-3 md:py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2 md:space-x-3">
                      <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-xs md:text-sm">
                          {user.name.slice(0, 2).toUpperCase()}
                        </span>
                      </div>
                      <span className="text-xs md:text-sm font-semibold text-gray-800 truncate max-w-[100px] sm:max-w-none">
                        {user.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 md:px-6 py-3 md:py-4 whitespace-nowrap">
                    <span className="text-xs md:text-sm text-gray-600 truncate block max-w-[120px] sm:max-w-[200px] md:max-w-none">
                      {user.email}
                    </span>
                  </td>
                  <td className="hidden lg:table-cell px-3 md:px-6 py-3 md:py-4 whitespace-nowrap">
                    <span className="text-xs md:text-sm font-mono text-gray-500">************</span>
                  </td>
                  <td className="px-3 md:px-6 py-3 md:py-4 whitespace-nowrap">
                    {user.rol === "Administrador" ? (
                      <span className="inline-flex items-center space-x-1 px-2 md:px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-[10px] md:text-xs font-semibold">
                        <Shield className="w-3 h-3" />
                        <span className="hidden sm:inline">Administrador</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1 px-2 md:px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-[10px] md:text-xs font-semibold">
                        <User className="w-3 h-3" />
                        <span className="hidden sm:inline">Vendedor</span>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
