import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, User, DollarSign, CheckCircle, Package, Plus, Trash2, Save, X, AlertCircle } from 'lucide-react';
import { ProductServices } from '../../products/services/products.services';
import { OrderServices } from '../services/orders.services';

export const FormOrders = () => {
  const navigate = useNavigate();
  const [estado, setEstado] = useState(true);
  const [productos, setProductos] = useState([]);
  const [productosSeleccionados, setProductosSeleccionados] = useState([]);
  const [productoActual, setProductoActual] = useState('');
  const [cantidadActual, setCantidadActual] = useState(1);
  const [loading, setLoading] = useState(false);

  // Obtener información del usuario desde localStorage
  const storedData = localStorage.getItem("tokenCategora");
  const userInfo = storedData ? JSON.parse(storedData) : null;
  const userName = userInfo?.userData?.name || "Usuario";
  const userId = userInfo?.userData?._id || userInfo?.userData?.id;

  useEffect(() => {
    fetchProductos();
  }, []);

  const fetchProductos = async () => {
    try {
      const response = await ProductServices.getAllProducts();
      setProductos(response || []);
    } catch (error) {
      console.error("Error al cargar productos:", error);
    }
  };

  const calcularTotal = () => {
    return productosSeleccionados.reduce((total, item) => {
      const producto = productos.find(p => p._id === item.productoId);
      return total + (producto ? producto.price * item.cantidad : 0);
    }, 0);
  };

  const validarStock = () => {
    for (const item of productosSeleccionados) {
      const producto = productos.find(p => p._id === item.productoId);
      if (producto && item.cantidad > producto.stock) {
        return {
          valido: false,
          mensaje: `⚠️ El producto "${producto.name}" no tiene suficiente stock. Stock disponible: ${producto.stock}, Cantidad solicitada: ${item.cantidad} ⚠️`
        };
      }
    }
    return { valido: true };
  };

  const agregarProducto = () => {
    if (!productoActual) {
      alert("⚠️ Selecciona un producto ⚠️");
      return;
    }
    if (cantidadActual <= 0) {
      alert("⚠️ La cantidad debe ser mayor a 0 ⚠️");
      return;
    }

    const producto = productos.find(p => p._id === productoActual);
    
    if (producto && cantidadActual > producto.stock) {
      alert(`⚠️ Stock insuficiente. El producto "${producto.name}" solo tiene ${producto.stock} unidades disponibles ⚠️`);
      return;
    }

    const yaExiste = productosSeleccionados.find(p => p.productoId === productoActual);
    if (yaExiste) {
      alert("⚠️ Este producto ya está agregado. Si deseas cambiar la cantidad, elimínalo y agrégalo nuevamente. ⚠️");
      return;
    }

    setProductosSeleccionados([
      ...productosSeleccionados,
      { productoId: productoActual, cantidad: cantidadActual }
    ]);
    setProductoActual('');
    setCantidadActual(1);
  };

  const eliminarProducto = (productoId) => {
    setProductosSeleccionados(productosSeleccionados.filter(p => p.productoId !== productoId));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (productosSeleccionados.length === 0) {
      alert("⚠️ Debes agregar al menos un producto al pedido ⚠️");
      return;
    }

    if (!userId) {
      alert("❌ Error: No se pudo obtener la información del usuario. Cierra sesión e inicia nuevamente. ❌");
      return;
    }

    const validacion = validarStock();
    if (!validacion.valido) {
      alert(validacion.mensaje);
      return;
    }

    setLoading(true);

    try {
      const orderData = {
        userId: userId,
        total: calcularTotal(),
        status: estado,
        details: productosSeleccionados.map(item => ({
          productId: item.productoId,
          amount: item.cantidad
        }))
      };

      const response = await OrderServices.createOrder(orderData);
      
      if (response) {
        alert("✅ ¡Pedido creado exitosamente! ✅");
        navigate('/dashboard/orders');
      }
    } catch (error) {
      console.error("Error al crear pedido:", error);
      alert("❌ Hubo un error al crear el pedido. Por favor intenta nuevamente. ❌");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (productosSeleccionados.length > 0) {
      const confirmar = window.confirm("⚠️ ¿Estás seguro de cancelar? Se perderán todos los productos agregados. ⚠️");
      if (!confirmar) return;
    }
    navigate('/dashboard/orders');
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP'
    }).format(price);
  };

  const getStockDisponible = () => {
    if (!productoActual) return null;
    const producto = productos.find(p => p._id === productoActual);
    return producto ? producto.stock : null;
  };

  const stockDisponible = getStockDisponible();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl">
          <ShoppingCart className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
            Registrar Nuevo Pedido
          </h1>
          <p className="text-gray-500 font-medium">Completa la información del pedido</p>
        </div>
      </div>

      {/* Formulario */}
      <form onSubmit={handleSubmit} className="bg-white/95 backdrop-blur-lg rounded-2xl border border-gray-200/50 shadow-lg p-8">
        <div className="space-y-6">
          {/* Usuario */}
          <div className="group">
            <label htmlFor="usuario" className="block text-sm font-semibold text-gray-700 mb-2">
              Usuario
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                id="usuario"
                value={userName}
                disabled
                className="w-full pl-12 pr-4 py-4 bg-gray-100 border border-gray-200 rounded-xl outline-none text-gray-600 cursor-not-allowed"
              />
            </div>
          </div>

          {/* Estado */}
          <div className="group">
            <label htmlFor="estado" className="block text-sm font-semibold text-gray-700 mb-2">
              Estado
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <CheckCircle className="h-5 w-5 text-gray-400" />
              </div>
              <select
                id="estado"
                value={estado ? "Activo" : "Inactivo"}
                onChange={(e) => setEstado(e.target.value === "Activo")}
                className={`w-full pl-12 pr-4 py-4 rounded-xl focus:ring-2 focus:ring-offset-2 outline-none appearance-none cursor-pointer transition-all duration-200
                  ${estado 
                    ? "bg-green-50 border border-green-300 text-green-700 focus:ring-green-500" 
                    : "bg-red-50 border border-red-300 text-red-700 focus:ring-red-500"
                  }`}
              >
                <option value="Activo" className="text-gray-800">Activo</option>
                <option value="Inactivo" className="text-gray-800">Inactivo</option>
              </select>
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Agregar Productos */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Agregar Productos al Pedido</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="md:col-span-2 group">
                <label htmlFor="producto" className="block text-sm font-semibold text-gray-700 mb-2">
                  Producto
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Package className="h-5 w-5 text-gray-400" />
                  </div>
                  <select
                    id="producto"
                    value={productoActual}
                    onChange={(e) => setProductoActual(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition-all duration-200 hover:bg-gray-50 text-gray-800 appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Selecciona un producto</option>
                    {productos.map((producto) => (
                      <option key={producto._id} value={producto._id}>
                        {producto.name} - {formatPrice(producto.price)} (Stock: {producto.stock})
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Cantidad */}
              <div className="group">
                <label htmlFor="cantidad" className="block text-sm font-semibold text-gray-700 mb-2">
                  Cantidad {stockDisponible !== null && `(Máx: ${stockDisponible})`}
                </label>
                <input
                  type="number"
                  id="cantidad"
                  min="1"
                  max={stockDisponible || undefined}
                  value={cantidadActual}
                  onChange={(e) => setCantidadActual(parseInt(e.target.value) || 1)}
                  className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition-all duration-200 hover:bg-gray-50 text-gray-800"
                />
              </div>
            </div>

            {/* Botón Agregar Producto */}
            <button
              type="button"
              onClick={agregarProducto}
              className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              <Plus className="w-5 h-5" />
              <span>Agregar Producto</span>
            </button>
          </div>

          {/* Lista de Productos */}
          {productosSeleccionados.length > 0 && (
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                Productos en el Pedido ({productosSeleccionados.length})
              </h3>
              <div className="space-y-3">
                {productosSeleccionados.map((item) => {
                  const producto = productos.find(p => p._id === item.productoId);
                  const stockSuficiente = producto && item.cantidad <= producto.stock;
                  
                  return (
                    <div 
                      key={item.productoId} 
                      className={`flex items-center justify-between p-4 rounded-xl ${
                        stockSuficiente ? 'bg-gray-50' : 'bg-red-50 border border-red-200'
                      }`}
                    >
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <p className="font-semibold text-gray-800">{producto?.name}</p>
                          {!stockSuficiente && (
                            <span className="inline-flex items-center space-x-1 px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">
                              <AlertCircle className="w-3 h-3" />
                              <span>Sin stock</span>
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">
                          Cantidad: {item.cantidad} × {formatPrice(producto?.price || 0)} = {formatPrice((producto?.price || 0) * item.cantidad)}
                        </p>
                        {!stockSuficiente && (
                          <p className="text-xs text-red-600 mt-1">
                            Stock disponible: {producto?.stock || 0} unidades
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => eliminarProducto(item.productoId)}
                        className="p-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition-colors duration-200"
                        title="Eliminar producto"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Total */}
          <div className="group">
            <label htmlFor="total" className="block text-sm font-semibold text-gray-700 mb-2">
              Total del Pedido
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <DollarSign className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                id="total"
                value={formatPrice(calcularTotal())}
                disabled
                className="w-full pl-12 pr-4 py-4 bg-gray-100 border border-gray-200 rounded-xl outline-none text-gray-800 font-bold text-lg cursor-not-allowed"
              />
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="submit"
              disabled={loading || productosSeleccionados.length === 0}
              className={`flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold px-6 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 cursor-pointer ${
                loading || productosSeleccionados.length === 0 ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <Save className="w-5 h-5" />
              <span>{loading ? 'Guardando...' : 'Guardar Pedido'}</span>
            </button>
            <button
              type="button"
              onClick={handleCancel}
              disabled={loading}
              className="flex-1 flex items-center justify-center space-x-2 bg-gray-100 text-gray-700 font-semibold px-6 py-4 rounded-xl hover:bg-gray-200 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2 cursor-pointer"
            >
              <X className="w-5 h-5" />
              <span>Cancelar</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
