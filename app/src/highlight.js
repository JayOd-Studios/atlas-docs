import { codeToHtml } from "shiki";

const THEMES = { light: "github-light", dark: "github-dark" };

const LANG_MAP = {
  shell: "bash",
  json: "json",
  output: "text",
  text: "text"
};

// Runs only in server components at build time. The resulting HTML carries
// both light and dark token colours as CSS variables, so no syntax highlighter
// ships to the browser.
export async function highlight(code, lang = "shell") {
  return codeToHtml(code, {
    lang: LANG_MAP[lang] || lang,
    themes: THEMES,
    defaultColor: false
  });
}
