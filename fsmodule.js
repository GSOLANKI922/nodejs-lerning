const fs = require("node:fs");
const data = fs.readFileSync("fsmodule.js");
console.log(data);

fs.readFile("files.tsx", "utf-8", (err, data) => {
  console.log(data, err);
});

console.log("fiish file");

fs.writeFile("files.tsx", "this is a file", (err) => {
  console.log(err);
});

fs.writeFileSync("files.tsx", "this is a file");

fs.appendFile("files.tsx", "this is a file", (err) => {
  console.log(err);
});
