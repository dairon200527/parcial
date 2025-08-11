import React, { useState } from "react";
import './CSS/TiendaPC.css'

const productosDemo = [
  { id: 1, nombre: "Tarjeta Gráfica RTX 4070", precio: 2800, imagen: "https://tse1.mm.bing.net/th/id/OIP.TqWFRrfeGWvf1yr-qFc1DQHaGV?cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 2, nombre: "Procesador AMD Ryzen 7 5800X", precio: 1600, imagen: "https://tse4.mm.bing.net/th/id/OIP.ijqbXZo7ZfTG0A12uOkzfAAAAA?cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 3, nombre: "Placa Base ASUS ROG", precio: 900, imagen: "hhttps://tse4.mm.bing.net/th/id/OIP.5f05tBt0byC_wKorcyxYNgHaH6?cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 4, nombre: "Memoria RAM 16GB DDR4", precio: 300, imagen: "https://thfvnext.bing.com/th/id/OIP.lPU9PabAywTZkuWddPyTZwHaHa?o=7&cb=thfvnextrm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
];

export default function TiendaPC() {
  const [carrito, setCarrito] = useState([]);

  const agregarAlCarrito = (producto) => {
    setCarrito((c) => [...c, producto]);
  };

  const eliminarDelCarrito = (id) => {
    setCarrito((c) => c.filter((p, i) => i !== id));
  };

  const total = carrito.reduce((acc, prod) => acc + prod.precio, 0);

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-3 gap-6">
      {/* Lista de productos */}
      <div className="col-span-2">
        <h2 className="text-2xl font-bold mb-4">Catálogo de Productos</h2>
        <div className="grid grid-cols-2 gap-4">
          {productosDemo.map((p) => (
            <div key={p.id} className="border rounded-lg p-4 shadow-sm">
              <img src={p.imagen} alt={p.nombre} className="w-full h-40 object-cover rounded" />
              <h3 className="mt-2 font-semibold">{p.nombre}</h3>
              <p className="text-gray-700">${p.precio}</p>
              <button
                onClick={() => agregarAlCarrito(p)}
                className="mt-2 px-3 py-2 bg-blue-600 text-white rounded"
              >
                Agregar al carrito
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Carrito */}
      <div className="border rounded-lg p-4 shadow-md bg-white">
        <h2 className="text-xl font-bold mb-4">Carrito de Compras</h2>
        {carrito.length === 0 ? (
          <p className="text-gray-500">Tu carrito está vacío</p>
        ) : (
          <ul>
            {carrito.map((p, i) => (
              <li key={i} className="flex justify-between items-center border-b py-2">
                <span>{p.nombre}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">${p.precio}</span>
                  <button onClick={() => eliminarDelCarrito(i)} className="text-red-500">X</button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4 font-semibold">Total: ${total}</div>
        {carrito.length > 0 && (
            onclick=
          <button className="mt-3 w-full px-3 py-2 bg-green-600 text-white rounded">Finalizar compra</button>
        )}
      </div>
    </div>
  );
}
