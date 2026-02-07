function newPrice(currentPrice, discount) {
  // You have to write your code here
  if (discount < 0 || discount > 100) {
    return "Invalid";
  }
  if (typeof currentPrice !== "number" || typeof discount !== "number") {
    return "Invalid";
  }
  //   if (isNaN(currentPrice, discount)) {
  //     return "Invalid";
  //   }
  let price = currentPrice;
  let percentage = (price * discount) / 100;
  price = currentPrice - percentage;
  return price.toFixed(3);
}

const totalPrice = newPrice(500, "5");
console.log(totalPrice);
