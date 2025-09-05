const path = require("node:path");
const pathobj = path.parse(__filename);
console.log(pathobj);
console.log(path.basename("C:\\temp\\test.html"));
console.log(path.extname(__filename));
