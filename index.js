// const superHero = require("./superhero");

// console.log(superHero.getName());
// superHero.setName("Superman is grea");
// console.log(superHero.getName());

// const superman = require("./superhero");
// console.log(superman.getName());

// const { add, subtract } = require("./math");

// console.log(add(1, 8), subtract(8, 5));

// import add, { subtract } from "./math-esm.mjs";

// console.log(add(1, 8), subtract(8, 5));

// const data = require("./data.json");
// console.log(data.name, "hy");

//-------------------------

// const path = require("node:path");

// console.log(path.basename(__filename));
// console.log(path.basename(__dirname));

// console.log(path.extname(__filename));
// console.log(path.extname(__dirname));

// console.log(path.parse(__filename));
// console.log(path.format(path.parse(__filename)));

// console.log(path.isAbsolute(__filename));
// console.log(path.isAbsolute("./data.json"));

// console.log(path.isAbsolute("./data.json"));

// console.log(path.join("folder1", "folder2", "index.html"));

// function greet(name) {
//   console.log("this is a simple function", name);
// }

// function greetgautam(callback) {
//   callback("gautam");
// }

// greetgautam(greet);

// const EventEmitter = require("node:events");

// const emitter = new EventEmitter();
// emitter.on("order-pizza", (size, toppings) => {
//   console.log("Ordering received! a pizza", size, toppings);
// });

// emitter.on("order-pizza", (size) => {
//   if (size === "large") {
//     console.log("Ordering received! a large pizza");
//   }
// });

// emitter.emit("order-pizza", "large", "mushrooms");

// const PizzaShop = require("./pizza-shope.js");

// const pizzaShop = new PizzaShop();

// pizzaShop.on("order", (size, toppings) => {
//   console.log("Ordering received! a pizza", size, toppings);
// });

// pizzaShop.order("large", "mushrooms");
// pizzaShop.displayOrderNumber();

const DrinkMachine = require("./drink-machine.js");
