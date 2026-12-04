const fs = require("fs");

fs.copyFileSync("src/config/database.cjs", "dist/config/database.cjs");
fs.writeFileSync("dist/package.json", '{"type":"commonjs"}');
