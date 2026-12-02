/**
 * Genera las imágenes de marca en public/ a partir de las plantillas de scripts/brand/:
 *   - og-image.png          1200×630  (Open Graph / redes)
 *   - logo.png              512×512   (logo en los datos estructurados)
 *   - apple-touch-icon.png  180×180   (ícono al guardar en la pantalla de inicio de iOS)
 *
 * No es parte del build: se corre a mano cuando cambie la marca o lleguen fotos.
 * Usa Chrome/Edge instalado (sin dependencias npm):
 *   node scripts/generate-images.mjs
 *   CHROME_PATH="/ruta/a/chrome" node scripts/generate-images.mjs
 */
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
if (!chrome) throw new Error("No se encontró Chrome/Edge. Define CHROME_PATH.");

const jobs = [
  { template: "scripts/brand/og-image.html", out: "public/og-image.png", width: 1200, height: 630 },
  { template: "scripts/brand/icon.html", out: "public/logo.png", width: 512, height: 512 },
  {
    template: "scripts/brand/icon.html",
    out: "public/apple-touch-icon.png",
    width: 180,
    height: 180,
  },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9400 + Math.floor(Math.random() * 400);
const proc = spawn(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--allow-file-access-from-files",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${mkdtempSync(join(tmpdir(), "tc-img-"))}`,
    "about:blank",
  ],
  { stdio: "ignore" },
);

try {
  let targets;
  for (let i = 0; i < 40 && !targets; i++) {
    try {
      targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    } catch {
      await sleep(250);
    }
  }
  const page = targets.find((t) => t.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r));
  let id = 0;
  const pending = new Map();
  ws.addEventListener("message", (e) => {
    const msg = JSON.parse(e.data);
    pending.get(msg.id)?.(msg);
    pending.delete(msg.id);
  });
  const send = (method, params = {}) =>
    new Promise((r) => {
      const i = ++id;
      pending.set(i, r);
      ws.send(JSON.stringify({ id: i, method, params }));
    });

  await send("Page.enable");
  for (const job of jobs) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: job.width,
      height: job.height,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await send("Page.navigate", { url: pathToFileURL(join(root, job.template)).href });
    await sleep(1200);
    const { result } = await send("Page.captureScreenshot", {
      format: "png",
      clip: { x: 0, y: 0, width: job.width, height: job.height, scale: 1 },
    });
    writeFileSync(join(root, job.out), Buffer.from(result.data, "base64"));
    console.log(`✓ ${job.out} (${job.width}×${job.height})`);
  }
  ws.close();
} finally {
  proc.kill();
}
