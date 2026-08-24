import fs from "node:fs";
import path from "node:path";

const out = path.join(process.cwd(), "out");
if (!fs.existsSync(out))
  throw new Error("out/ ne postoji. Prvo pokrenite npm run build.");
const htmlFiles = fs
  .readdirSync(out, { recursive: true })
  .filter((file) => String(file).endsWith(".html"))
  .map((file) => path.join(out, String(file)));
const broken = new Set<string>();
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  for (const match of html.matchAll(/href=["'](\/[^"]*?)["']/g)) {
    const href = match[1].split(/[?#]/)[0];
    if (!href || href.startsWith("//")) continue;
    const target =
      href === "/"
        ? path.join(out, "index.html")
        : href.endsWith("/")
          ? path.join(out, href, "index.html")
          : path.extname(href)
            ? path.join(out, href)
            : path.join(out, href, "index.html");
    if (!fs.existsSync(target))
      broken.add(`${path.relative(out, file)} → ${href}`);
  }
}
if (broken.size) {
  console.error([...broken].join("\n"));
  process.exit(1);
}
console.log(
  `Provereno ${htmlFiles.length} HTML stranica; nema neispravnih internih linkova.`,
);
