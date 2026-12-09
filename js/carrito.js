// js/carrito.js

import { showAlert, abrirModalCompra } from "./ui.js";

const contentProducts = document.querySelector("#contentProducts");
const emptyCartBtn = document.querySelector("#emptyCart");

let productsArray = [];

export function initCarrito() {
  // 1. Escucha clics en .btn-add en TODA la página (funciona en todas las secciones)
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-add")) {
      const cardProducto = e.target.closest(".product");
      if (cardProducto) {
        selectData(cardProducto);
      }
    }
  });

  // 2. Finalizar compra: muestra el modal con el total y vacía el carrito
  if (emptyCartBtn) {
    emptyCartBtn.addEventListener("click", () => {
      if (productsArray.length === 0) {
        showAlert("El carrito está vacío", "error");
        return;
      }

      const totalActual = document.querySelector("#total").textContent;
      abrirModalCompra(totalActual);

      // Vaciar estado, HTML y LocalStorage
      productsArray = [];
      productsHtml();
      updateCartCount();
      updateTotal();
      saveLocalStorage();
    });
  }

  // 3. Cargar productos guardados en LocalStorage al iniciar
  const loadProducts = localStorage.getItem("products");
  if (loadProducts) {
    productsArray = JSON.parse(loadProducts);
    productsHtml();
    updateCartCount();
    updateTotal();
  }
}

function selectData(prod) {
  // Busca específicamente .btn-add para no agarrar por error los botones de las estrellas
  const btnAdd = prod.querySelector(".btn-add");

  const productObj = {
    img: prod.querySelector("img").src,
    title: prod.querySelector("h4").textContent,
    price: parseFloat(
      prod
        .querySelector("#currentPrice")
        .textContent.replace("$", "")
        .replace(/\./g, ""),
    ),

    id: parseInt(btnAdd.dataset.id, 10),
    quantity: 1,
  };

  // Verificar si ya existe en el carrito
  const exists = productsArray.some((p) => p.id === productObj.id);
  if (exists) {
    showAlert("El producto ya existe en el carrito", "error");
    return;
  }

  productsArray = [...productsArray, productObj];
  showAlert("El producto fue agregado exitosamente", "success");

  productsHtml();
  updateCartCount();
  updateTotal();
  saveLocalStorage();
}

function productsHtml() {
  if (!contentProducts) return;
  contentProducts.innerHTML = "";

  productsArray.forEach((prod) => {
    const { img, title, price, quantity, id } = prod;

    const tr = document.createElement("tr");

    // Imagen
    const tdImg = document.createElement("td");
    const prodImg = document.createElement("img");
    prodImg.src = img;
    prodImg.alt = title;
    tdImg.appendChild(prodImg);

    // Título
    const tdTitle = document.createElement("td");
    const prodTitle = document.createElement("p");
    prodTitle.textContent = title;
    tdTitle.appendChild(prodTitle);

    // Precio
    const tdPrice = document.createElement("td");
    const prodPrice = document.createElement("p");
    prodPrice.textContent = `$${(price * quantity).toLocaleString("es-AR")}`;

    tdPrice.appendChild(prodPrice);

    // Cantidad
    const tdQuantity = document.createElement("td");
    const prodQuantity = document.createElement("input");
    prodQuantity.type = "number";
    prodQuantity.min = "1";
    prodQuantity.value = quantity;
    prodQuantity.dataset.id = id;
    prodQuantity.oninput = updateQuantity;
    tdQuantity.appendChild(prodQuantity);

    // Botón Eliminar
    const tdDelete = document.createElement("td");
    const prodDelete = document.createElement("button");
    prodDelete.type = "button";
    prodDelete.textContent = "X";
    prodDelete.onclick = () => destroyProduct(id);
    tdDelete.appendChild(prodDelete);

    tr.append(tdImg, tdTitle, tdPrice, tdQuantity, tdDelete);
    contentProducts.appendChild(tr);
  });
}

function updateQuantity(e) {
  const newQuantity = parseInt(e.target.value, 10);
  const idProd = parseInt(e.target.dataset.id, 10);

  const product = productsArray.find((prod) => prod.id === idProd);

  if (product && newQuantity > 0) {
    product.quantity = newQuantity;
  }

  productsHtml();
  updateTotal();
  updateCartCount();
  saveLocalStorage();
}

function destroyProduct(idProd) {
  productsArray = productsArray.filter((prod) => prod.id !== idProd);
  showAlert("Eliminado exitosamente", "success");

  productsHtml();
  updateCartCount();
  updateTotal();
  saveLocalStorage();
}

function saveLocalStorage() {
  localStorage.setItem("products", JSON.stringify(productsArray));
}

function updateCartCount() {
  const cartCount = document.querySelector("#cartCount");
  if (cartCount) {
    cartCount.textContent = productsArray.length;
  }
}

function updateTotal() {
  const total = document.querySelector("#total");
  const totalProduct = productsArray.reduce(
    (acc, prod) => acc + prod.price * prod.quantity,
    0,
  );
  if (total) {
    total.textContent = `$${totalProduct.toLocaleString("es-AR")}`;
  }
}
