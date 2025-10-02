import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, Package, Hash, DollarSign, ArrowLeft } from 'lucide-react';
import { OrderServices } from '../services/orders.services';
import { ProductServices } from '../../products/services/products.services';

export const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [orderDetails, setOrderDetails] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrderDetails();
  }, [id]);

  const fetchOrderDetails = async () => {
    try {
      setLoading(true);
      const response = await OrderServices.getOrderById(id);
      const responseOrderDetails = await OrderServices.getAllOrderDetails();
      const productDetails = await ProductServices.getAllProducts();

      // Id del pedido actual
      const idPedido = response._id || response.id;

      // Lista con los IDs y cantidades filtrados del pedido
      const filterId = [];

      // Ciclo para obtener IDs y cantidades del pedido
      for(let i = 0; i < responseOrderDetails.length; i++) {
        if(responseOrderDetails[i].orderId === idPedido) {
          filterId.push({
            productId: responseOrderDetails[i].productId,
            amount: responseOrderDetails[i].amount
          });
        }
      }

      // Lista de los productos con sus cantidades que se imprimirán en la tabla
      const productsData = filterId.map(item => {
        const product = productDetails.find(p => p._id === item.productId);
        return {
          ...product,
          amount: item.amount
        };
      });
      
      console.log("Productos filtrados del pedido:", productsData);

      setOrderDetails(response);
      setProducts(productsData);
    } catch (error) {
      console.error("Error al cargar detalles:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP'
    }).format(price);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500 text-lg">Cargando detalles del pedido...</div>
      </div>
    );
  }

  if (!orderDetails) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500 text-lg">No se encontraron detalles del pedido</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header con botón de regreso */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigate('/dashboard/orders')}
            className="flex items-center justify-center w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl">
            <ShoppingCart className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Detalles del Pedido #{id.slice(-6)}
            </h1>
            <p className="text-gray-500 font-medium">Información completa del pedido</p>
          </div>
        </div>
      </div>

      {/* Información general del pedido */}
      <div className="bg-white/95 backdrop-blur-lg rounded-2xl border border-gray-200/50 shadow-lg p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Información del Pedido</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gray-50 rounded-xl">
            <p className="text-sm text-gray-500 mb-1">ID del Pedido</p>
            <p className="text-sm font-semibold text-gray-800">{id}</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl">
            <p className="text-sm text-gray-500 mb-1">Total del Pedido</p>
            <p className="text-lg font-bold text-gray-800">
              {formatPrice(orderDetails.total || 0)}
            </p>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl">
            <p className="text-sm text-gray-500 mb-1">Estado</p>
            <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
              orderDetails.status ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {orderDetails.status ? 'Activo' : 'Inactivo'}
            </span>
          </div>
        </div>
      </div>

      {/* Tabla de Productos */}
      <div className="bg-white/95 backdrop-blur-lg rounded-2xl border border-gray-200/50 shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-800">Productos del Pedido</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            {/* Header de la tabla */}
            <thead className="bg-gray-50/50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <Package className="w-4 h-4" />
                    <span>Nombre del Producto</span>
                  </div>
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <Hash className="w-4 h-4" />
                    <span>Cantidad</span>
                  </div>
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <DollarSign className="w-4 h-4" />
                    <span>Precio Unitario</span>
                  </div>
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <DollarSign className="w-4 h-4" />
                    <span>Subtotal</span>
                  </div>
                </th>
              </tr>
            </thead>

            {/* Body de la tabla */}
            <tbody className="divide-y divide-gray-200">
              {products && products.length > 0 ? (
                products.map((item, index) => (
                  <tr key={item._id || index} className="hover:bg-gray-50/50 transition-colors duration-200">
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-gray-800">
                        {item.name || 'Producto sin nombre'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold">
                        {item.amount || 0}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-bold text-gray-800">
                        {formatPrice(item.price || 0)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-bold text-orange-600">
                        {formatPrice((item.price || 0) * (item.amount || 0))}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                    No hay productos en este pedido
                  </td>
                </tr>
              )}
            </tbody>

            {/* Footer con total */}
            {products && products.length > 0 && (
              <tfoot className="bg-gray-50/50">
                <tr>
                  <td colSpan="3" className="px-6 py-4 text-right text-sm font-bold text-gray-800">
                    Total del Pedido:
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-lg font-bold text-orange-600">
                      {formatPrice(orderDetails.total || 0)}
                    </span>
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>
    </div>
  );
}