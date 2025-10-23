import React from "react";

export default function Carrito({ cart, onRemoveFromCart }) {
  return (
    <div className="left-0 w-full bg-[#3C0414] text-white p-4 overflow-x-auto">
      <h2 className="font-bold mb-2">Carrito:</h2>

      {cart.length === 0 ? (
        <p>No hay productos</p>
      ) : (
        <div className="flex gap-4 pb-2 min-w-max">
          {cart.map((product) => (
            <div
              key={product.id}
              className="bg-[#B63056] text-black p-2 rounded shadow-md flex flex-col items-center w-32 flex-shrink-0"
            >
              <img src={product.src} alt={product.nombre} className="w-16 h-16" />
              <p className="font-semibold text-white">{product.nombre}</p>
              <p className="text-xs text-white">Cantidad: {product.cantidad}</p>
              <button
                onClick={() => onRemoveFromCart(product)}
                className="bg-red-500 text-white px-2 py-1 rounded mt-2 hover:bg-red-700 transition"
              >
                Quitar
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
