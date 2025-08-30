import fs from "fs/promises";
const path = "./src/persistencia/products.json"; // <-- Corrige la ruta

export async function getProducts() {
  try {
    const data = await fs.readFile(path, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export async function saveProducts(products) {
  await fs.writeFile(path, JSON.stringify(products, null, 2));
}