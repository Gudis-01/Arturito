import React, { useState } from "react";

export default function AgregarProducto({ onAddProduct }) {
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [cantidad, setCantidad] = useState("");
    const [imagen, setImagen] = useState(null); // guarda la imagen como base64 o URL temporal

    // Manejar drag & drop
    const handleDrop = (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith("image/")) {
            const reader = new FileReader();
            reader.onload = () => setImagen(reader.result);
            reader.readAsDataURL(file);
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && file.type.startsWith("image/")) {
            const reader = new FileReader();
            reader.onload = () => setImagen(reader.result);
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!nombre || !descripcion || !cantidad || !imagen) {
            alert("Por favor llena todos los campos y agrega una imagen");
            return;
        }

        const nuevoProducto = {
            id: Date.now(),
            nombre,
            descripcion,
            cantidad: parseInt(cantidad),
            src: imagen,
        };

        onAddProduct(nuevoProducto);

        // limpiar
        setNombre("");
        setDescripcion("");
        setCantidad("");
        setImagen(null);
        setMostrarFormulario(false);
    };

    return (
        <div className="text-center mb-6">
            {/* Botón principal */}
            {!mostrarFormulario && (
                <button
                    onClick={() => setMostrarFormulario(true)}
                    className="bg-[#3C0414] hover:bg-[#72102C] text-white px-4 py-2 rounded-lg font-bold transition"
                >
                    ➕ Agregar Producto
                </button>
            )}

            {/* Formulario */}
            {mostrarFormulario && (
                <form
                    onSubmit={handleSubmit}
                    className="bg-[#B63056] text-white p-6 rounded-lg shadow-md max-w-md mx-auto mt-4"
                >
                    <h2 className="text-xl font-bold mb-3">Nuevo Producto</h2>

                    <div className="flex flex-col gap-3">
                        <input
                            type="text"
                            placeholder="Nombre del producto"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            className="p-2 rounded text-black"
                        />
                        <input
                            type="text"
                            placeholder="Descripción"
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                            className="p-2 rounded text-black"
                        />
                        <input
                            type="number"
                            placeholder="Cantidad disponible"
                            value={cantidad}
                            onChange={(e) => setCantidad(e.target.value)}
                            className="p-2 rounded text-black"
                        />

                        {/* Área de arrastre para imagen */}
                        <div
                            onDrop={handleDrop}
                            onDragOver={(e) => e.preventDefault()}
                            className="border-2 border-dashed border-white p-4 rounded cursor-pointer"
                            onClick={() => document.getElementById("fileInput").click()}
                        >
                            {imagen ? (
                                <img
                                    src={imagen}
                                    alt="Vista previa"
                                    className="mx-auto w-32 h-32 object-cover rounded"
                                />
                            ) : (
                                <p className="text-sm">Arrastra una imagen aquí o haz clic para seleccionar</p>
                            )}
                            <input
                                id="fileInput"
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="hidden"
                            />
                        </div>

                        {/* Botones */}
                        <div className="flex justify-between mt-3">
                            <button
                                type="button"
                                onClick={() => setMostrarFormulario(false)}
                                className="bg-gray-400 hover:bg-gray-500 text-white px-3 py-1 rounded transition"
                            >
                                Cancelar
                            </button>

                            <button
                                type="submit"
                                className="bg-[#3C0414] hover:bg-[#72102C] px-3 py-1 rounded font-bold transition"
                            >
                                Agregar
                            </button>
                        </div>
                    </div>
                </form>
            )}
        </div>
    );
}
