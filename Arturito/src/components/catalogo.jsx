import React from "react";

export default function Catalogo({ products, onAddToCart }) {
  return (
    <div className="flex flex-wrap justify-center gap-6 p-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="border border-[#3C0414] rounded-lg shadow-md p-4 w-60 flex flex-col items-center bg-[#B63056]"
        >
          {/* Imagen */}
          <img
            src={product.src}
            alt={product.nombre}
            className="w-32 h-32 object-contain mb-2"
          />

          {/* Nombre */}
          <h3 className="font-bold text-lg mb-1">{product.nombre}</h3>

          {/* Descripción */}
          <p className="text-sm text-white transition mb-2 text-center">
            {product.descripcion}
          </p>

          {/* Cantidad disponible */}
          <p className="text-sm text-white transition mb-3">
            Disponible: {product.cantidad}
          </p>

          {/* Botón */}
          <button
            onClick={() => onAddToCart(product)}
            disabled={product.cantidad === 0}
            className={`px-3 py-1 rounded text-white transition ${product.cantidad === 0
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#3C0414] hover:bg-[#72102C]"
              }`}
          >
            {product.cantidad === 0 ? "Agotado" : "Agregar"}
          </button>
        </div>
      ))}
    </div>
  );
}
