import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const dirs = ["dist/client", "dist"];
const dir = dirs.find(
  (d) => existsSync(join(d, "index.html")) || existsSync(join(d, "_shell.html")),
);
if (!dir) {
  throw new Error("Build sem HTML. O GitHub Pages precisa do site compilado.");
}

const htmlName = existsSync(join(dir, "index.html")) ? "index.html" : "_shell.html";
let html = readFileSync(join(dir, htmlName), "utf8");
// eslint-disable-next-line no-control-regex -- remove bytes nulos do HTML pré-renderizado
html = html.replace(/\u0000/g, "");

// No GitHub Pages o Vite usa assetsDir "g" (vite.config.ts); fora dele, "assets".
// O HTML pré-renderizado pode citar um hash de CSS diferente do build do cliente:
// isso gerava 404 no CSS e erro de hidratação do React (#418) em todas as rotas.
const assetsName = ["g", "assets"].find((d) => existsSync(join(dir, d)));
if (assetsName) {
  const assetsDir = join(dir, assetsName);
  const files = readdirSync(assetsDir);
  const ref = new RegExp(`/${assetsName}/([A-Za-z0-9_.@-]+\\.(?:css|js))`, "g");
  html = html.replace(ref, (full, name) => {
    if (files.includes(name)) return full;
    const ext = name.split(".").pop();
    const stem = name.replace(/\.[^.]+$/, "").split("-")[0];
    const same = files.filter((f) => f.startsWith(`${stem}-`) && f.endsWith(`.${ext}`));
    if (same.length === 1) return full.replace(name, same[0]);
    if (ext === "css") {
      const css = files.filter((f) => f.endsWith(".css"));
      if (css.length === 1) return full.replace(name, css[0]);
    }
    return full;
  });
}

writeFileSync(join(dir, "index.html"), html);
copyFileSync(join(dir, "index.html"), join(dir, "404.html"));

// Rotas fixas ganham o próprio index.html: o GitHub Pages responde 200 em vez
// de 404 ao abrir um link direto (ex.: /jogar). Rotas com $id seguem pelo 404.html.
const STATIC_ROUTES = [
  "jogar", "lab", "desafios", "plantao", "qr", "voz", "x",
  "dossie", "protocolo", "caso", "briefing",
];
for (const route of STATIC_ROUTES) {
  mkdirSync(join(dir, route), { recursive: true });
  copyFileSync(join(dir, "index.html"), join(dir, route, "index.html"));
}
writeFileSync(join(dir, ".nojekyll"), "");
process.stdout.write(`${dir}\n`);
