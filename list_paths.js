const fs = require("fs");
const docs = JSON.parse(fs.readFileSync("api-docs.json", "utf8"));
const paths = Object.keys(docs.paths);
console.log(paths.join("\n"));
