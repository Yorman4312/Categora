import React, { useState, useEffect } from 'react';
import { Package, FileText, DollarSign, Hash, Tag, Save, X } from 'lucide-react';
import { ProductServices } from '../services/products.services';
import { useNavigate, useParams } from 'react-router-dom';

export const FormProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      const fetchProduct = async () => {
        try {
          setLoading(true);
          const product = await ProductServices.getProductById(id);
          setFormData({
            name: product.name || '',
            description: product.description || '',
            price: product.price || '',
            stock: product.stock || '',
            category: product.category || ''
          });
        } catch (error) {
          console.error("❌ Error al cargar los datos del producto ❌", error);
          alert(`❌ Error al cargar los datos del producto. Inténtalo de nuevo. ❌`);
        } finally {
          setLoading(false);
        }
      };
      fetchProduct();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value
    }));

    validateField(id, value);
  };

  const validateField = (field, value) => {
    let errorMsg = "";

    switch (field) {
      case "name":
        if (!value.trim()) errorMsg = "El nombre es obligatorio.";
        else if (value.length < 3) errorMsg = "El nombre debe tener al menos 3 caracteres.";
        break;
      case "description":
        if (!value.trim()) errorMsg = "La descripción es obligatoria.";
        else if (value.length < 10) errorMsg = "Debe tener al menos 10 caracteres.";
        break;
      case "price":
        if (!value) errorMsg = "El precio es obligatorio.";
        else if (parseFloat(value) <= 0) errorMsg = "El precio debe ser mayor a 0.";
        break;
      case "stock":
        if (!value) errorMsg = "El stock es obligatorio.";
        else if (parseInt(value) < 0) errorMsg = "El stock no puede ser negativo.";
        break;
      case "category":
        if (!value) errorMsg = "Debes seleccionar una categoría.";
        break;
      default:
        break;
    }

    setErrors((prev) => ({
      ...prev,
      [field]: errorMsg
    }));
  };

  const validateForm = () => {
    const fields = ["name", "description", "price", "stock", "category"];
    let valid = true;
    const newErrors = {};

    fields.forEach((field) => {
      validateField(field, formData[field]);
      if (!formData[field] || errors[field]) {
        valid = false;
      }
    });

    setErrors(newErrors);
    return valid;
  };

  const handleReturn = () => {
    navigate('/dashboard/products');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      if (isEditMode) {
        await ProductServices.updateProduct(id, formData);
        alert(`✅ Producto ${formData.name} actualizado con éxito! ✅`);
      } else {
        await ProductServices.createProduct(formData);
        alert(`✅ Producto ${formData.name} registrado con éxito! ✅`);
      }
      navigate('/dashboard/products');
    } catch (error) {
      console.error("Error:", error);
      alert('❌ Error al guardar el producto. Inténtalo de nuevo. ❌');
    }
  };

  const isFormValid =
    formData.name &&
    formData.description &&
    formData.price &&
    formData.stock &&
    formData.category &&
    Object.values(errors).every((err) => !err);

  if (loading) {
    return <div>Cargando datos del producto...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl">
          <Package className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
            {isEditMode ? 'Editar Producto' : 'Registrar Nuevo Producto'}
          </h1>
          <p className="text-gray-500 font-medium">Completa la información del producto</p>
        </div>
      </div>

      {/* Formulario */}
      <form onSubmit={handleSubmit} className="bg-white/95 backdrop-blur-lg rounded-2xl border border-gray-200/50 shadow-lg p-8">
        <div className="space-y-6">
          {/* Nombre */}
          <div className="group">
            <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
              Nombre del Producto
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FileText className="h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors duration-200" />
              </div>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-4 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all duration-200 placeholder-gray-400 hover:bg-gray-50 text-gray-800"
                placeholder="Ej: Laptop Dell XPS 13"
              />
            </div>
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          {/* Descripción */}
          <div className="group">
            <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-2">
              Descripción
            </label>
            <div className="relative">
              <div className="absolute top-4 left-0 pl-4 flex items-start pointer-events-none">
                <FileText className="h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors duration-200" />
              </div>
              <textarea
                id="description"
                rows="2"
                value={formData.description}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-4 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all duration-200 placeholder-gray-400 hover:bg-gray-50 text-gray-800 resize-none"
                placeholder="Describe las características del producto..."
              ></textarea>
            </div>
            {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
          </div>

          {/* Precio y Stock en una fila */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Precio */}
            <div className="group">
              <label htmlFor="price" className="block text-sm font-semibold text-gray-700 mb-2">
                Precio
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <DollarSign className="h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors duration-200" />
                </div>
                <input
                  type="number"
                  id="price"
                  step="0.01"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all duration-200 placeholder-gray-400 hover:bg-gray-50 text-gray-800"
                  placeholder="0.00"
                />
              </div>
              {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
            </div>

            {/* Stock */}
            <div className="group">
              <label htmlFor="stock" className="block text-sm font-semibold text-gray-700 mb-2">
                Stock
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Hash className="h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors duration-200" />
                </div>
                <input
                  type="number"
                  id="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all duration-200 placeholder-gray-400 hover:bg-gray-50 text-gray-800"
                  placeholder="0"
                />
              </div>
              {errors.stock && <p className="text-red-500 text-sm mt-1">{errors.stock}</p>}
            </div>
          </div>

          {/* Categoría */}
          <div className="group">
            <label htmlFor="category" className="block text-sm font-semibold text-gray-700 mb-2">
              Categoría
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Tag className="h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors duration-200" />
              </div>
              <select
                id="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-4 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all duration-200 hover:bg-gray-50 text-gray-800 appearance-none cursor-pointer"
              >
                <option value="" disabled className="text-gray-400">
                  Selecciona una categoría
                </option>
                <option value="electronicos" className="text-gray-800">Electrónicos</option>
                <option value="telefonos" className="text-gray-800">Teléfonos</option>
                <option value="audio" className="text-gray-800">Audio</option>
                <option value="monitores" className="text-gray-800">Monitores</option>
                <option value="accesorios" className="text-gray-800">Accesorios</option>
              </select>
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
            {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
          </div>

          {/* Botones de acción */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="submit"
              disabled={!isFormValid}
              className={`flex-1 flex items-center justify-center space-x-2 font-semibold px-6 py-4 rounded-xl shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer
                ${isFormValid
                  ? "bg-gradient-to-r from-orange-500 to-red-600 text-white hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] focus:ring-orange-500"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
            >
              <Save className="w-5 h-5" />
              <span>Guardar Producto</span>
            </button>
            <button
              onClick={handleReturn}
              type="button"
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
