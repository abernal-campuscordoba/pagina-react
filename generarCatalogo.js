import { writeFile } from 'node:fs/promises'

const apiUrl = 'https://dummyjson.com/products?limit=150'
const maximumPerCategory = 20
const productGroups = [
  {
    categoria: 'Electrónica',
    slugs: ['smartphones', 'laptops', 'tablets'],
  },
  {
    categoria: 'Accesorios',
    slugs: ['mobile-accessories', 'mens-watches', 'womens-watches', 'sunglasses'],
  },
  {
    categoria: 'Hogar',
    slugs: ['home-decoration', 'furniture', 'kitchen-accessories'],
  },
]

const response = await fetch(apiUrl)
if (!response.ok) {
  throw new Error(`DummyJSON respondió con HTTP ${response.status}`)
}

const data = await response.json()
if (!Array.isArray(data.products)) {
  throw new Error('La respuesta de DummyJSON no contiene una lista de productos válida.')
}

const products = []

for (const group of productGroups) {
  const selectedProducts = data.products
    .filter((product) => group.slugs.includes(product.category))
    .slice(0, maximumPerCategory)

  if (selectedProducts.length < 2) {
    throw new Error(
      `DummyJSON devolvió menos de dos productos para la categoría ${group.categoria}.`,
    )
  }

  for (const product of selectedProducts) {
    if (
      typeof product.title !== 'string' ||
      typeof product.description !== 'string' ||
      !Number.isFinite(product.price) ||
      !Number.isInteger(product.stock) ||
      product.stock < 0
    ) {
      throw new Error(`El producto ${product.id} tiene datos incompletos o inválidos.`)
    }

    if (typeof (product.thumbnail || product.images?.[0]) !== 'string') {
      throw new Error(`El producto ${product.id} no tiene una imagen válida.`)
    }
  }

  const stockZeroCount = selectedProducts.filter((product) => product.stock === 0).length
  const requiredStockOverrides = Math.max(0, 2 - stockZeroCount)
  const productsToMarkOutOfStock = new Set(
    selectedProducts
      .filter((product) => product.stock > 0)
      .sort((productA, productB) => productA.stock - productB.stock)
      .slice(0, requiredStockOverrides)
      .map((product) => product.id),
  )

  if (productsToMarkOutOfStock.size < requiredStockOverrides) {
    throw new Error(
      `No hay productos suficientes para garantizar dos agotados en ${group.categoria}.`,
    )
  }

  for (const product of selectedProducts) {
    if (productsToMarkOutOfStock.has(product.id)) {
      console.warn(
        `Stock de demostración: "${product.title}" cambia de ${product.stock} a 0.`,
      )
    }

    products.push({
      id: products.length + 1,
      nombre: product.title,
      categoria: group.categoria,
      precio: product.price,
      stock: productsToMarkOutOfStock.has(product.id) ? 0 : product.stock,
      descripcion: product.description,
      imagen: product.thumbnail || product.images[0],
    })
  }
}

const output = `export const products = ${JSON.stringify(products, null, 2)}\n`
await writeFile(new URL('./src/data/products.js', import.meta.url), output, 'utf8')

console.log(`Catálogo actualizado: ${products.length} productos.`)
for (const group of productGroups) {
  const groupProducts = products.filter((product) => product.categoria === group.categoria)
  const soldOutCount = groupProducts.filter((product) => product.stock === 0).length
  console.log(`${group.categoria}: ${groupProducts.length} productos, ${soldOutCount} agotados.`)
}
