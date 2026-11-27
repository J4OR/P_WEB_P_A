import { ProductoRepository } from "../repositories/productoRepository.js";

const demoProducts = [
  {
    nombre: "Choco chips",
    categoria: "Las clásicas",
    precio: 6500,
    peso: "80 g",
    descripcion: "Galleta doradita con abundantes chispas de chocolate.",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=80"
  },
  {
    nombre: "Doble chocolate",
    categoria: "Para los chocolateros",
    precio: 7000,
    peso: "85 g",
    descripcion: "Intensa, suave por dentro y con mucho chocolate.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80"
  },
  {
    nombre: "Avena & canela",
    categoria: "Las clásicas",
    precio: 6000,
    peso: "75 g",
    descripcion: "Una combinación casera, suave y llena de sabor.",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=700&q=80"
  },
  {
    nombre: "Red velvet",
    categoria: "Especiales",
    precio: 7500,
    peso: "85 g",
    descripcion: "Un bocado especial con centro suave y delicioso.",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=700&q=80"
  }
];

const productGrid = document.querySelector("#productos-grid");
const categoryFilters = document.querySelector("#filtros-categorias");
const searchInput = document.querySelector("#buscar-producto");
const emptyMessage = document.querySelector("#estado-catalogo");
const currency = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0
});

const repository = new ProductoRepository();
let products = repository.getAll();
let selectedCategory = "";

if (!products.length) products = demoProducts;

function createCategoryFilters() {
  const categories = [...new Set(products.map((product) => product.categoria).filter(Boolean))];
  const options = ["Todas", ...categories];

  categoryFilters.replaceChildren(...options.map((category, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filtro-categoria" + (index === 0 ? " activo" : "");
    button.textContent = category;
    button.dataset.category = index === 0 ? "" : category;
    button.setAttribute("aria-pressed", String(index === 0));
    return button;
  }));
}

function createProductCard(product, index) {
  const card = document.createElement("article");
  card.className = "producto";

  const imageContainer = document.createElement("div");
  imageContainer.className = "producto-imagen";

  const image = document.createElement("img");
  const photo = product.fotos?.find((item) => item?.dataUrl);
  image.src = photo?.dataUrl || product.image || demoProducts[index % demoProducts.length].image;
  image.alt = product.nombre ? `Galletas ${product.nombre}` : "Galletas artesanales";
  image.loading = "lazy";
  imageContainer.append(image);

  if (Number(product.stock) <= 0 && product.stock !== undefined) {
    const badge = document.createElement("span");
    badge.className = "etiqueta-agotado";
    badge.textContent = "Agotado";
    imageContainer.append(badge);
  }

  const info = document.createElement("div");
  info.className = "producto-info";

  const category = document.createElement("p");
  category.className = "producto-categoria";
  category.textContent = product.categoria || "Recién horneadas";

  const title = document.createElement("h3");
  title.textContent = product.nombre || "Galleta artesanal";

  const description = document.createElement("p");
  description.className = "producto-descripcion";
  description.textContent = product.descripcion || "Una galleta artesanal preparada con mucho cariño.";

  const footer = document.createElement("div");
  footer.className = "producto-pie";

  const price = document.createElement("span");
  price.className = "producto-precio";
  price.textContent = currency.format(Number(product.precio) || 0);

  const weight = document.createElement("span");
  weight.className = "producto-peso";
  weight.textContent = product.peso || "";

  footer.append(price, weight);
  info.append(category, title, description, footer);
  card.append(imageContainer, info);
  return card;
}

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("es");
  const visibleProducts = products.filter((product) => {
    const matchesCategory = !selectedCategory || product.categoria === selectedCategory;
    const searchableText = [product.nombre, product.categoria, product.descripcion]
      .filter(Boolean)
      .join(" ")
      .toLocaleLowerCase("es");
    return matchesCategory && searchableText.includes(query);
  });

  productGrid.replaceChildren(...visibleProducts.map(createProductCard));
  emptyMessage.hidden = visibleProducts.length > 0;
  emptyMessage.textContent = products.length
    ? "No encontramos productos con esa búsqueda. Prueba con otra palabra o categoría."
    : "Pronto tendremos galletas deliciosas para ti.";
}

categoryFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  selectedCategory = button.dataset.category;
  categoryFilters.querySelectorAll(".filtro-categoria").forEach((filter) => {
    const isSelected = filter === button;
    filter.classList.toggle("activo", isSelected);
    filter.setAttribute("aria-pressed", String(isSelected));
  });
  renderProducts();
});

searchInput.addEventListener("input", renderProducts);
document.querySelector("#anio").textContent = String(new Date().getFullYear());
createCategoryFilters();
renderProducts();
