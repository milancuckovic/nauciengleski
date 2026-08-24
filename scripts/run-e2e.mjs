import { spawn } from "node:child_process";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const url = "http://127.0.0.1:4173/";
let server;

async function isReady() {
  try {
    return (await fetch(url)).ok;
  } catch {
    return false;
  }
}

async function waitForServer() {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    if (await isReady()) return;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error("Statički test server nije pokrenut na portu 4173.");
}

try {
  if (!(await isReady())) {
    server = spawn(process.execPath, ["scripts/serve-static.mjs"], {
      cwd: root,
      stdio: "ignore",
    });
    await waitForServer();
  }

  const cli = path.join(root, "node_modules", "@playwright", "test", "cli.js");
  const tests = spawn(
    process.execPath,
    [cli, "test", ...process.argv.slice(2)],
    {
      cwd: root,
      stdio: "inherit",
    },
  );
  const exitCode = await new Promise((resolve) => {
    tests.once("exit", (code) => resolve(code ?? 1));
  });
  process.exitCode = exitCode;
} finally {
  server?.kill();
}
