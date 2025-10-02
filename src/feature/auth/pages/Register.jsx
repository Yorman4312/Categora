import React, { useState } from 'react';
import { ShoppingBag, User, Mail, Lock, Eye, EyeOff, Shield } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { authServices } from '../services/auth.services';

export const Register = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = React.useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    rol: ''
  });

  const [errors, setErrors] = useState({});
  const [hints, setHints] = useState({}); // Mensajes de recomendación dinámicos

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value
    }));
    setErrors((prev) => ({ ...prev, [id]: '' })); // limpiar error al escribir
  };

  const handleFocus = (field) => {
    setHints((prev) => ({ ...prev, [field]: true }));
  };

  const handleBlur = (field) => {
    setHints((prev) => ({ ...prev, [field]: false }));
  };

  // Validaciones
  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "El nombre de usuario es obligatorio.";
    } else if (formData.name.length < 3) {
      newErrors.name = "El nombre debe tener al menos 3 caracteres.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "El correo es obligatorio.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "El correo no es válido.";
    }

    if (!formData.password.trim()) {
      newErrors.password = "La contraseña es obligatoria.";
    } else if (formData.password.length < 6) {
      newErrors.password = "La contraseña debe tener al menos 6 caracteres.";
    }

    if (!formData.rol.trim()) {
      newErrors.rol = "Selecciona un rol.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Chequear si el formulario es válido en tiempo real
  const isFormValid = () => {
    return (
      formData.name.trim().length >= 3 &&
      /\S+@\S+\.\S+/.test(formData.email) &&
      formData.password.trim().length >= 6 &&
      formData.rol.trim() !== ''
    );
  };

  const handdleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return; // detener si hay errores

    const data = await authServices.register(formData);
    console.log("Datos a guardar:", data);

    if (data.success) {
      alert("✅ Registro exitoso ✅");
      setTimeout(() => {
        navigate('/')
      }, 500);
    } else {
      alert(`❌ Error en el registro: ${data.message} ❌`);
      console.error("Error de registro devuelto:", data);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      </div>

      {/* Register Card */}
      <div className="relative w-full max-w-md">
        <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 p-8">
          
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl mb-4 transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <ShoppingBag className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
              Categora
            </h1>
            <p className="text-gray-500 font-medium">Crea tu cuenta para comenzar</p>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-2xl bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
              Registro
            </h1>
          </div>

          {/* Form */}
          <form onSubmit={handdleSubmit} className="space-y-6">
            {/* Username Field */}
            <div className="group">
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                Nombre de Usuario
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors duration-200" />
                </div>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  onFocus={() => handleFocus("name")}
                  onBlur={() => handleBlur("name")}
                  className={`w-full pl-12 pr-4 py-4 bg-gray-50/50 border ${
                    errors.name ? "border-red-500" : "border-gray-200"
                  } rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all duration-200 placeholder-gray-400 hover:bg-gray-50 text-gray-800`}
                  placeholder="Tu nombre de usuario"
                />
              </div>
              {hints.name && !errors.name && (
                <p className="text-gray-500 text-sm mt-1">👉 El nombre debe tener al menos 3 caracteres.</p>
              )}
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            {/* Email Field */}
            <div className="group">
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                Correo Electrónico
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors duration-200" />
                </div>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onFocus={() => handleFocus("email")}
                  onBlur={() => handleBlur("email")}
                  className={`w-full pl-12 pr-4 py-4 bg-gray-50/50 border ${
                    errors.email ? "border-red-500" : "border-gray-200"
                  } rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all duration-200 placeholder-gray-400 hover:bg-gray-50 text-gray-800`}
                  placeholder="tu@ejemplo.com"
                />
              </div>
              {hints.email && !errors.email && (
                <p className="text-gray-500 text-sm mt-1">👉 Usa un correo válido (ejemplo: usuario@dominio.com).</p>
              )}
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            {/* Password Field */}
            <div className="group">
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                Contraseña
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors duration-200" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  onFocus={() => handleFocus("password")}
                  onBlur={() => handleBlur("password")}
                  className={`w-full pl-12 pr-12 py-4 bg-gray-50/50 border ${
                    errors.password ? "border-red-500" : "border-gray-200"
                  } rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all duration-200 placeholder-gray-400 hover:bg-gray-50 text-gray-800`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
              {hints.password && !errors.password && (
                <p className="text-gray-500 text-sm mt-1">👉 Usa al menos 6 caracteres, combina letras y números.</p>
              )}
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
            </div>

            {/* Role Field */}
            <div className="group">
              <label htmlFor="rol" className="block text-sm font-semibold text-gray-700 mb-2">
                Rol
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Shield className="h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors duration-200" />
                </div>
                <select
                  id="rol"
                  value={formData.rol}
                  onChange={handleInputChange}
                  onFocus={() => handleFocus("rol")}
                  onBlur={() => handleBlur("rol")}
                  className={`w-full pl-12 pr-4 py-4 bg-gray-50/50 border ${
                    errors.rol ? "border-red-500" : "border-gray-200"
                  } rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all duration-200 hover:bg-gray-50 text-gray-800 appearance-none cursor-pointer`}
                >
                  <option value="" disabled className="text-gray-400">
                    Selecciona un rol
                  </option>
                  <option value="Administrador" className="text-gray-800">
                    Administrador
                  </option>
                  <option value="Vendedor" className="text-gray-800">
                    Vendedor
                  </option>
                </select>
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {hints.rol && !errors.rol && (
                <p className="text-gray-500 text-sm mt-1">👉 Selecciona un rol: Administrador o Vendedor.</p>
              )}
              {errors.rol && <p className="text-red-500 text-sm mt-1">{errors.rol}</p>}
            </div>

            {/* Register Button */}
            <button
              type="submit"
              disabled={!isFormValid()}
              className={`w-full font-semibold py-4 px-6 rounded-xl shadow-lg transform transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2
                ${isFormValid()
                  ? "bg-gradient-to-r from-orange-500 to-red-600 text-white hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
            >
              <span className="flex items-center justify-center">
                Crear Cuenta
                <div className="ml-2 w-0 group-hover:w-4 transition-all duration-200 overflow-hidden">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </span>
            </button>
          </form>

          {/* Footer */}
          <div className="text-center mt-8">
            <p className="text-sm text-gray-500">
              ¿Ya tienes una cuenta?{' '}
              <Link
                to="/"
                className="font-semibold text-orange-600 hover:text-orange-700 transition-colors duration-200 hover:underline"
              >
                Inicia sesión aquí
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
