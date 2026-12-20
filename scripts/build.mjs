import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { themeFamily } from "../src/theme.mjs";

const THEME_FILE_NAME = "monochrome-dark.json";

const outputFile = fileURLToPath(new URL(`../themes/${THEME_FILE_NAME}`, import.meta.url));

function zedThemesDirectory() {
  if (process.env.ZED_THEMES_DIR) return process.env.ZED_THEMES_DIR;

  const home = homedir();
  switch (process.platform) {
    case "win32":
      return join(process.env.APPDATA ?? join(home, "AppData", "Roaming"), "Zed", "themes");
    case "darwin":
      return join(home, ".config", "zed", "themes");
    default:
      return join(process.env.XDG_CONFIG_HOME ?? join(home, ".config"), "zed", "themes");
  }
}

function writeTheme() {
  mkdirSync(dirname(outputFile), { recursive: true });
  writeFileSync(outputFile, `${JSON.stringify(themeFamily, null, 2)}\n`);
  console.log(`Built ${outputFile}`);
}

function installTheme() {
  const directory = zedThemesDirectory();
  const destination = join(directory, THEME_FILE_NAME);
  mkdirSync(directory, { recursive: true });
  copyFileSync(outputFile, destination);
  console.log(`Installed ${destination}`);
}

writeTheme();

if (process.argv.includes("--install")) {
  installTheme();
}
