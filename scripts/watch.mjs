import { spawn } from "node:child_process";
import { watch } from "node:fs";
import { fileURLToPath } from "node:url";

const DEBOUNCE_MILLISECONDS = 120;

const buildScript = fileURLToPath(new URL("build.mjs", import.meta.url));
const sourceDirectory = fileURLToPath(new URL("../src", import.meta.url));

const buildAndInstall = () =>
  new Promise((resolve) => {
    spawn(process.execPath, [buildScript, "--install"], { stdio: "inherit" }).on("exit", resolve);
  });

let queue = buildAndInstall();
let pendingRebuild;

watch(sourceDirectory, () => {
  clearTimeout(pendingRebuild);
  pendingRebuild = setTimeout(() => {
    queue = queue.then(buildAndInstall);
  }, DEBOUNCE_MILLISECONDS);
});

console.log(`Watching ${sourceDirectory} for changes`);
