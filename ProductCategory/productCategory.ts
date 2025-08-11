// Product
enum ProductCategory {
  Clothes = "Clothes",
  Electronics = "Electronics",
  Toys = "Toys",
  Furniture = "Furniture",
}


type Cart = [string, number, number, ProductCategory];

// 3. Define an array of cart items
const cartList: Cart[] = [
  ["T-Shirt", 2, 500, ProductCategory.Clothes],
  ["Shirt", 2, 450, ProductCategory.Clothes],
  ["Toy Car", 1, 999, ProductCategory.Toys],
  ["iPhone", 1, 150000, ProductCategory.Electronics],
  ["Chair", 2, 999, ProductCategory.Furniture],
];

console.log("Cart");
for (const [name, quantity, price, category] of cartList) {
  console.log(`Name: ${name}, Quantity: ${quantity}, Price: ₹${price}, Category: ${category}`);
}

// Total cost
let totalCost = 0;
for (const [, qty, price] of cartList) {
  totalCost += qty * price;
}

console.log(`\nTotal Cost: ₹${totalCost}`);
