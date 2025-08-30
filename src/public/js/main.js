
const socket = io();

const form = document.getElementById("form-producto");
const lista = document.getElementById("lista-productos");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value;
  const precio = document.getElementById("precio").value;
  socket.emit("nuevoProducto", { nombre, precio });
  form.reset();
});

socket.on("productosActualizados", (productos) => {
  lista.innerHTML = "";
  if (productos.length === 0) {
    lista.innerHTML = "<li>No hay productos aún.</li>";
  } else {
    productos.forEach(p => {
      const li = document.createElement("li");
      li.innerHTML = `${p.nombre} - $${p.precio} <button onclick="eliminarProducto(${p.id})">Eliminar</button>`;
      lista.appendChild(li);
    });
  }
});

window.eliminarProducto = function(id) {
  socket.emit("eliminarProducto", id);
};