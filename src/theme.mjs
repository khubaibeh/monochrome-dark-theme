import { syntax } from "./syntax.mjs";
import { ui } from "./ui.mjs";

export const themeFamily = {
  $schema: "https://zed.dev/schema/themes/v0.2.0.json",
  name: "Monochrome Dark",
  author: "Khubaib Ehsan",
  themes: [
    {
      name: "Monochrome Dark",
      appearance: "dark",
      style: { ...ui, syntax },
    },
  ],
};
