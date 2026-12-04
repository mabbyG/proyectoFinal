const listProducts = document.querySelector("#listProducts");
const contentProducts=document.querySelector("#contentProducts");
let productsArrays = [];
/**creo funcion  */
document.addEventListener("DOMContentLoaded", function () {
    eventListeners();
});

function eventListeners() {
    listProducts.addEventListener("click", getDataElements);
}
/*ver cantidad en el globo del carrito*/
function updateCartCount(){
    const cartCount=document.querySelector('#cartCount');
    cartCount.textContent= productsArrays.length;
}

/*ver el total*/
 
function updateTotal(){
    const total= document.querySelector('#total');
    let totalProduct = productsArrays.reduce((total, prod)=>total + prod.price * prod.quantity, 0);
    total.textContent=totalProduct;
    }


function getDataElements(event) {
    if (event.target.classList.contains("btn-add")) {
        const elementHTML = event.target.parentElement.parentElement;
        selectData(elementHTML);
    }
}
/*seleccion de productos*/
function selectData(prod) {
    const productObj = {
        img: prod.querySelector("img").src,
        title: prod.querySelector("h4").textContent,
        price: parseFloat(
            prod.querySelector("#currentPrice").textContent.replace("$", ""),
        ),
        id: parseInt(prod.querySelector('button[type="button"]').dataset.id, 10),
        quantity: 1,
    };

    const exists=productsArrays.some(prod => prod.id === productObj.id);
        if (exists){ 
            showAlert('El producto ya existe en el carrito', 'error');
            return;

        }



    productsArrays = [...productsArrays, productObj];
  
    showAlert('El producto fue agregado a tu carrito','success'); 
    productsHtml();
    updateCartCount();
    updateTotal();
}
/*crear html y mostrar productos*/
function productsHtml() {
    cleanHtml();
    productsArrays.forEach(prod => {
        const { img, title, price, quantity, id } = prod;

        const tr = document.createElement('tr'); /** tr(table row) creo  una fila dentro de la tabla */
/*Img*/
        const tdImg = document.createElement('td'); /** td(table data) creo  una celda dentro de la fila */
        const prodImg = document.createElement('img');
        prodImg.src = img;
        prodImg.alt = 'imagen producto';
        tdImg.appendChild(prodImg);
/*Title*/
        const tdTitle = document.createElement('td');
        const prodTitle = document.createElement('p');
        prodTitle.textContent = title;
        tdTitle.appendChild(prodTitle);
/*Price*/
        const tdPrice = document.createElement('td');
        const prodPrice = document.createElement('p');
        prodPrice.textContent = `$${price * quantity}`;/*`$${price.toFixed(2)}`*/
        tdPrice.appendChild(prodPrice);
/*Quantity,id*/
        const tdQuantity= document.createElement('td');
        const prodQuantity = document.createElement('input');
        prodQuantity.type= 'number';
        prodQuantity.min='1';
        prodQuantity.value=quantity;
        prodQuantity.dataset.id=id;
        prodQuantity.oninput=updateQuantity;
        tdQuantity.appendChild(prodQuantity);
/* delete*/
        const tdDelete= document.createElement('td');
        const prodDelete = document.createElement('button'); 
        prodDelete.type='button';     
        prodDelete.textContent='x';
        prodDelete.onclick=() => destroyProduct(id)
        tdDelete.appendChild(prodDelete);
/*agregamos todos los elementos creados*/
        tr.append(tdImg, tdTitle, tdPrice, tdQuantity, tdDelete);

       contentProducts.appendChild(tr);
    });
}
/*control de cantidad de productos ene l carrtito con input numerico*/
function updateQuantity(event){
    const newQuantity =parseInt(event.target.value,10);
    const idProd=parseInt(event.target.dataset.id,10);

    const product=productsArrays.find(prod => prod.id ===idProd);
    if (product && newQuantity >0){
        product.quantity=newQuantity;
    }
    productsHtml();
    /*updateTotal();*/
}

/*evitar duplicados y eliminar productos-alertas*/
function destroyProduct(idProd){
    productsArrays=productsArrays.filter(prod => prod.id!==idProd);
    showAlert('El producto fue eliminado exitosamente','success'); 
    productsHtml();
    updateCartCount();
}

function cleanHtml() {
    contentProducts.innerHTML = '';
}

function showAlert(message, type){
    const nonRepeatAlert=document.querySelector('.alert');
    if (nonRepeatAlert){
        nonRepeatAlert.remove();
    } 
    const div=document.createElement('div');
    div.classList.add('alert',type);
    div.textContent=message;

    document.body.appendChild(div);
    setTimeout(()=> div.remove(),5000);
}
