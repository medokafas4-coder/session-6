const cart = require("../data/cart");

function listCart() {
  console.log("Cart:");

  cart.forEach(item => {
    console.log(item.name + " - " + item.price);
  });
}

module.exports = listCart;