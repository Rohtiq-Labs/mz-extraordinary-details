import fs from "fs";

const html = fs.readFileSync("index (1).html", "utf8");
const match = html.match(/<style>([\s\S]*?)<\/style>/);
if (!match) throw new Error("No style block found");

let css = match[1]
  .replace("--display:'Fraunces', serif;", "--display:var(--font-display), serif;")
  .replace("--body:'Inter', sans-serif;", "--body:var(--font-body), sans-serif;")
  .replace("--mono:'Space Mono', monospace;", "--mono:var(--font-mono), monospace;");

fs.writeFileSync("app/globals.css", `@import "tailwindcss";\n${css}`);
