import { syntax } from "./syntax.mjs";
import { ui } from "./ui.mjs";

export const themeFamily = {
  $schema: "https://zed.dev/schema/themes/v0.2.0.json",
  name: "Cairn",
  author: "Khubaib Ehsan",
  themes: [
    {
      name: "Cairn",
      appearance: "dark",
      style: { ...ui, syntax },
    },
  ],
};
