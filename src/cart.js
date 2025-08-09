
let ShoppingCart = document.getElementById("shopping-cart");
let label = document.getElementById("label");

//  the getItem part is retrieving data from the local storage

let basket = JSON.parse(localStorage.getItem("data")) || [];

//  To calculate total amount of selected Items

let calculation = () => {
  let cartIcon = document.getElementById("cartAmount");
};

calculation();

/**
 * ! Generates the Cart Page with product cards composed of
 * ! images, title, price, buttons, & Total price
 * ? When basket is blank -> show's Cart is Empty
 */

let generateCartItems = () => {
  if (basket.length !== 0) {
    return (ShoppingCart.innerHTML = basket
      .map((x) => {
        let { id, item } = x;
        let search = shopItemsData.find((x) => x.id === id) || [];
        let { img, price, name } = search;
        return `
      <div class="cart-item">
        <img width="100" src=${img} alt="" />

        <div class="details">
        
          <div class="title-price-x">
            <h4 class="title-price">
              <p>${name}</p>
              <p class="cart-item-price">R ${price}</p>
            </h4>
          </div>
          <div class="cart-buttons">
            <div class="buttons">
              <div id=${id} class="quantity">Amount of Items: ${item}</div>
            </div>
          </div>

          <h3>R ${item * price}</h3>
        
        </div>
      </div>
      `;
      })
      .join(""));
  } else {
    ShoppingCart.innerHTML = "";
    label.innerHTML = `
    <h2>There are no items in your cart</h2>
    <a href="index.html">
      <button class="HomeBtn">Continue Shopping</button>
    </a>
    `;
  }
};

generateCartItems();


// increments item by 1 
let increment = (id) => {
  let selectedItem = id;
  let search = basket.find((x) => x.id === selectedItem.id);
  search.item += 1;

  generateCartItems();
  update(selectedItem.id);
  localStorage.setItem("data", JSON.stringify(basket));
};

// decrement item by 1

let decrement = (id) => {
  let selectedItem = id;
  let search = basket.find((x) => x.id === selectedItem.id);
  search.item -= 1;

  update(selectedItem.id);
  basket = basket.filter((x) => x.item !== 0);
  generateCartItems();
  localStorage.setItem("data", JSON.stringify(basket));
};



//calculates total amount of items in basket 

let TotalAmount = () => {
  if (basket.length !== 0) {
    let amount = basket
      .map((x) => {
        let { id, item } = x;
        let filterData = shopItemsData.find((x) => x.id === id);
        return filterData.price * item;
      })
      .reduce((x, y) => x + y, 0);

    return (label.innerHTML = `
    <h2>Total Bill : R ${amount}</h2>
    <button class="checkout">Checkout</button>
    `);
  } else return;
};

TotalAmount();
