import express from 'express';
import {engine} from "express-handlebars";
import { getProducts, saveProducts } from "./public/js/productManager.js";
import fs from "fs/promises";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './src/views');

app.use(express.json());
app.use(express.static("./src/public"))



app.get("/", async (req, res) => {
  const productos = await getProducts();

  res.render("index", { productos });
  
});

const httpServer = app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

import { Server } from "socket.io"

const io = new Server(httpServer)


io.on("connection", async (socket) => {
  console.log("Nuevo cliente conectado");
  socket.emit("productosActualizados", await getProducts());

  socket.on("nuevoProducto", async (producto) => {
    const productos = await getProducts();
    producto.id = Date.now();
    productos.push(producto);
    await saveProducts(productos);
    io.emit("productosActualizados", productos);
  });

  socket.on("eliminarProducto", async (id) => {
    let productos = await getProducts();
    productos = productos.filter(p => p.id !== id);
    await saveProducts(productos);
    io.emit("productosActualizados", productos);
  });
});