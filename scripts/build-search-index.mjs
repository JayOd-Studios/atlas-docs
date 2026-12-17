// Generates the search index at build time from app/src/data.mjs.
// Run automatically before `next dev` and `next build` (see package.json).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import {
  PAGES,
  FLAGS,
  REGIONS,
  ERRORS,
  EXIT_CODES,
  SEARCH_COMMANDS,
  SUGGESTED_PAGES,
  getPage
} from "../app/src/data.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outPath = join(root, "app/src/generated/search-index.json");

const entries = [];
const bySlug = Object.fromEntries(PAGES.map((page) => [page.slug, page]));

for (const page of PAGES) {
  entries.push({
    id: `page:${page.slug}`,
    type: "page",
    group: page.group,
    title: page.title,
    context: page.crumbGroup,
    href: page.route,
    keywords: page.lede
  });

  for (const item of page.toc) {
    const parent = item.parent ? page.toc.find((toc) => toc.id === item.parent) : null;
    entries.push({
      id: `heading:${page.slug}:${item.id}`,
      type: "heading",
      group: page.group,
      title: item.label,
      context: parent ? `${page.title} › ${parent.label}` : page.title,
      href: `${page.route}#${item.id}`,
      keywords: `${item.label} ${page.title}`
    });
  }
}

const deployPage = getPage("deploy");
for (const flag of FLAGS) {
  entries.push({
    id: `flag:${flag.name}`,
    type: "flag",
    group: deployPage.group,
    title: flag.name,
    context: `${deployPage.title} › Flags`,
    href: `${deployPage.route}#${flag.anchor}`,
    keywords: `${flag.name} ${flag.name.replace(/^--/, "")} ${flag.type} ${flag.defaultValue} ${flag.description} flag flags deploy`
  });
}

for (const command of SEARCH_COMMANDS) {
  const page = bySlug[command.slug];
  const heading = page.toc.find((item) => item.id === command.headingId);
  entries.push({
    id: `command:${command.code}`,
    type: "command",
    group: page.group,
    title: command.code,
    context: `${page.title} › ${heading ? heading.label : page.title}`,
    href: `${page.route}#${command.headingId}`,
    keywords: `${command.code} command cli ${page.title}`
  });
}

for (const region of REGIONS) {
  entries.push({
    id: `region:${region.code}`,
    type: "region",
    group: getPage("regions").group,
    title: region.code,
    context: `Regions › Available regions`,
    href: `/regions/#${region.id}`,
    keywords: `${region.code} ${region.location} region regions`
  });
}

const errorsPage = getPage("errors");
for (const error of ERRORS) {
  entries.push({
    id: `error:${error.code}`,
    type: "error",
    group: errorsPage.group,
    title: error.code,
    context: `Errors › Error codes`,
    href: `/errors/#${error.id}`,
    keywords: `${error.code} ${error.means} ${error.fix} error errors`
  });
}

for (const exit of EXIT_CODES) {
  entries.push({
    id: `exit:${exit.code}`,
    type: "exit",
    group: errorsPage.group,
    title: `Exit code ${exit.code}`,
    context: `Errors › CLI exit codes`,
    href: `/errors/#exit-codes`,
    keywords: `exit code ${exit.code} ${exit.meaning} cli`
  });
}

const index = {
  generatedFrom: "app/src/data.mjs",
  suggested: SUGGESTED_PAGES,
  entries
};

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, `${JSON.stringify(index, null, 2)}\n`);

console.log(`Search index: ${entries.length} entries -> app/src/generated/search-index.json`);
