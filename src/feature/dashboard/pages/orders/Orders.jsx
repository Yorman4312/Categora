import React, { useEffect, useState } from 'react';
import { Eye, ShoppingCart, Edit3, User, DollarSign, CheckCircle, XCircle, Plus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { OrderServices } from '../orders/services/orders.services';

export const Orders = () => {
  const navigate = useNavigate();

  useEffect(() => {
    fetchOrders();
  }, [])

  const [listOrders, setListOrders] = useState([]);
  const userData = localStorage.getItem("tokenCategoraName") || "U";
  const idUser = userData._id || userData.id;
  // Obtener información del usuario desde localStorage
  const storedData = localStorage.getItem("tokenCategora");
  const userInfo = storedData ? JSON.parse(storedData) : null;
  const userName = userInfo?.userData?.name || "Usuario";
  const userId = userInfo?.userData?._id || userInfo?.userData?.id;
  const [total, setTotal] = useState(0);

  const fetchOrders = async () => {
    try {
      const response = await OrderServices.getAllOrders();
      console.log("Respuesta completa:", response);

      if (Array.isArray(response)) {
        setListOrders(response);
      } else if (response?.data && Array.isArray(response.data)) {
        setListOrders(response.data);
      } else if (response?.orders && Array.isArray(response.orders)) {
        setListOrders(response.orders);
      } else {
        console.error("Formato de respuesta inesperado:", response);
        setListOrders([]);
      }
    } catch (error) {
      console.error("Error:", error);
      setListOrders([]);
    }
  }

  const handdleEdit = async (id) => {
    navigate(`create/${id}`);
  }

  // En tu handleToggleStatus:
  const handleToggleStatus = async (orderId, currentStatus) => {
    const confirm = window.confirm("⚠️ ¿Estás seguro de cambiar el estado de este pedido? ⚠️");
    if (!confirm) return;

    try {
      const isCurrentlyActive = currentStatus === "Activo" || currentStatus === "active" || currentStatus === true;
      const newStatus = !isCurrentlyActive;
      
      // Usar el método updateOrderStatus
      const response = await OrderServices.updateOrderStatus(orderId, newStatus);
      
      if (response) {
        await fetchOrders();
        console.log(`Pedido actualizado exitosamente`);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Hubo un error al actualizar el estado del pedido");
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP'
    }).format(price);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl">
            <ShoppingCart className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Pedidos
            </h1>
            <p className="text-gray-500 font-medium">Administra los pedidos de tus clientes</p>
          </div>
        </div>

        {/* Botón Crear Pedido */}
        <Link to="create" className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 cursor-pointer">
          <Plus className="w-5 h-5" />
          <span>Nuevo Pedido</span>
        </Link>
      </div>

      {/* Tabla de Pedidos */}
      <div className="bg-white/95 backdrop-blur-lg rounded-2xl border border-gray-200/50 shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            {/* Header de la tabla */}
            <thead className="bg-gray-50/50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <User className="w-4 h-4" />
                    <span>Usuario</span>
                  </div>
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <DollarSign className="w-4 h-4" />
                    <span>Total</span>
                  </div>
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="w-4 h-4" />
                    <span>Estado</span>
                  </div>
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <div className="flex items-center justify-center space-x-1">
                    <Edit3 className="w-4 h-4" />
                    <span>Gestión</span>
                  </div>
                </th>
              </tr>
            </thead>

            {/* Body de la tabla */}
            <tbody className="divide-y divide-gray-200">
              {listOrders && listOrders.length > 0 ? (
                listOrders.map((pedido, index) => (
                  <tr key={pedido._id || pedido.id || index} onClick={() => navigate(`orderDetail/${pedido._id || pedido.id}`)} title="Ver detalles" className="hover:bg-gray-50/50 transition-colors duration-200 cursor-pointer">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-sm">
                            {(userName || 'U').slice(0, 2).toUpperCase()}
                          </span>
                        </div>
                        <span className="text-sm font-semibold text-gray-800">
                          {pedido.user?.name || userName || 'Usuario'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-bold text-gray-800">
                        {formatPrice(pedido.total || 0)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {pedido.status === "Activo" || pedido.status === "active" || pedido.status === true ? (
                        <span className="inline-flex items-center space-x-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                          <CheckCircle className="w-3 h-3" />
                          <span>Activo</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">
                          <XCircle className="w-3 h-3" />
                          <span>Inactivo</span>
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <div className="flex items-center justify-center gap-3">
                        {/* Toggle Switch para Activar/Desactivar */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleStatus(pedido._id || pedido.id, pedido.status)
                          }}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                            pedido.status === "Activo" || pedido.status === "active" || pedido.status === true
                              ? 'bg-green-500 focus:ring-green-500'
                              : 'bg-gray-300 focus:ring-gray-400'
                          }`}
                          title={pedido.status === "Activo" || pedido.status === "active" || pedido.status === true ? "Desactivar pedido" : "Activar pedido"}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                              pedido.status === "Activo" || pedido.status === "active" || pedido.status === true
                                ? 'translate-x-6'
                                : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                    No hay pedidos disponibles
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}