// Builds the landing page into dist/: minified CSS and JS, HTML with hashed asset names.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import CleanCSS from "clean-css";
import { minify } from "terser";

const read = (path) => readFileSync(path, "utf8");
const hash = (text) => createHash("sha256").update(text).digest("hex").slice(0, 8);

const css = new CleanCSS({ level: 2 }).minify(read("src/styles.css")).styles;
const { code: js } = await minify(read("src/app.js"));
const cssFile = `styles.${hash(css)}.min.css`;
const jsFile = `app.${hash(js)}.min.js`;

mkdirSync("dist", { recursive: true });
writeFileSync(`dist/${cssFile}`, css);
writeFileSync(`dist/${jsFile}`, js);
let html = read("src/index.html");
html = html.replace("styles.css", cssFile).replace("app.js", jsFile);
writeFileSync("dist/index.html", html);

console.log(`built ${cssFile} (${css.length} bytes), ${jsFile} (${js.length} bytes)`);
