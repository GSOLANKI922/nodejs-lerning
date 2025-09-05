const EventEmitter = require("events");

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();

myEmitter.on("waterFull", () => {
  console.log("Please turn off the motor");
  setTimeout(() => {
    console.log("Motor turned off Its a general warning");
  }, [3000]);
});

console.log("Script is run");
myEmitter.emit("waterFull");
console.log("Script is still run");
